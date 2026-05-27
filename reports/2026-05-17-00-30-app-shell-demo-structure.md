# App Shell 아키텍처 + Demo 구조

이 문서는 *현재 시점의 구조* 를 종합한다 — 변경 history(=
`2026-05-16-01-05-frame-family-page-focus.md`)가 아니라, "지금 App shell 이 어떻게
서 있고, 그걸 검증하는 Demo 가 어떻게 구성돼 있는가" 의 스냅샷.

대상 :

1. **App shell** — `*Frame` 아키타입 패밀리 (`AppFrame` · `PageFrame` ·
   `FocusFrame`) + 공유 기반(`frame.ts` · `useBreakpoint`)
2. **Demo** — `TemplateLabPage` 와 그 부품들 (`Brand` · `HeaderActions` ·
   `DevPanel` · `PatternDevPanel` · `Hero` · `StatsRow` 등 sections)

---

## 1. App shell — `*Frame` 3 아키타입

화면의 종류는 *nav chrome 의 종류* 로 3가지다 (D1). 각 아키타입은 한 템플릿.

| 아키타입 | 템플릿 | 정체성 | 흡수(예정) |
|---|---|---|---|
| App | `AppFrame` | 지속 nav chrome + 스크롤 본문 | AppShell · DashboardLayout · DocsLayout |
| Page | `PageFrame` | 위→아래 긴 스크롤 (Section 의 부모) | (신규) + Section |
| Focus | `FocusFrame` | nav 없는 단일 작업 한 칸 | AuthLayout(일반화) |

> 기존 5 템플릿(AppShell · Section · *Layout)은 **병행 존재** — 검증 후 수렴.
> 수렴 시 `theory.md` · `CLAUDE.md` 의 Templates 레이어 정의 갱신 필요.

작명은 `*Frame` 로 확정. nav 데이터 타입은 App·Page 공유라 archetype 중립
`FrameNavItem`(`AppFrameNavItem` 은 호환 alias).

### 1.1 공유 기반 — `templates/frame.ts` + `hooks/useBreakpoint.ts`

```
hooks/useBreakpoint.ts   ← readBreakpoint · useBreakpoint  (공개 export)
        ▲ re-export
templates/frame.ts       ← FrameNavItem · groupNav · (useBreakpoint 재노출)
        ▲ import
AppFrame / PageFrame     ← 같은 IA·breakpoint 규칙으로 nav 기계적 렌더
```

- `FrameNavItem = { id, label, icon?, group?, disabled?, trailing? }` —
  data IA. `icon` 은 *raw SVG primitives* (Frame 이 NavItem 경로면 `<Icon>`
  wrap, IconButton/Dock 경로면 그대로). `trailing` 은 string 고정 어휘(2A).
- `groupNav` — first-seen 순서로 group 묶음.
- `useBreakpoint` — `mobile <768 · tablet 768~1279 · desktop ≥1280`.
  Box-level `ResponsiveValue`(CSS media query)로 안 되는 *렌더 트리 분기*
  자리. 시스템 공개 hook (`@studio-ui/web`).

### 1.2 AppFrame — nav chrome 모델

핵심 결정 : **nav chrome 은 breakpoint 자동 전환, 소비자는 모바일 어휘만 선택.**

| viewport | nav chrome | scroll |
|---|---|---|
| desktop/tablet (≥768) | **항상 sidebar** (선택 불가) | viewport 고정(`shellLocked`), 본문만 스크롤 |
| mobile (<768) | `mobileNav: "dock" \| "drawer"` (기본 dock) | 문서 스크롤(`shellFlow`) |

- `navPattern`(ResponsiveValue)·`AppFrameNavPattern` **폐기** → `mobileNav`
  단 하나. 잘못 쓸 수 없는 조합(desktop 에 dock 등)을 타입에서 제거(최소 선택).
- **sidebar collapse** — `foldable` prop 없음. *active NavItem 재클릭* →
  rail(`RAIL_WIDTH` 4rem, icon-only IconButton stack) 토글. 다른 항목 클릭
  → active 변경 + 강제 expand. 전용 토글 버튼 0.
- **slot** — `brand` · `brandMenu`(Popover) · `header`(우측 액션) ·
  `nav`(필수 IA) · `navBottom`(Sidebar.Bottom — Pro plan 등) ·
  `navBottomRail`(collapsed rail 압축 자리, 미지정 시 비움) · `aside`(2차 패널).
- **drawer 모드 brand** — 헤더엔 햄버거만, brand 는 *메뉴(Drawer) 안 상단*
  (`navDrawerHeader` : brand 좌 + close 우). sidebar/dock 모드는 brand 가
  헤더에 그대로.
- **Dock** — viewport 가드(`maxWidth: calc(100vw - 2·padding.lg)` +
  `overflowX:auto`)로 항목 많아도 화면 밖 안 나감. AppFrame 이 dock 아이콘은
  `sm`(컴팩트), sidebar nav 아이콘은 `md`.

### 1.3 PageFrame — Section 의 부모

- nav chrome 자동 : ≥768 = sticky **topbar**(brand · nav 가로줄 · actions),
  <768 = 헤더 햄버거 → **drawer**. 패턴 prop 없음(dock 은 Page 에 무의미).
- **본문 padding 0** — `<Section>` 이 full-bleed bg + container 를 소유.
  PageFrame 은 본문에 padding 을 더하지 않는다 (App 의 `padding.lg` 래핑과
  결정적 차이). 기존 Section 의 *부모 자리*.
- 전 사이즈 문서 스크롤. nav optional(brand+CTA 만 있는 marketing 도 Page).
- slot — `brand` · `nav?` · `header?` · `sticky?`(기본 true) · `footer?`
  (full-bleed band, Section 과 같은 container 폭).

### 1.4 FocusFrame — AuthLayout 일반화

- nav 없음(아키타입 정의). 중앙 1칸 + `header?`(위) · `footer?`(아래).
- **Card 강제 폐기** — AuthLayout 은 children 을 `<Card>` 로 강제 감쌌으나
  FocusFrame 은 안 함(404·paywall 은 카드 아님). 필요 자리는 소비자가 감쌈.
- `width?` — width ladder `sm·md·lg·xl`(기본 xl, AuthLayout parity).

---

## 2. 반응형 모델 (두 층)

| 층 | 메커니즘 | 자리 |
|---|---|---|
| CSS | Box-level `ResponsiveValue<T>` → media query | width·columns·gap 등 *값* 분기 (예: `StatsRow` `columns={{mobile:1,tablet:2,desktop:4}}`) |
| JS | `useBreakpoint()` → 렌더 분기 | 트리 자체가 달라지는 자리 (nav chrome, 모바일 컴팩트 헤더, Hero 세로↔가로) |

규칙 : *값만 바뀌면* CSS(ResponsiveValue), *컴포넌트 트리가 바뀌면* JS(hook).
tablet 은 desktop 쪽(mobile 만 <768).

---

## 3. Demo 구조 — `TemplateLabPage`

`/demo/template-lab` 은 App 아키타입(`AppFrame`)의 시각 검증 자리.
`/demo/dashboard` 와 같은 본문 컨텐츠를 AppFrame 셸 위에 얹는다.

```
TemplateLabPage
├─ <AppFrame
│    brand={<Brand/>}                 # 로고 + "Studio Baeks" (nowrap)
│    header={<HeaderActions/>}         # 데스크톱: SearchTrigger+알림+도움말+Divider+Avatar
│    │                                 # 모바일: 검색IconBtn+알림+Avatar(sm) (컴팩트)
│    nav={NAV}                         # 8항목 grouped (Workspace 5 · Team 3)
│    navBottom={<ProPlanCard/>}        # Sidebar.Bottom
│    navBottomRail={<ProPlanRail/>}    # collapsed rail 압축(Upgrade IconBtn)
│    mobileNav={choice}>               # 기본 "drawer" (8항목 grouped → drawer 정석)
│      <Stack> Hero · AlertBanner · StatsRow · EngagementCard
│              · CustomersCard · InviteCard · VariantLadder </Stack>
│  </AppFrame>
└─ <PatternDevPanel/>                  # mobileNav(dock|drawer) 토글
```

### 3.1 부품

| 부품 | 역할 | 반응형 |
|---|---|---|
| `Brand` | 로고 + 텍스트 | 텍스트 `whiteSpace:nowrap` (좁은 헤더 2줄 wrap 방지). drawer 면 메뉴 안으로 |
| `SearchTrigger` | command palette 호출 바 | `Button`(elevated/outline) 합성 — raw HTML·var·inline border 0(절대 규칙 1·2). `width:100% maxWidth:20rem` 축소 |
| `HeaderActions` | 헤더 우측 클러스터 | `useBreakpoint` — 모바일 컴팩트(검색 IconButton) / 데스크톱 풀 |
| `Hero` | 헤드라인 + 액션 | 모바일 세로 `Stack`, 데스크톱 `Inline`+`Spacer`(액션 우측) |
| `StatsRow` | 4 StatCard | `Grid columns={{mobile:1,tablet:2,desktop:4}}` |

### 3.2 Dev 패널 — `DevPanel` · `PatternDevPanel`

데모 *스캐폴딩* (시스템 아님). 공통 어휘 :

- 기본 **접힘**(`open=false`) — 콘텐츠·dock 가림 방지.
- 위치 — non-mobile 은 하단 corner(`insetBottom="md"`), **mobile 은
  sticky 헤더 아래 상단 고정**(`top = calc(헤더높이 + gap.sm)`,
  `bottom:auto`) — 하단 dock 과 자리 충돌 회피.
- `DevPanel`(우) — primary color · theme(light/dark). `PatternDevPanel`(좌)
  — `mobileNav`(dock|drawer) 토글(<768 에서만 효과).

### 3.3 dock vs drawer — 패턴 적합성

- **dock** = 3~5 primary 목적지(iOS/Material bottom-nav). 컴팩트 floating
  pill (~48px). 항목 적은 앱 자리.
- **drawer** = 많거나 grouped IA. 8항목(Workspace·Team) → 햄버거 → 좌측
  slide-in (그룹 + Pro plan). `TemplateLabPage`·`ClassExplorerPage` 기본.
- 시스템이 둘 다 갖는 이유 = IA 규모에 맞는 모바일 nav 선택.

---

## 4. 검증

`@studio-ui/web` · `@studio-ui/demo` typecheck · build(vanilla-extract) 그린.
Playwright 390/768/1280 실측 — 가로 오버플로 0, 패턴 전환 정상, 데스크톱
회귀 0.

---

## 5. 남은 자리 (명시적 surface)

- system-level **command-trigger** 어휘 — SearchTrigger 는 Button 합성으로
  흡수했으나, 반복되는 app chrome affordance 라 시스템 컴포넌트 자리가 정석.
- 기존 5 템플릿 → `*Frame` **수렴** (병행 존재 중). 수렴 시 theory·
  components·CLAUDE.md 레이어 정의 동반 갱신.
- **PageFrame · FocusFrame 시각 데모** — App 의 TemplateLabPage 에 대응하는
  검증 페이지 미존재.
- Dock 의 *정석 overflow* (4~5 primary + "More") — 현재는 viewport 가드로
  *안 깨지게* 만 막아둔 상태.
- `SearchTrigger` 20rem — ladder 외 chrome 구조값. width ladder 와의 관계 미정.

---

## 짝 자리

- [2026-05-16 — Frame Family · Page/Focus](./2026-05-16-01-05-frame-family-page-focus.md)
  — 이 구조에 도달한 *변경 history* (작명 확정 · navPattern→mobileNav ·
  responsive · dock/drawer · dev 패널 등 §1~§6.11).
- [2026-05-15 — Template Redesign](./2026-05-15-23-16-template-redesign.md) — 3
  아키타입 합의 (D1~D3).
- [2026-05-16 — Template Lab Design Language](./2026-05-16-01-00-template-lab-design-language.md)
  — TemplateLab 디자인 언어의 *왜*.
