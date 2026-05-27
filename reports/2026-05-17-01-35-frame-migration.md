# *Frame 전면 이행 — 데모 전 페이지 마이그레이션 + 구 템플릿 제거

`2026-05-16-01-05-frame-family-page-focus.md` §7 이 "남은 자리"로 남겼던
**기존 5 템플릿 → *Frame 수렴** 을 끝낸 기록. 데모의 모든 페이지를 *Frame
패밀리로 옮기고, 구 템플릿(AppShell · DashboardLayout · DocsLayout ·
AuthLayout)을 레포에서 제거했다.

---

## 1. 결정 — `Section` 은 남긴다

구 5 템플릿 중 `Section` 만 *Frame 패밀리 안에 존속시켰다.

- `PageFrame` 의 설계 정의가 *"`<Section>` 시퀀스의 부모"* — 본문 padding 0,
  full-bleed bg + container + 96px 잡지 padding 은 `Section` 이 소유.
- `Section` 을 지우면 `PageFrame` 의 존재 이유가 무너진다. `Section` 은
  *shell 템플릿* 이 아니라 PageFrame 의 *컨텐츠 단위* 로 재분류.
- 따라서 "잔재 제거" 대상은 *Frame 이 1:1 로 대체하는 **shell 4 종**
  (AppShell · DashboardLayout · DocsLayout · AuthLayout).

레이어 정의: Templates = **4 종** (`AppFrame · PageFrame · FocusFrame` +
`Section`).

## 2. 아키타입 배정 (D1 — nav chrome 종류)

| Frame | 페이지 |
|---|---|
| `AppFrame` (지속 nav chrome) | dashboard · admin · app · docs(`/docs`) · docs preview · template-lab · class-explorer |
| `PageFrame` (문서 스크롤) | `/` landing · marketing · demo index · foundation · components · stress-test · a11y · ai · brand · dev · motion · responsive · theme-lab · mobile |
| `FocusFrame` | (현재 데모 페이지 없음 — IntegratedApp 의 auth 는 내부 view) |

원칙 — 아키타입은 *URL 이 아니라 컨텐츠* 가 정한다. `/demo/marketing` 은
demo 경로지만 컨텐츠가 marketing 이라 `PageFrame`.

## 3. 페이지별 변환

- **AppShell → AppFrame** (sidebar 보유): `DashboardPage`. 구 `AppSidebar`
  컴포넌트(Sidebar 합성)를 *데이터화* — `FrameNavItem[]` 로. 공유 nav IA 는
  `sections/workspaceNav.tsx` (Workspace · Team + `ProPlanCard`/`ProPlanRail`).
- **AppShell → PageFrame** (sidebar 없음): `Foundation · Components ·
  StressTest · DemoIndex`. 사이트 `Header` 띠 제거, 본문 `<Stack padding>`
  유지.
- **DashboardLayout → AppFrame**: `AdminPage`. `toolbar` → 본문 Stack 최상단,
  `filter` → `aside`, `sidebar` → `nav`(workspaceNav), `header` 의 brand/
  actions 분리(`AdminBrand` / `AdminActions`).
- **DocsLayout → AppFrame**: `DocsApp` · `DocsPage`. docs 사이드바 → `nav`
  IA, `toc` → `aside`. `DocsApp` 은 `DOCS_GROUPS` 를 flatMap 으로 nav 화.
- **Section 페이지 → PageFrame**: 7 lab 페이지(a11y · ai · brand · dev ·
  motion · responsive · theme-lab) + `Mobile` — 사이트 `Header`/`DemoNav` 띠
  (raw `var(--…-border)` inline 위반 포함)를 제거하고 `<Section>` 만 PageFrame
  으로 감쌌다. `Landing` · `Marketing` 동일.
- **IntegratedAppPage → AppFrame**: 자체 `TopBar`·`AppSidebar` 를 `AppBrand`
  /`AppActions`/`APP_NAV` 로 재구성. view state = `activeNav`. 검색 trigger 의
  raw-var `Box as="button"` 위반은 `Button`(elevated/outline)으로 흡수
  (절대 규칙 1·2 — §6.5 SearchTrigger 와 같은 처리). AppFrame 본문이 이미
  `padding.lg` 래핑하므로 7 view 의 중복 `padding="lg"` 제거. `AppActions` 는
  `useBreakpoint` 로 모바일에서 IconButton 압축(헤더 가로 오버플로 해소).

## 4. 제거

- `packages/web/src/templates/` — `AppShell` · `DashboardLayout` ·
  `DocsLayout` · `AuthLayout` (`.tsx` + `.css.ts`) 삭제. `templates/index.ts`
  · `web/src/index.ts` export 정리.
- `apps/demo/src/sections/` — `Header.tsx` · `AppSidebar.tsx` 삭제 (전 페이지
  마이그레이션 후 orphan). `DemoNav.tsx` 는 4 gallery 페이지가 본문 데모
  스위처로 계속 사용 — 유지.

## 5. 검증

- `@studio-ui/web` · `@studio-ui/demo` typecheck ✓ / build ✓.
- Playwright 1280 / 390 — 전 라우트. 데스크톱 오버플로 0, 모바일도
  Frame chrome(landing · demo · dashboard · docs · app · a11y · components)
  깨끗.

## 6. 남은 자리 (이번에 닫지 않음)

모바일 가로 오버플로 3 건 — **모두 데모 컨텐츠 자체** (Frame chrome 아님,
마이그레이션 이전부터 존재) :

- `/demo/admin` — `DataTable` (6 컬럼)이 390 폭에 안 들어감. DataTable
  컴포넌트의 가로 스크롤 부재.
- `/demo/marketing` — pricing/footer 컬럼 grid 가 모바일에서 안 접힘.
- `/demo/mobile` — 375px device-frame 목업 (페이지 성격상 의도된 폭).

→ 데모 컨텐츠 responsive 는 별도 작업. *Frame 마이그레이션 범위 밖이라
명시적으로 surface.

- `FocusFrame` 시각 데모 페이지 부재(여전히). auth 전용 데모 자리 후보.
