# *Frame 패밀리 완성 — Page · Focus 아키타입 + 작명 확정

`2026-05-16-01-00-template-lab-design-language.md` §9 의 미해결 4건을 이어 처리한 기록.
App 만 있던 신규 템플릿 아키텍처를 *3 아키타입 전부* 로 채우고, 임시였던 작명을
확정하고, rail/DemoNav/절대 규칙 미해결을 닫았다.

> 기존 5 템플릿(AppShell · Section · DashboardLayout · DocsLayout · AuthLayout)은
> 손대지 않았다 — *Frame 패밀리와 병행 존재. 검증 후 수렴(별도 작업).

---

## 1. 작명 확정 — `*Frame` 패밀리

| 임시 | 확정 | 비고 |
|---|---|---|
| `AppFrame` | **`AppFrame`** | 유지 — churn 0 |
| (신규) | **`PageFrame`** | Page 아키타입 |
| (신규) | **`FocusFrame`** | Focus 아키타입 |
| `AppFrameNavItem` | **`FrameNavItem`** | App·Page 공유 → archetype 중립명. `AppFrameNavItem` 은 호환 alias 로 export 유지 |
| `AppFrameNavPattern` | 유지 | App 전용 (`sidebar`·`dock`·`drawer`) |
| (신규) | `PageFrameNavPattern` | Page 전용 (`topbar`·`drawer`) |

**이유** — `App`/`Page` 단어 단독 export 는 소비자 코드와 충돌(거의 모두 자기
`App` 이 있음). `*Frame` 접미사는 충돌을 없애고 한 패밀리로 읽힌다. `AppFrame` 이
이미 그 이름이라 채택 시 코드 변경 최소.

**공유 추출** — `templates/frame.ts` 신설. `FrameNavItem` · `useBreakpoint` ·
`readBreakpoint` · `resolveResponsive` · `groupNav` 를 한 곳에. AppFrame 의
중복 정의를 제거하고 PageFrame 이 같은 규칙으로 nav 를 기계적 렌더.

---

## 2. PageFrame — Page 아키타입

> 위→아래로 긴 스크롤 페이지. **Section 의 부모.**

아키타입 정의축은 *nav chrome 종류*(D1). App=지속 chrome, Page=marketing topbar.

| slot | 의미 |
|---|---|
| `brand?` | 좌상단 |
| `nav?` | 1차 IA — **optional** (brand+CTA 만 있는 marketing 페이지도 Page) |
| `navPattern?` | `ResponsiveValue<"topbar" \| "drawer">` (기본 `{mobile:drawer, tablet:topbar, desktop:topbar}`) |
| `header?` | 우측 CTA·sign-in |
| `sticky?` | 헤더 sticky (기본 true) |
| `footer?` | full-bleed footer band (Section 과 같은 container 폭) |
| `children` | `<Section>` 시퀀스 |

**핵심 결정**

- **스크롤 모델 = 문서 스크롤, 전 사이즈**(D1). App 의 데스크톱 viewport 고정과
  대비되는 지점.
- **본문 padding 0.** Section 이 full-bleed bg + container 를 소유하므로
  PageFrame 은 본문에 padding 을 *더하지 않는다*. App(`padding.lg` 래핑)과의
  결정적 차이. → 기존 Section 이 *부모 템플릿 없이 방치* 되던 문제(redesign §1)
  해소: Section 페이지가 복붙하던 헤더 띠/footer 가 PageFrame chrome 으로 흡수.
- **nav optional.** App 은 nav 가 존재 이유라 필수. Page 는 nav 가 없을 수 있다.
- mobile drawer 는 AppFrame 과 같은 시각(sidebar surface) 재사용.

---

## 3. FocusFrame — Focus 아키타입 (AuthLayout 일반화)

> nav 없는 단일 작업 한 칸.

| slot | 의미 |
|---|---|
| `header?` | 패널 위, 가운데 (logo·title) |
| `footer?` | 패널 아래, 가운데 caption (legal·credit) |
| `width?` | 중앙 칸 max-width — width ladder `sm·md·lg·xl` (기본 `xl`, AuthLayout parity) |
| `children` | 한 작업 |

**핵심 결정 — Card 강제 폐기.** AuthLayout 은 children 을 `<Card>` 로 *강제*
감쌌다. FocusFrame 은 감싸지 않는다 — 404·paywall·full-screen empty 는 카드가
아니다. 카드가 필요한 자리(auth)는 소비자가 children 을 `<Card>` 로 감싼다.
이것이 "AuthLayout 의 일반화"의 실체.

---

## 4. rail navBottom 압축 — `navBottomRail` 슬롯

template-lab-design-language §5.3 이 *"별도 prop 으로 (현재 미구현)"* 로 남긴
설계 방향을 그대로 구현. AppFrame 에 `navBottomRail?: ReactNode` 추가 —
collapsed rail(4rem)에서 `Sidebar.Bottom`(margin-top:auto 하단 핀)에 렌더.
미지정 시 현 동작(rail 에서 navBottom 자리 비움) 유지 — 최소 선택.

AppFrame 은 navBottom 의 *의미를 모른다* — 압축 표현을 자기가 추론하지 않고
소비자가 4rem 어휘(보통 한 IconButton)를 직접 준다. TemplateLabPage 에서
Pro plan card → Upgrade IconButton(primary tonal, ↑ 아이콘)으로 검증.

---

## 5. DemoNav · 절대 규칙

- **DemoNav 제거** (TemplateLabPage). 사이트 메타 nav 가 App chrome 본문에
  있던 컨텍스트 미스매치. app-restructure 계획의 *DemoNav 폐기·standalone 데모*
  방향과 일치. dashboard 와의 컨텐츠 parity 보다 *아키타입 검증의 정합성* 우선.
- **SearchTrigger 절대 규칙 1·2 위반 해소.** `Box as="button"` + raw
  `var(--studio-ui-semantic-border)` + inline border → `Button` atom
  (`color="elevated" variant="outline"`)으로 교체. surface·border·radius·
  focus·cursor·font 를 Button 이 토큰/클래스로 소유. 우회 아닌 시스템 어휘 흡수.

---

## 6. 검증

- `@studio-ui/web` typecheck · build (vanilla-extract) ✓
- `@studio-ui/demo` typecheck · build ✓

---

## 6.5 nav chrome 단순화 — navPattern → mobileNav (후속)

`navPattern: ResponsiveValue<...>` 가 *desktop 에 dock 을 꽂는* 무의미 조합을
허용했다. dock/drawer 는 모바일 전용 어휘 — 모델을 못 박았다.

| | 이전 | 이후 |
|---|---|---|
| AppFrame | `navPattern?: ResponsiveValue<"sidebar"\|"dock"\|"drawer">` | `mobileNav?: "dock"\|"drawer"` (기본 `dock`) |
| desktop/tablet (≥768) | 소비자 지정 | **항상 sidebar** (선택 불가) |
| mobile (<768) | 소비자 지정 | `mobileNav` |
| PageFrame | `navPattern?: ResponsiveValue<"topbar"\|"drawer">` | **prop 없음** — ≥768 topbar / <768 drawer 자동 |

폐기: `AppFrameNavPattern` · `PageFrameNavPattern` · `navPattern` ·
`frame.ts` 의 `resolveResponsive`(미사용). 신설: `AppFrameMobileNav`.
tablet(768~1279)은 desktop 쪽(sidebar) — 시스템 기본 breakpoint 의미와 일치.

**이유** — 최소 선택 원칙. 잘못 쓸 수 없는 조합을 타입에서 제거. breakpoint
전환은 시스템이 자동 — 소비자는 *모바일 nav 어휘 하나* 만 (Page 는 그것도 자동).
PatternDevPanel 은 `mobileNav`(dock|drawer) 토글로 전환(<768 에서만 효과).

## 6.6 데모 콘텐츠 responsive (후속)

템플릿 nav 는 전환되지만 *데모 섹션* 이 데스크톱 고정이라 모바일에서 가로
오버플로(꼬라지). 시스템 responsive 어휘로 수정 :

- `StatsRow` — `Grid columns={4}` → `{ mobile:1, tablet:2, desktop:4 }`
  (Grid columns 는 ResponsiveValue).
- `Hero` — 외곽 `Inline` 에 `wrap` + 텍스트 Stack `minWidth="0"` (좁을 때
  액션이 아래로 접힘, 데스크톱 영향 0).
- `SearchTrigger` — 고정 `width:20rem` → `width:100% maxWidth:20rem
  minWidth:0` (좁은 viewport 에서 축소, 가로 오버플로 방지).
- `HeaderActions` — `Inline` 에 `wrap`.

Playwright 로 390/768/1280 검증 — 가로 오버플로 0, 회귀 0
(tablet=sidebar+2열, desktop=sidebar+4열, mobile=1열+dock).

## 6.7 useBreakpoint 공개 + 모바일 헤더 재설계 (후속)

`wrap` 만으론 헤더가 모바일에서 비대해지고 brand 가 2줄로 깨짐 — *렌더 분기*
가 필요(Box-level ResponsiveValue=CSS 로는 트리 분기 불가). 시스템 자리 제공 :

- **`useBreakpoint` 공개** — `packages/web/src/hooks/useBreakpoint.ts` 신설,
  `@studio-ui/web` 에서 export. `*Frame` 이 내부적으로 쓰던 것을 정식 공개
  (frame.ts 는 re-export 로 단일 정의). 절대 규칙 4 — hack 아닌 시스템 확장.
- **Brand** — mobile 은 로고만 (텍스트 숨겨 2줄 wrap 제거).
- **HeaderActions** — mobile 은 검색 IconButton + 알림 + Avatar(sm) 로 압축
  (검색바·도움말·divider 폐기). desktop 은 기존 풀 클러스터.
- **Hero** — mobile 세로 Stack(헤드라인→액션), desktop `Spacer` 로 액션 우측.
  (역효과였던 `wrap`+`minWidth:0` 제거.)

재검증 390/768/1280 — 모바일 헤더 1줄 컴팩트, 회귀 0.

## 6.8 dev 패널 + Dock viewport 가드 (후속)

모바일에서 dev 스캐폴딩이 *실제 nav(dock)* 를 가리고, Dock 은 항목 8개로
화면 밖 오버플로 :

- **Dock viewport 가드 (시스템)** — `Dock.css.ts` `dockSurface` 에
  `maxWidth: calc(100vw - 2*padding.lg)` + `overflowX:auto`. Dock 에 viewport
  가드가 아예 없던 것을 보강 — 항목이 많아도 화면 밖으로 안 나가고 넘치면
  가로 스크롤. 페이지 가로 오버플로 0 (sw=cw=390).
- **dev 패널** — `DevPanel`·`PatternDevPanel` 기본 접힘(`open=false`),
  + **mobile 비표시**(`useBreakpoint()==="mobile" → null`). dev 도구는
  데모 스캐폴딩 — 모바일에선 실제 chrome(dock) 자리를 양보.

검증 — mobile dock 가림 0 · 깔끔한 bottom nav pill, desktop dev 패널 유지(접힘).

## 6.9 dock 패턴 적합성 + 컴팩트 (후속)

측정 결과 dock 58px 높이 자체는 정상(iOS 탭바급)이나, **8 grouped 항목**이라
viewport 거의 꽉 채운 full-width 슬래브가 됨 — floating pill 이 아님.
근본 원인 = *8항목은 모바일 dock 패턴이 아니다*. dock=3~5 primary,
many/grouped=drawer (시스템이 둘 다 가진 이유).

- **데모 기본 drawer** — `TemplateLabPage`·`ClassExplorerPage` 의 mobileNav
  기본을 `dock`→`drawer`. 8항목 grouped IA → 햄버거→좌측 slide-in (Workspace·
  Team 그룹 + Pro plan, 이미 잘 동작). dock 은 항목 적은 앱 자리로 유지.
- **Dock 컴팩트 (시스템)** — AppFrame dock 아이콘 `md`(16)→`sm`(14),
  `dockSurface`/`dockItem` 세로 padding 을 `gap.xs`(8px, spacing 토큰 최솟값)
  로. 높이 58→~46px. (sidebar nav 아이콘은 md 유지 — dock 만.)

검증 390/768/1280 — mobile=drawer(8항목 정석)·가로 오버플로 0, desktop 회귀 0.

## 6.10 dev 패널 모바일 부활 — 상단 고정 (후속)

dock 을 직접 보려면 `PatternDevPanel`(dock/drawer 토글)이 모바일에서 살아
있어야 함. 비표시(§6.8) 철회 — 대신 *하단 dock 과 자리 충돌* 을 피해 모바일은
**sticky 헤더 아래(상단) 고정** :

- `DevPanel`·`PatternDevPanel` 의 `if(mobile) return null` 제거.
- mobile : `position:fixed`, `insetBottom` 해제, `top = calc(헤더높이 +
  gap.sm)` (sticky 헤더 바로 아래 — 토큰 합성, 소비자의 정상 `tokens` 접근).
- non-mobile : 기존 하단 corner (`insetBottom="md"`) 그대로.

검증 — mobile 상단 패널 토글로 dock 노출(48px 컴팩트, 가림 0), desktop 회귀 0.

## 6.11 drawer 모드 — brand 를 메뉴 안으로 (후속)

drawer 모드(모바일)에서 헤더에 햄버거 + brand 가 따로 떠 있어 중복적.
brand 를 *메뉴(Drawer) 안 상단* 으로 이동 :

- `headerInner` — `{brandNode}` → `{!isDrawer && brandNode}` (drawer 일 땐
  헤더에서 제거. sidebar/dock 모드는 그대로 헤더에 유지).
- Drawer 상단에 `navDrawerHeader` 추가 — brand(좌) + `Spacer` + close(우)
  한 줄. 좌측 padding 은 sidebar 항목과 정렬(`paddingX=sm.layout`).
  기존 absolute `navDrawerClose` → flow row `navDrawerHeader` 로 교체.

검증 — mobile 헤더는 햄버거만, 메뉴 열면 상단에 로고+close, desktop 회귀 0.

## 6.12 desktopNav — sidebar ↔ brandmenu (후속)

데스크톱 nav 도 *선택*. `AppFrame.desktopNav?: "sidebar" | "brandmenu"`
(기본 sidebar) 추가 :

- `pattern = bp==="mobile" ? mobileNav : desktopNav` — desktop/tablet 도
  2 어휘. mobile 은 영향 0(mobileNav 그대로).
- **brandmenu** : sidebar 컬럼 제거, 1-컬럼 viewport-고정 grid. 같은 `nav`
  IA 를 brand 클릭 Popover 로 (group title=overline + NavItem). D3 — 같은
  data IA, 패턴만 다르게 기계적 렌더. `navBottom`·`brandMenu`(계정)는
  divider 뒤에 이어 붙음. brand 필수.
- `brandMenu` prop 의미 확장 : sidebar/dock = brand 클릭 시 그 Popover,
  brandmenu = nav 메뉴 뒤에 append. `renderNavMenu()` 신설(`Text` `Divider`
  import 추가). export `AppFrameDesktopNav`.
- 데모 : `PatternDevPanel` 2축(desktopNav sidebar|brandmenu / mobileNav
  dock|drawer)로 재구성. `TemplateLabPage`·`ClassExplorerPage` 2 state +
  `AccountMenu` brandMenu. (이전 단일 `PatternChoice` 폐기.)

검증 — desktop sidebar(기본·회귀 0) ↔ brandmenu(sidebar 제거·brand 팝업에
nav+Pro plan+계정), mobile drawer 무영향·오버플로 0.

## 6.13 renderNavMenu padding + user/userMenu 분리 (후속)

- **padding 버그** — `popoverContent` 는 padding 0 (내용물이 자기 padding
  소유가 Popover 관례). `renderNavMenu` 에서 누락 → active 하이라이트가
  가장자리 붙고 group title 잘림. `<Box padding="sm" minWidth="lg">` 로 수정.
- **user / userMenu 슬롯 (시스템)** — `brandMenu` 와 대칭. `AppFrame.user?`
  (헤더 맨 우측 아바타 visual) + `userMenu?`(클릭 Popover — 계정·설정·
  로그아웃). brand(좌)↔user(우) 대칭. headerInner 우측에 `userNode`,
  `userOpen` state. **sidebar nav · brandMenu · userMenu 3 자리 독립.**
- 데모 — TemplateLab 에서 계정을 `brandMenu`→`userMenu` 로 이전,
  `user={<Avatar/>}`. HeaderActions 의 Avatar/Divider 제거(시스템 user
  슬롯이 소유). 결과: brand 팝업=nav/workspace, 아바타 팝업=account 로 분리.

검증 — desktop sidebar/brandmenu 양쪽에서 아바타→계정 팝업 독립 동작,
brandmenu 팝업은 nav+ProPlan 만(계정 분리), mobile 헤더 정상·오버플로 0.

---

## 7. 남은 자리 (이번에 닫지 않음 — 명시적 surface)

- **system-level command-trigger 어휘.** SearchTrigger 는 Button 으로 흡수했지만,
  "command palette 호출 바"(검색 아이콘 + placeholder + Kbd, 좌정렬)는 *반복되는
  app chrome affordance* 다. 매번 Button+Inline 합성은 최소 선택에 역행 — 진짜
  자리는 시스템 컴포넌트(예: `CommandTrigger`) 또는 CommandPalette 의 trigger
  슬롯. 이론 우선 원칙상 *로컬 합성을 굳히기 전에* 시스템 확장 논의가 필요.
- **기존 5 템플릿 → *Frame 수렴.** 병행 존재 중. 수렴 시 theory.md ·
  CLAUDE.md 의 Templates 레이어 정의(5종 → *Frame 3 아키타입) 갱신 필요.
- **PageFrame · FocusFrame 시각 데모.** TemplateLabPage 가 App 을 검증하듯
  Page/Focus 의 시각 anchor 페이지가 아직 없음.
- **20rem chrome 폭.** SearchTrigger 의 20rem 은 ladder 외 구조값으로 Box inline
  유지 — width ladder 와의 관계 미정.
