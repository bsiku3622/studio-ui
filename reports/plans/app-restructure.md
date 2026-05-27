# App Restructure Plan

> **완료 (2026-05-17)** — 본 플랜의 *방향* 은 실행됨. 단 *Frame 패밀리 이후로
> 세부가 갈렸다: 시스템 확장(AppShell header optional/reflow)은 AppFrame 으로
> *이미 대체됨*, 데모는
> *nav category 3 form* 으로 정리. 실제 결과는
> [docs/reports/2026-05-17-14-25-site-restructure.md](../../reports/2026-05-17-14-25-site-restructure.md).
> 아래 본문은 *원안 기록* (히스토리).

Studio UI 의 *app 자리 전면 재정리* + 사이트 구조 새로 짜기. 현 데모 앱 (`apps/demo/`) 의 *주먹구구 폴더 구조* 와 *flat 19 페이지* 를 *5 라우트 그룹 site* 로 전환. 시스템 자리에는 *AppShell 의 header optional + 모바일 reflow* 확장.

작성 : 2026-05-15. Step 0~5 + 마무리. Task #17~#38.

---

## 현재 상태 (2026-05-15)

**문제 자리** :

- `apps/demo/src/pages/` — 19 파일 flat. *Showcase · Lab · Index/Docs* 3 결이 한 자리에 섞임
- `apps/demo/src/sections/` — 11 파일 flat. *dashboard 카드 · AppShell · DemoNav · ThemeContext · Lab UI* 모든 결이 한 자리
- 라우트 `/demo/foundation`, `/demo/components`, `/demo/dev`, `/demo/stress-test` 등이 *데모 · lab · 시스템 인스펙터* 가 한 prefix 안에 섞임
- `<Header />` (Studio UI brand bar) 가 16 페이지에 *직접 import + mount* — *site-wide chrome* 인데 page 별 부담
- 모바일 자리 *불확실* — AppShell 이 desktop grid 만, 모바일 reflow 없음
- 데모간 nav (`DemoNav`) 가 *데모 안에 흐름 강요* — *각 데모가 standalone 이어야* 깔끔

---

## 목표

1. **5 라우트 그룹 site 구조** — `/` (Home, 컴포넌트 catalog) · `/demo` (썸네일 인덱스 + standalone 데모) · `/docs` · `/playground` · `/lab`
2. **chrome 단순화** — Header 폐기, *Sidebar 가 chrome 의 유일한 자리*
3. **시스템 확장** — `AppShell · DocsLayout` 의 *header optional + 모바일 자동 reflow* (절대 규칙 4 — 확장, 우회 0)
4. **데모간 독립** — `/demo/[app]` 은 *standalone* (자기 chrome, 데모간 nav 0)
5. **playground 신설** — `/playground/[layer]/[component]` 의 *variant matrix + props inspector + read-only code preview* 자리
6. **lab 분리** — 시스템 stress 자리 (`StressTest · A11y · Motion · Responsive · ThemeLab · Dev`) 가 *데모와 결 분리*

---

## 최종 폴더 자리

```
workspace/
├── app/                               ← was apps/demo (rename + 패키지명 @studio-ui/app)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── vite-env.d.ts
│       │
│       ├── components/                # app-specific components
│       │   ├── DevPanel.tsx           ← 현 sections/DevPanel
│       │   └── SiteNav.tsx            ← Sidebar 상단 Brand + 5-link site nav (신규)
│       │
│       ├── utils/                     # app-specific shared
│       │   └── ThemeContext.tsx       ← 현 sections/ThemeContext
│       │
│       └── pages/
│           ├── home/                  # /
│           │   ├── HomePage.tsx
│           │   └── _parts/{HomeHero, ComponentCatalog}
│           │
│           ├── demo/                  # /demo (no chrome)
│           │   ├── DemoHomePage.tsx   # 썸네일 인덱스
│           │   └── apps/              # /demo/[app] (standalone)
│           │       ├── landing/{LandingApp, _parts/Hero}
│           │       ├── dashboard/
│           │       │   ├── DashboardApp.tsx
│           │       │   └── _parts/{StatsRow, CustomersCard, EngagementCard,
│           │       │                InviteCard, DashboardSidebar}
│           │       ├── marketing/MarketingApp.tsx
│           │       ├── admin/AdminApp.tsx
│           │       ├── mobile/MobileApp.tsx
│           │       ├── brand/BrandApp.tsx
│           │       ├── ai/AiApp.tsx
│           │       ├── integrated-app/IntegratedApp.tsx
│           │       ├── foundation/FoundationApp.tsx
│           │       ├── components-gallery/ComponentsApp.tsx
│           │       └── docs-preview/DocsPreviewApp.tsx
│           │
│           ├── docs/                  # /docs/*  (<DocsLayout>)
│           │   ├── DocsApp.tsx
│           │   ├── DocsNav.tsx        # SiteNav + docs 페이지 목록
│           │   ├── MarkdownRenderer.tsx
│           │   ├── MarkdownRenderer.css.ts
│           │   └── loader.ts
│           │
│           ├── playground/            # /playground/*  (<AppShell>)
│           │   ├── PlaygroundApp.tsx
│           │   ├── PlaygroundCatalog.tsx   # SiteNav + 컴포넌트 목록
│           │   ├── PlaygroundHomePage.tsx
│           │   ├── PlaygroundDetailPage.tsx
│           │   ├── registry.ts
│           │   └── _parts/{VariantMatrix, PropsInspector, CodePreview}
│           │
│           └── lab/                   # /lab/*  (<AppShell>)
│               ├── LabApp.tsx
│               ├── LabHomePage.tsx
│               ├── LabNav.tsx         # SiteNav + lab 목록
│               └── labs/
│                   ├── stress-test/StressTestLab.tsx
│                   ├── a11y/A11yLab.tsx
│                   ├── motion/MotionLab.tsx
│                   ├── responsive/ResponsiveLab.tsx
│                   ├── theme/ThemeLab.tsx
│                   └── dev/DevLab.tsx
```

---

## 라우팅 자리

| URL | chrome | 컴포넌트 |
|---|---|---|
| `/` | 0 (브랜딩) | `HomePage` — Hero + Component Catalog (layer 별 box grid) |
| `/demo` | 0 (브랜딩) | `DemoHomePage` — 썸네일 + 소개. 클릭 시 새 창 |
| `/demo/[app]` | standalone (각자) | `<Name>App` — 각 데모 자기 chrome |
| `/docs/[slug]` | `<DocsLayout sidebar={<DocsNav />}>` | `DocsApp` — markdown 본문 |
| `/playground` | `<AppShell sidebar={<PlaygroundCatalog />}>` | `PlaygroundHomePage` |
| `/playground/[layer]/[component]` | 같은 shell | `PlaygroundDetailPage` — Matrix + Inspector + Code |
| `/lab` | `<AppShell sidebar={<LabNav />}>` | `LabHomePage` — 썸네일 |
| `/lab/[name]` | 같은 shell | 각 lab 페이지 |

*Home 의 component box 클릭* → `/playground/[layer]/[component]` 로 이동.

---

## 시스템 자리 변경 — `@studio-ui/web` 확장

절대 규칙 4 (확장, 우회 금지) 적용. AppShell · DocsLayout 의 두 자리 확장 :

### 1. `header` prop optional 화

- `header: ReactNode` → `header?: ReactNode`
- header 없을 때 grid 가 *1 row* 로 reflow
- 사용 자리 : 새 app 이 *Header 0* 정체성 → 모든 `<AppShell>` 호출에 header 안 전달

### 2. 모바일 자동 reflow

- viewport `< 768px` (`tokens.breakpoints.mobile`) 시 :
  - 평행 grid → vertical stack
  - sidebar prop 이 있으면 *`<Drawer />` 로 자동 전환* (시스템에 Drawer Component 이미 존재)
  - top strip 자동 표시 — hamburger + (옵션) brand slot
  - hamburger tap → Drawer slide-in
- viewport `≥ 768px` : 현재 grid 그대로
- API 추가 : `mobileBrand?: ReactNode`
- AppShell 내부 state — drawer open/close 자기 관리

새 hook `useBreakpoint` 필요 시 추가 (`packages/web/src/internal/` 또는 `packages/web/src/hooks/`).

---

## 폐기되는 자리

| 자리 | 이유 |
|---|---|
| `apps/demo/src/sections/Header.tsx` | site-wide brand bar 폐기. Sidebar 가 chrome 의 유일한 자리. 시스템 Navbar 컴포넌트가 컨슈머용 자리로 그대로 살아있음. |
| 16 페이지의 `<Header />` import + mount | 위와 짝 |
| `apps/demo/src/sections/DemoNav.tsx` | 데모간 nav 폐기. `/demo/[app]` 이 standalone. |
| `apps/demo/src/sections/AppSidebar.tsx` | *Dashboard 데모 전용 chrome* 으로 이사 (`pages/demo/apps/dashboard/_parts/DashboardSidebar.tsx`). 사이트 공통 sidebar 가 아님. |
| `App-specific shell` wrapper layer | 절대 규칙 4 정확히 — 시스템 Templates 직접 사용. 데모 안 wrapper 자리 0. |

---

## 모바일 자리

*시스템 책임* (옵션 A) 으로 결정. AppShell 이 자동 처리 → 컨슈머는 그냥 `<AppShell sidebar={...}>` 만 호출.

**영향 받는 자리** :
- `AppShell` · `DocsLayout` — 시스템 자리 (Step 0)
- `MarkdownRenderer` — 코드블록 overflow-x, 표 scroll wrapper, 이미지 max-width
- `TableOfContents` — 데스크탑 우측 → 모바일 상단 collapse 또는 숨김
- `DevPanel` — 모바일 collapse 자리 (또는 숨김)
- 새 페이지 — Home catalog · Demo 썸네일 · Playground · Lab 의 grid columns 모바일 reflow (`ResponsiveValue<T>` 활용)

---

## Step 자리

| Step | 자리 | Task |
|---|---|---|
| **Step 0** — 시스템 확장 | AppShell · DocsLayout header optional + 모바일 reflow | #17 |
| **Step 1** — rename + 폴더 이동 | `apps/demo/` → `app/`, sections/ 분산, pages/ 트리, 새 stub, App.tsx routing 재작성, import 갱신, 검증 | #18~#25 |
| **Step 2** — 브랜딩 페이지 신규 | HomePage (Hero + Component Catalog) + DemoHomePage (썸네일) | #26~#27 |
| **Step 3** — Playground 신규 | registry → \_parts (Matrix · Inspector · Code) → 페이지 | #28~#30 |
| **Step 4** — Lab + Docs sidebar 정리 | LabNav · LabHomePage 채움, DocsNav · DocsApp 정리 | #31~#32 |
| **Step 5** — 모바일 자리 | MarkdownRenderer · TableOfContents · DevPanel · 새 페이지 모바일 reflow · 종합 검증 | #34~#38 |
| **마무리** | 최종 검증 + 보고서 + docs 동기화 | #33 |

dependency 그래프 — Step 0 (#17) 과 Step 1 첫 자리 (#18) 가 *blocker 0* (병렬 시작 가능). 나머지는 chain.

---

## 결정 자리 (rationale)

작업 진행 중 결정한 자리들 :

| 자리 | 결정 | 이유 |
|---|---|---|
| `/` 의 정체성 | 컴포넌트 catalog (Hero + atom/molecule/... box grid) | 시스템의 *공식 자리* — 진입자가 *전체 자리* 한눈에 |
| `/demo` 의 정체성 | 썸네일 인덱스 (각자 새 창 열림) | 데모는 *visual proof* 자리 — 인덱스도 시각적 |
| `/demo/[app]` 의 정체성 | standalone — 각자 자기 chrome | 데모는 *완성된 자리* 의 증명. 데모간 nav 가 *진짜 자리* 와 충돌 |
| `/playground/[layer]/[component]` 컨텐츠 | Matrix + Inspector + Code preview (read-only) | 시스템의 *직교 축* 시각 검증 + 인스펙터 + 즉시 복사 가능 코드 |
| Home box 클릭 자리 | `/playground/[layer]/[component]` | catalog → playground 가 자연스러운 흐름 |
| App-specific shell wrapper 자리 | **0 자리** — 시스템 Templates 직접 사용 | 절대 규칙 4 정확히. wrapper 자리는 *시스템 우회* |
| Header 정체성 | 폐기 (시스템 Navbar 는 컨슈머용으로 유지) | *Sidebar 가 chrome 의 유일한 자리* — 결 명확 |
| 모바일 자리 책임 | 시스템 (AppShell) | 절대 규칙 4. 컨슈머가 *모바일 매번 reimplement* 하지 않게 |
| Inter-section nav 자리 | 각 Sidebar 상단 (`<SiteNav />`) | Header 폐기 후 표준 docs 패턴 (Radix · Tailwind 와 같은 결) |
| Brand 자리 | 각 Sidebar 상단 (SiteNav 안) | site nav 와 같은 자리 |
| `apps/demo/` → `app/` rename | 짧고 정확 | *demo* 가 더 이상 정확하지 않음 (5 라우트 그룹 site 임) |
| 패키지 이름 | `@studio-ui/app` | 폴더 이름과 일치. *site* 자리 정체성 반영 |
| 폴더 자리 이름 | `routes/` → `pages/`, `shell/` 폐기, `app/`/`utils/`/`components/` | 평범한 convention. `shell/` 은 단 3 파일을 위한 과한 자리 |

---

## Task 자리 (#17~#38)

진행 순서는 task dependency 그래프 따름. 즉시 시작 가능 자리는 *blocker 0* 의 task.

**Step 0** :
- #17 — 시스템 변경 — AppShell · DocsLayout header optional + 모바일 reflow

**Step 1** :
- #18 — apps/demo/ → app/ rename + 패키지 이름 변경
- #19 — CI workflow + docs 의 apps/demo 참조 일괄 갱신 [blocked: #18]
- #20 — sections/ 분산 — components/ · utils/ · 각 페이지 _parts/ 로 [blocked: #17, #18]
- #21 — pages/ 평면 19 파일 → pages/{home,demo,docs,playground,lab}/ 트리 [blocked: #18]
- #22 — docs 시스템 (MarkdownRenderer + loader) → pages/docs/ 로 [blocked: #18]
- #23 — 새 라우트 stub 생성 — Home · Playground · Lab entry + SiteNav 신규 [blocked: #18, #21]
- #24 — App.tsx routing 전면 재작성 [blocked: #20, #21, #22, #23]
- #25 — 전체 import path 갱신 + Step 1 검증 [blocked: #24]

**Step 2** :
- #26 — HomePage: Hero + Component Catalog [blocked: #25]
- #27 — DemoHomePage: 썸네일 인덱스 [blocked: #25]

**Step 3** :
- #28 — Playground registry (component ↔ variant 축 ↔ props 메타) [blocked: #25]
- #29 — Playground _parts: VariantMatrix · PropsInspector · CodePreview [blocked: #28]
- #30 — Playground 페이지 + Catalog sidebar [blocked: #29]

**Step 4** :
- #31 — Lab 정리: 자기 chrome + LabNav + LabHomePage [blocked: #25]
- #32 — Docs sidebar + DocsApp 정리 [blocked: #25]

**Step 5** :
- #34 — Docs MarkdownRenderer 모바일 자리 [blocked: #25]
- #35 — TableOfContents 모바일 자리 [blocked: #17]
- #36 — DevPanel 모바일 자리 [blocked: #25]
- #37 — 새 페이지 모바일 reflow (Home · Demo · Playground · Lab) [blocked: #26, #27, #30, #31]
- #38 — 모바일 종합 검증 [blocked: #34, #35, #36, #37]

**마무리** :
- #33 — 최종 검증 + 보고서 + docs 동기화 [blocked: #26, #27, #30, #31, #32, #38]

---

## publish 자리와의 관계

이 자리는 *1.0.0 cut 의 자리* 가 아님. 현 publish-readiness (이전 세션 산물) 가 이미 채워졌고, 이 작업은 *site 의 자기 정체성 확립* + *모바일 자리* + *playground 자리* 추가. publish 가능성에 *영향 0* — 현재 폴더 구조로도 publish 가능. 단 :

- *Playground* 가 *컨슈머에게 시스템을 시각화하는 자리* — site 의 핵심 가치
- *모바일 자리* 채워지면 *모바일에서 시스템 검증* 가능 — 디자인 시스템 표방하는 자리에 필수
- *Lab 분리* 후 시스템 stress 가 *데모 흐름과 충돌 0* — 시스템 자기 검증 자리 명확

즉 *publish 직전 또는 직후 자리* 가 자연스러움.

---

## 짝 자리

- [`CHANGELOG.md`](../../../CHANGELOG.md) — 이 작업의 history (Step 별 entry 또는 한 release 로 묶음)
- [`docs/build/theory.md`](../theory.md) — Templates 의 *header optional · 모바일 reflow* 책임 갱신
- [`docs/build/spec.md`](../spec.md) — 영향 받는 자리 (AppShell · DocsLayout) 의 spec 갱신
- [`docs/foundations/responsive.md`](../../foundations/responsive.md) — AppShell 의 자동 모바일 reflow 자리 명시
- `docs/reports/2026-MM-DD-app-restructure.md` — 작업 완료 후 보고서 (Task #33)
