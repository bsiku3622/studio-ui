// DemoNav — /demo/* 페이지 사이 switching. Chrome 별 군집화.
//
// 그룹:
//   1. AppShell · 토큰/카탈로그  — Foundation · Components · Stress
//   2. AppShell · 앱 chrome     — Dashboard · Admin · App
//   3. strip+Section · 마케팅    — Marketing · Mobile · Brand
//   4. strip+Section · 시스템 lab — Theme · Motion · Responsive · A11y · Dev · AI
//   5. DocsLayout              — Docs
//
// 그룹 사이는 Divider (vertical) 로 시각 구분.

import { Fragment } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Chip, Divider, Inline } from "@studio-baeks/studio-ui";

const DEMO_GROUPS: ReadonlyArray<ReadonlyArray<{ path: string; label: string }>> = [
  [
    { path: "/demo/foundation", label: "Foundation" },
    { path: "/demo/components", label: "Components" },
    { path: "/demo/stress-test", label: "Stress" },
  ],
  [
    { path: "/demo/dashboard", label: "Dashboard" },
    { path: "/demo/admin", label: "Admin" },
    { path: "/demo/app", label: "App" },
  ],
  [
    { path: "/demo/marketing", label: "Marketing" },
    { path: "/demo/mobile", label: "Mobile" },
    { path: "/demo/brand", label: "Brand" },
  ],
  [
    { path: "/demo/theme-lab", label: "Theme" },
    { path: "/demo/motion", label: "Motion" },
    { path: "/demo/responsive", label: "Responsive" },
    { path: "/demo/a11y", label: "A11y" },
    { path: "/demo/dev", label: "Dev" },
    { path: "/demo/ai", label: "AI" },
  ],
  [{ path: "/demo/docs", label: "Docs" }],
] as const;

export const DemoNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <Inline gap="xs" align="center" wrap>
      {DEMO_GROUPS.map((group, i) => (
        <Fragment key={i}>
          {i > 0 && <Divider orientation="vertical" />}
          {group.map((p) => (
            <Chip
              key={p.path}
              active={pathname === p.path}
              onClick={() => navigate(p.path)}
            >
              {p.label}
            </Chip>
          ))}
        </Fragment>
      ))}
    </Inline>
  );
};
