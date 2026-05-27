// Studio UI site — react-router BrowserRouter.
//
// 라우트 그룹 :
//   /                      Home (시스템 pitch)
//   /demo                  데모 인덱스 (썸네일, 카드 새 창)
//   /demo/admin-dashboard  Admin Dashboard 데모 (Dashboard+Admin 병합, 밀도 SaaS)
//   /demo/class-explorer   Class Explorer 데모 (데이터 뷰어)
//   /demo/studio-press     Studio Press 데모 (마크다운 에디터)
//   /demo/marketing        Marketing 데모 (Hero variant 갤러리)
//   (구 /demo/dashboard · /demo/admin · /demo/integrated-app 은 redirect)
//   /docs/*                실 markdown docs 사이트
//   /reports/*             작업 리포트 사이트 (docs 와 분리된 별개 앱)
//   /archive/*             버전 박제된 구 문서 스냅샷 (docs·reports 와 별개 앱)
//   /developer-docs/*      시스템을 고치는 사람용 별도 앱 (GNB 비노출)
//   /playground[/:entry]   컴포넌트 + 토큰 통합 Playground (Explorer)
//   /lab/*                 시스템 검사 lab (a11y · dev · motion · responsive · stress-test · theme)
//
// BrowserRouter — 깨끗한 URL. 정적 호스트 배포 시 SPA fallback 필요.
// 페이지는 React.lazy 로 split. Home 과 데모 인덱스는 진입 자리라 eager.

import { Suspense, lazy, useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { StudioUIProvider, Box, Spinner } from "@studio-baeks/studio-ui";
import type { PaletteColors } from "@studio-baeks/studio-ui";

import { ThemeContext, type ThemeStatusColors } from "./utils/ThemeContext";

// 진입 자리 — eager.
import { HomePage } from "./pages/home/HomePage";
import { DemoIndexPage } from "./pages/demo/DemoIndexPage";

// 데모 — lazy. 각 데모가 자기 chunk.
const AdminDashboardApp = lazy(() =>
  import("./pages/demo/apps/admin-dashboard/AdminDashboardApp").then((m) => ({
    default: m.AdminDashboardApp,
  })),
);
const ClassExplorerApp = lazy(() =>
  import("./pages/demo/apps/class-explorer/ClassExplorerApp").then((m) => ({
    default: m.ClassExplorerApp,
  })),
);
const StudioPressApp = lazy(() =>
  import("./pages/demo/apps/studio-press/StudioPressApp").then((m) => ({
    default: m.StudioPressApp,
  })),
);
const MarketingApp = lazy(() =>
  import("./pages/demo/apps/marketing/MarketingApp").then((m) => ({
    default: m.MarketingApp,
  })),
);

// docs.
const DocsApp = lazy(() =>
  import("./pages/docs/DocsApp").then((m) => ({ default: m.DocsApp })),
);

// reports — docs 와 분리된 별개 글로벌 앱.
const ReportsApp = lazy(() =>
  import("./pages/reports/ReportsApp").then((m) => ({
    default: m.ReportsApp,
  })),
);

// archive — 버전 박제된 구 문서 스냅샷. docs · reports 와 분리된 별개 앱.
const ArchiveApp = lazy(() =>
  import("./pages/archive/ArchiveApp").then((m) => ({
    default: m.ArchiveApp,
  })),
);

// developer-docs — 시스템을 고치는 사람용. docs·reports·archive 와 분리된 별개 앱.
const DeveloperDocsApp = lazy(() =>
  import("./pages/developer-docs/DeveloperDocsApp").then((m) => ({
    default: m.DeveloperDocsApp,
  })),
);

// 통합 Explorer — 컴포넌트 + 토큰 storybook.
const ExplorerPage = lazy(() =>
  import("./pages/explorer/ExplorerPage").then((m) => ({
    default: m.ExplorerPage,
  })),
);
const ExplorerIndex = lazy(() =>
  import("./pages/explorer/ExplorerIndex").then((m) => ({
    default: m.ExplorerIndex,
  })),
);
const ExplorerEntry = lazy(() =>
  import("./pages/explorer/ExplorerEntry").then((m) => ({
    default: m.ExplorerEntry,
  })),
);

// lab — 시스템 검사 도구.
const LabHomePage = lazy(() =>
  import("./pages/lab/LabHomePage").then((m) => ({
    default: m.LabHomePage,
  })),
);
const A11yLab = lazy(() =>
  import("./pages/lab/labs/a11y/A11yLab").then((m) => ({ default: m.A11yLab })),
);
const DevLab = lazy(() =>
  import("./pages/lab/labs/dev/DevLab").then((m) => ({ default: m.DevLab })),
);
const MotionLab = lazy(() =>
  import("./pages/lab/labs/motion/MotionLab").then((m) => ({
    default: m.MotionLab,
  })),
);
const ResponsiveLab = lazy(() =>
  import("./pages/lab/labs/responsive/ResponsiveLab").then((m) => ({
    default: m.ResponsiveLab,
  })),
);
const StressTestLab = lazy(() =>
  import("./pages/lab/labs/stress-test/StressTestLab").then((m) => ({
    default: m.StressTestLab,
  })),
);
const ThemeLab = lazy(() =>
  import("./pages/lab/labs/theme/ThemeLab").then((m) => ({
    default: m.ThemeLab,
  })),
);

// Suspense fallback — 페이지 chunk 로드 중 자리. 짧은 순간이라 자기 chrome 없음.
const PageFallback = () => (
  <Box
    width="full"
    height="screen"
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Spinner size="md" />
  </Box>
);

// Studio Baeks 정체색 — terracotta. 모든 데모가 같은 brand primary 를 공유.
// 향후 데모별 색 변주가 필요하면 DEMO_ROUTES 자리에 path→color 매핑을 둔다.
const SYSTEM_PRIMARY: PaletteColors = "terracotta";
const DEMO_ROUTES: readonly string[] = [
  "/demo/admin-dashboard",
  "/demo/class-explorer",
  "/demo/studio-press",
  "/demo/marketing",
] as const;

const demoPrimaryFor = (path: string): PaletteColors | undefined => {
  for (const route of DEMO_ROUTES) {
    if (path === route || path.startsWith(`${route}/`)) return SYSTEM_PRIMARY;
  }
  return undefined;
};

const AppShell = () => {
  const { pathname } = useLocation();
  const [isDark, setIsDark] = useState(false);
  const [primaryColor, setPrimaryColor] = useState<PaletteColors>(
    () => demoPrimaryFor(window.location.pathname) ?? SYSTEM_PRIMARY,
  );
  const [statusColors, setStatusColors] = useState<ThemeStatusColors>({});

  const demoPrimary = demoPrimaryFor(pathname);

  // 데모 진입 → 그 데모의 정체색. 데모 이탈 → 시스템 정체색(terracotta) 복원.
  // 비-데모 자리(ThemeLab 등)에서의 setPrimaryColor 호출은 demoPrimary 가
  // 변하지 않으므로 이 effect 가 덮지 않는다 — 라이브 토글 자리도 작동.
  useEffect(() => {
    setPrimaryColor(demoPrimary ?? SYSTEM_PRIMARY);
  }, [demoPrimary]);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        setIsDark,
        primaryColor,
        setPrimaryColor,
        statusColors,
        setStatusColors,
      }}
    >
      <StudioUIProvider
        isDark={isDark}
        primaryColor={primaryColor}
        statusColors={statusColors}
      >
        <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />

              <Route path="/docs/*" element={<DocsApp />} />

              <Route path="/reports/*" element={<ReportsApp />} />

              <Route path="/archive/*" element={<ArchiveApp />} />

              <Route
                path="/developer-docs/*"
                element={<DeveloperDocsApp />}
              />

              <Route path="/demo" element={<DemoIndexPage />} />
              <Route
                path="/demo/admin-dashboard"
                element={<AdminDashboardApp />}
              />
              <Route
                path="/demo/class-explorer"
                element={<ClassExplorerApp />}
              />
              <Route path="/demo/studio-press" element={<StudioPressApp />} />
              <Route path="/demo/marketing" element={<MarketingApp />} />

              {/* 구 경로 redirect — 외부 링크·북마크 보존 */}
              <Route
                path="/demo/dashboard"
                element={<Navigate to="/demo/admin-dashboard" replace />}
              />
              <Route
                path="/demo/admin"
                element={<Navigate to="/demo/admin-dashboard" replace />}
              />
              <Route
                path="/demo/integrated-app"
                element={<Navigate to="/demo/studio-press" replace />}
              />

              <Route path="/playground" element={<ExplorerPage />}>
                <Route index element={<ExplorerIndex />} />
                <Route path=":entry" element={<ExplorerEntry />} />
              </Route>

              <Route path="/lab" element={<LabHomePage />} />
              <Route path="/lab/a11y" element={<A11yLab />} />
              <Route path="/lab/dev" element={<DevLab />} />
              <Route path="/lab/motion" element={<MotionLab />} />
              <Route path="/lab/responsive" element={<ResponsiveLab />} />
              <Route path="/lab/stress-test" element={<StressTestLab />} />
              <Route path="/lab/theme" element={<ThemeLab />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
      </StudioUIProvider>
    </ThemeContext.Provider>
  );
};

export const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);
