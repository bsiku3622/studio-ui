# 사이트 전면 재정리 — app rename · 데모 3 form · Explorer · lab · docs 정리

`app-restructure.md`(2026-05-15, *Frame 이전 작성)의 방향을 현재 시스템에 맞춰
실행. flat 20 페이지 데모 앱을 *라우트 그룹 사이트* 로 재편하고, 데모를 nav
category 모델의 *본보기* 로 정리하고, components/foundation 을 통합 Explorer
(storybook) 로 리팩터하고, lab 을 분리하고, docs 의 outdated 내용을 정리.

7 phase. 검증: web/app typecheck·build green, Playwright 19 라우트 ×
1440/390 — 회귀 0, 런타임 에러 0.

---

## Phase 0 — AppFrame convention 문서화

`brandNav` 와 `desktopHeaderNav` 는 *global 을 보여주는 두 대안* — 같이 켜지
말 것. headerNav 쓰면 global 이 헤더에 펼쳐져 있으니 brand 는 *home 링크* 로
둔다(brand 슬롯이 free-form 이라 소비자가 link 로 감쌈, 시스템 prop 추가 0).
AppFrame.tsx 주석 + components/README.md AppFrame 행에 컨벤션 명시.

## Phase 1 — 폴더 전체 재편

`apps/demo/` → `app/`, 패키지 `@studio-ui/demo` → `@studio-ui/app`.
pnpm-workspace·루트 scripts·CI·tsconfig·vite alias 일괄 갱신. `sections/`
분산 — DevPanel→`components/`, ThemeContext→`utils/`, dashboard 파트→
`pages/demo/apps/dashboard/_parts/`, workspaceNav→`pages/demo/shared/`.
`pages/` flat → 라우트 그룹 (`home·demo·docs·explorer·lab`). `DemoNav`·
`PatternDevPanel` 삭제(데모 standalone). App.tsx 라우팅 전면 재작성.

## Phase 2 — 데모 cull + 3 form

**cull 5**: template-lab(AppFrame scaffold, 역할 종료) · docs-preview(실
docs 와 중복) · brand · ai · mobile.

**생존 5 데모, nav category form 본보기**:

| 데모 | form | chrome |
|---|---|---|
| dashboard · admin · class-explorer · integrated-app | **Form 3** | `brandNav`(global suite) + `desktopSidebar`(local) + `account` |
| marketing | **Form 2** | PageFrame `nav`(global) topbar |

`pages/demo/shared/chrome.tsx` 신설 — DemoBrand·AccountMenu·SUITE_NAV 공용.
`DemoIndexPage` 의 DEMOS 를 생존 5 로 재작성(class-explorer·integrated-app
링크 포함, 카드 새 창).

## Phase 3 — 통합 Explorer

`/explorer[/:entry]` 한 라우트, **Form 1** docs-form AppFrame(headerNav
global + sidebar local, account 없음). registry = discriminated union
(`component` | `foundation`), `colorComponent()` 팩토리 + 공유 axis preset.

- 구조: `ExplorerPage`(shell)·`ExplorerIndex`·`ExplorerEntry`(dispatch)·
  `ComponentDetail`(VariantMatrix+PropsInspector+LivePreview+CodePreview)·
  `FoundationDetail`·`_parts/*`·`registry/{types,presets,index,primitives,
  atoms,molecules,components,templates,foundations}`·`codegen.ts`.
- **54 entry** — Foundations 5(color·shape·text·motion·z-index, FoundationPage
  이식) · Primitives 5 · Atoms 26 · Molecules 20 · Components 14 · Templates 4.
  interactive-only(Modal·Drawer·Tabs·Popover 등 ~25)는 matrix 생략 + live
  preview. CodePreview 는 시스템 `CodeBlock` 사용.
- 옛 `ComponentsPage`·`FoundationPage` 삭제.

## Phase 4 — lab 라우트 그룹

`/lab` LabHomePage(썸네일, 새 창) + `/lab/{stress-test,a11y,motion,
responsive,theme,dev}` 6 lab. 시스템 자기 검증 자리 — 데모와 결 분리.

## Phase 5 — docs 내용 정리

actively-misleading outdated 내용 일소 :
- `get-started/first-screen.md` — AppShell 예제 전면 재작성(AppFrame +
  `local` data nav + `Text variant`). `install.md` Heading→Text.
- `Heading` primitive 흡수 반영 — components/README(Primitive 5, Heading 행
  제거)·theory·spec·interaction·text.md·loader. `primitives/heading.md` 삭제.
- AppShell/DocsLayout 잔재 → *Frame — patterns·overlay-positioning·values·
  spec·systems/layout.
- 컴포넌트 수 불일치 정정 — Provider 2 + Primitive 5 + Atom 26 + Molecule
  20 + Component 14 + Template 4 = 71.

## Phase 6 — Docs Form 1

`/docs` DocsApp 을 `brandNav` → `desktopHeaderNav`(global = Home/Docs/Demo/
Explorer) + `desktopSidebar`(local = docs IA) + brand=home 링크, account
없음. Form 1 확정 — brandNav↔headerNav 컨벤션의 실제 본보기.

## Phase 7 — 검증

- `@studio-ui/web`·`@studio-ui/app` typecheck·build ✓
- Playwright 19 라우트 × 1440/390 — 데스크톱 오버플로 0, 런타임 에러 0.
  모바일 오버플로 2(`/demo/admin` DataTable · `/lab/responsive` width
  preset) — *데모 컨텐츠* 이슈, frame-migration §6 와 동일 (Frame 무관).
- 시각 anchor — Explorer(color matrix·Tabs live preview·code)·데모 3 form
  (Acme brand→suite popover)·Docs Form 1(headerNav).

---

## 라우트 맵 (최종)

| URL | 페이지 | form |
|---|---|---|
| `/` | HomePage | PageFrame |
| `/demo` | DemoIndexPage (5 카드, 새 창) | PageFrame |
| `/demo/{dashboard,admin,class-explorer,integrated-app}` | 데모 4 | Form 3 |
| `/demo/marketing` | 데모 1 | Form 2 |
| `/docs/*` | DocsApp | Form 1 |
| `/explorer[/:entry]` | Explorer (54 entry) | Form 1 |
| `/lab[/:name]` | LabHome + lab 6 | PageFrame/standalone |

## 남은 자리

- 데모 컨텐츠 모바일 오버플로 2 건 — DataTable 가로 스크롤·responsive lab
  width preset. Frame 무관, 별도 컨텐츠 작업.
- docs prose 폴리시 — negative-definition("~~하지 않는다") 일소·filler
  문장·중복 token-tree 예시 등 *정확성에 영향 없는* 다듬기는 미적용(범위·
  rate-limit). 다음 라운드 후보.
- `app-restructure.md` 는 본 작업의 조상 — `/playground`→`/explorer`,
  시스템 확장(이미 *Frame) 갈림. 본 리포트가 실제 결과.
- FocusFrame 시각 anchor 데모 여전히 없음.
