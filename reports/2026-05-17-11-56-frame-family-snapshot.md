# *Frame 패밀리 구조 스냅샷 — App · Page · Focus

`workspace/packages/web/src/templates/` 의 현재 상태를 *코드 그대로* 정리한
참조 문서. 누적된 5 개 라운드(*frame-family-page-focus* · *frame-migration*
· *marketing-redesign* · *appframe-4-axis* · 그리고 brand popover 컨테이너
시스템화)의 *결과 단면*. 변경 history 가 아니라 **지금 어떻게 생겼나** 의 한
화면.

---

## 1. 한눈에 — 3 아키타입의 정의축

```
                  nav chrome              스크롤 모델            본문 폭
   AppFrame       지속 (sidebar/dock)     viewport 고정 / flow   sidebar 옆 잔여
   PageFrame      marketing topbar        문서 스크롤            container max
   FocusFrame     없음                    flow                   width ladder
```

세 아키타입은 **nav chrome 의 종류** 로 가른다 (D1, 절대 정의축).

- `AppFrame` — 지속 nav chrome. 작업이 *다 끝나기 전에 떠나지 않는* 자리.
  대시보드 · 어드민 · 통합 product · docs site.
- `PageFrame` — marketing topbar + 문서 스크롤. *훑어 읽고 떠나는* 자리.
  landing · marketing · demo gallery · 시스템 lab.
- `FocusFrame` — nav 없는 단일 작업 한 칸. *한 결정에 집중* 하는 자리.
  auth · 404 · paywall.

같은 페이지를 어디에 둘지는 *URL 이 아니라 컨텐츠 성격* 이 정한다. 예 :
`/demo/marketing` 은 demo 경로지만 컨텐츠가 marketing → `PageFrame`.

---

## 2. AppFrame — props 전체

```ts
export type AppFrameProps = {
  // ── 헤더 3 앵커 (브랜드 · 가운데 액션 · 유저) ──
  brand?: ReactNode;
  brandMenu?: ReactNode;
  header?: ReactNode;
  user?: ReactNode;
  userMenu?: ReactNode;

  // ── 1차 nav IA — data (children 합성 아님) ──
  nav: ReadonlyArray<AppFrameNavItem>;
  activeNav?: string;
  onNavChange?: (id: string) => void;

  // ── chrome 4-축 독립 토글 ──
  desktopSidebar?: boolean;  // ≥768 좌측 sidebar 컬럼.     기본 true
  brandNav?: boolean;        // brand 클릭 → nav Popover.   기본 false
  mobileDrawer?: boolean;    // <768 햄버거 → drawer.       기본 true
  mobileDock?: boolean;      // <768 하단 dock.             기본 false

  // ── sidebar/drawer 하단 promo 자리 ──
  navBottom?: ReactNode;     // expanded 폭 컨텐츠 (Card · ProgressBar 등)
  navBottomRail?: ReactNode; // collapsed rail (4rem) 압축 자리

  // ── 2차 패널 (목차 · 필터 등) ──
  aside?: ReactNode;

  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export type AppFrameNavItem = FrameNavItem;
// = { id; label; group?; icon?; trailing?; disabled? }
```

### 헤더 3 앵커 — 좌 · 우 · 맨우

`brand`(좌)·`header`(우)·`user`(맨우) 가 **독립**. 각 앵커는 *visual 슬롯*
이고 옆에 짝(`*Menu`)이 붙으면 클릭 가능 → Popover.

| 앵커 | 슬롯 | popover 자리 |
|---|---|---|
| 좌 | `brand` | `brandMenu` (workspace · site switcher) 또는 `brandNav` 의 nav 메뉴 |
| 우 | `header` | (자유 — 검색 trigger · 알림 · CTA 등) |
| 맨우 | `user` | `userMenu` (계정 · 설정 · 로그아웃) |

3 자리는 *서로의 컨텐츠를 모른다*. 예 : Docs 사이트는 brand 가 site switcher,
header 가 검색, user 가 계정 — 한 헤더에 셋 다 독립적으로.

### chrome 4 축 — desktop / mobile × full panel / compact trigger

`brandNav` 가 시스템 *full panel · compact trigger* 직교축의 desktop 쪽,
`mobileDock` 이 mobile 쪽 :

```
                full panel               compact trigger
   desktop      desktopSidebar (col)     brandNav (popover)
   mobile       mobileDrawer (drawer)    mobileDock (bottom)
```

4 boolean 은 **완전히 직교** — 임의 조합 가능. 흔한 패턴 :

| 조합 | 자리 |
|---|---|
| `desktopSidebar` only (기본) | 일반 SaaS dashboard |
| `desktopSidebar` + `brandNav` | Docs 사이트 (sidebar=docs IA, brand=site switcher) |
| `brandNav` only (sidebar 끔) | 가벼운 product · landing-ish app |
| `mobileDrawer` only (기본) | 8 항목 이상 grouped IA — 모바일 |
| `mobileDock` only | 3~5 primary 항목 — 모바일 (mobileDrawer 끔) |
| `mobileDrawer` + `mobileDock` | drawer 로 전체 + dock 으로 primary quick-pick |

### nav IA — data 한 배열, 4 chrome 으로 기계적 렌더

```ts
type FrameNavItem = {
  id: string;
  label: string;
  group?: string;     // 같은 group 끼리 묶여 Sidebar.Section · group-overline
  icon?: ReactNode;   // raw SVG primitives (Icon 컴포넌트가 wrap)
  trailing?: string;  // Badge 로 렌더
  disabled?: boolean;
};
```

**같은 배열** 이 4 chrome 으로 :

- **sidebar** (`renderSidebar`) — `<Sidebar.Section>` 으로 group 분리,
  `<NavItem>` 항목, `<Icon size="md">`. collapsed rail 시 icon-only IconButton.
- **drawer** — sidebar 와 *같은 시각* (재사용). 항목 클릭 시 drawer 자동 닫힘.
- **brand popover nav** (`renderNavMenu`) — group title=overline, `<NavItem>`
  + `<Icon size="sm">` (compact 어휘). navBottom · brandMenu 가 divider 뒤
  append.
- **dock** — primary tab bar. `<Icon size="sm">` 또는 첫 글자 fallback.

### popover shell — brand/user 공통 컨테이너

AppFrame 내부 `popoverShell` 헬퍼가 `<Box padding="xs" minWidth="md">` 로
brand/user popover 내용을 감싼다. `brandMenu` · `userMenu` · `renderNavMenu`
모두 같은 shell 통과 → 소비자는 *raw 컨텐츠* (Stack of NavItems 등) 만 넘김.
padding/minWidth 어휘가 caller 에 누수되지 않음.

### sidebar collapse — active 재클릭 토글

- 이미 active 인 NavItem 클릭 → collapsed/expanded 토글
- 다른 NavItem 클릭 → active 변경 + 강제 expand
- 별도 collapse 토글 버튼 없음 (UI 1 개)

### 레이아웃 분기

- `desktopSidebar` ON (데스크톱) → **locked** : viewport 고정 grid
  `[sidebar col | content]`, header 가 양 컬럼 위 full-width.
- 그 외 (sidebar 없는 데스크톱 · 모바일) → **flow** : 문서 스크롤,
  sticky header + main, mobile chrome (drawer/dock) 은 fixed.

### `aside` — 2차 패널

- desktop : `[content | aside]` 2 컬럼 grid (`contentAsideGrid`)
- mobile : aside 가 content 아래로 (Stack)

---

## 3. PageFrame — props 전체

```ts
export type PageFrameProps = {
  // 좌상단 브랜드 자리
  brand?: ReactNode;

  // 1차 nav IA — data. 자동 chrome 전환 (선택 불가)
  nav?: ReadonlyArray<FrameNavItem>;
  activeNav?: string;
  onNavChange?: (id: string) => void;

  // 헤더 우측 자리 (CTA · sign-in 등)
  header?: ReactNode;

  // 헤더 sticky 여부 (기본 true)
  sticky?: boolean;

  // full-bleed footer band — body 와 같은 container 폭
  footer?: ReactNode;

  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};
```

### nav chrome — 자동 전환 (4-축 모델 없음)

PageFrame 의 nav 는 *선택* 이 없다 :

- `≥768` (tablet/desktop) → topbar 가로줄 (`pageNavRow`, `<NavItem>` flex row)
- `<768` (mobile) → 헤더 햄버거 → 좌측 슬라이드 in Drawer (AppFrame 의
  drawer 와 같은 시각)

`brand`+`CTA` 만 있는 marketing 페이지도 PageFrame — `nav` 가 optional.
dock 은 marketing 에 무의미 (하단 탭바 아님) → 어휘 없음.

### body — 가운데 정렬 container + 넓은 거터

PageFrame body 가 직접 폭/거터/세로 호흡을 소유 (이전 `<Section>` 의 자리) :

```
inner max  = sectionContainerMaxWidth (72rem) + 2 × gutter
gutter     = padding.xl.layout (36px)        // editorial whitespace
paddingY   = layout.section.padding (96px)   // 잡지 호흡
```

→ 페이지 컨텐츠는 `<Stack gap="xl">` 한 줄로 거주. header · body · footer 가
같은 폭에 정렬 (좌우 거터 동일).

### `<Section>` 컴포넌트는 어디로 갔나

`<Section>` template 컴포넌트는 *유지* — full-bleed bg 전환이 진짜 필요한
옛 marketing 어휘 대비. 단 **신규 페이지는 PageFrame body 가 충분** — Section
을 굳이 쓰지 않는 게 컨벤션. 데모에서 Section 을 직접 쓰는 곳은 없음 (모두
PageFrame body 위 Stack 으로 마이그레이션 완료).

---

## 4. FocusFrame — props 전체

```ts
export type FocusFrameWidth = "sm" | "md" | "lg" | "xl";

export type FocusFrameProps = {
  // 패널 위 헤더 (logo · title 등). 가운데 정렬
  header?: ReactNode;
  // 패널 아래 footer (legal · credit 등). 가운데 정렬
  footer?: ReactNode;
  // 중앙 칸 max-width — width ladder. 기본 xl
  width?: FocusFrameWidth;

  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};
```

### nav 없음 — chrome 의 부재 자체가 정의

Focus 의 정의축은 *nav chrome 이 없다* 는 것. 한 작업에만 집중하는 자리 —
login · signup · onboarding step · paywall · 전체화면 empty/error.

### Card 강제 안 함

AuthLayout 의 일반화 (구 5 템플릿 중 하나). AuthLayout 은 children 을 Card 로
*강제* 감쌌지만 — FocusFrame 은 감싸지 않는다. 카드가 필요한 자리(auth)는
소비자가 children 을 `<Card>` 로 감싼다. 404 · paywall 은 카드가 아님.

### 데모 부재 — 남은 자리

현재 데모 페이지 중 FocusFrame 사용은 0 건. `IntegratedAppPage` 의 auth view
는 자체 view router 안에 인라인 — FocusFrame 시각 anchor 페이지 미보유.

---

## 5. 공유 — `templates/frame.ts`

세 *Frame 이 공유하는 어휘 :

```ts
// nav 데이터 타입 — App · Page 공유 (Focus 는 nav 없음)
type FrameNavItem = {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  trailing?: string;
  disabled?: boolean;
};

// group 별로 묶기 (sidebar / topbar 양쪽 사용)
function groupNav(items): Array<{ title?: string; items: FrameNavItem[] }>;

// breakpoint hook — useBreakpoint, readBreakpoint
//   "mobile" (<768) | "tablet" (768~1279) | "desktop" (≥1280)
//   CSS ResponsiveValue 로 안 되는 *렌더 트리 분기* 용
export { useBreakpoint, readBreakpoint } from "../hooks/useBreakpoint";
```

`useBreakpoint` 는 공개 hook (`@studio-ui/web` export). frame.ts 는 re-export
일 뿐, 정의는 `packages/web/src/hooks/useBreakpoint.ts` — 다른 소비자도 같은
JS 분기 어휘를 쓸 수 있게.

---

## 6. 모든 데모 페이지가 어디에 있나

| Frame | 페이지 |
|---|---|
| `AppFrame` | dashboard · admin · app · docs(`/docs`) · docs preview(`/demo/docs`) · template-lab · class-explorer |
| `PageFrame` | `/` landing · marketing · demo index · foundation · components · stress-test · a11y · ai · brand · dev · motion · responsive · theme-lab · mobile |
| `FocusFrame` | (없음) |

---

## 7. 절대 규칙과의 정합

| 규칙 | *Frame 에서 |
|---|---|
| TS 토큰만 | shellLocked · contentLocked · headerBar · pageBodyInner 등 모두 `tokens` 객체 참조. raw hex/var literal 없음 |
| CSS 클래스만 | `resolveXxxClass` 결과 className 적용. 동적 grid template 만 inline (`gridTemplateColumns`) — 토큰 값이지 raw 색·크기 아님 |
| Primitive 이상 raw HTML 금지 | *Frame 은 Box·Stack·Inline 만 렌더. raw `div` 없음 |
| 확장, 우회 금지 | `useBreakpoint` 공개 · `popoverShell` 시스템화 · 4-축 분리 — 모두 *시스템 확장* 으로 해소 |
| Palette 격리 | 영향 없음 (Frame 은 색을 직접 다루지 않음) |

---

## 8. 남은 자리

- `FocusFrame` 시각 anchor 데모 페이지 없음 (auth · 404 자리 후보).
- `<Section>` 컴포넌트 — 사용처 0. 다음 라운드에서 폐기 검토 (full-bleed bg
  전환이 필요한 자리가 진짜 없는지 확인 후).
- `brandNav` 와 sidebar 가 같은 IA 일 때 *workspace switcher* 와 *현재 페이지
  nav* 의 분리 어휘 — `brandMenu` slot 으로 표현은 되지만 시각 anchor 가
  DocsApp 의 SiteSwitcher 1 건뿐.
- PageFrame `<Section>` 폐기 후 *full-bleed bg 전환* 이 필요한 자리(=tall hero
  · 색 대비 strip) 의 대체 어휘 — 현재는 `<Box color="subtle" radius="lg"
  padding="xl">` 가 카드 형식으로 대신하지만 full-bleed 와는 다름.

---

## 9. 참조 — 누적 history

같은 시기 변경의 *과정* 은 별도 리포트들 :

- `2026-05-16-01-05-frame-family-page-focus.md` — 작명 확정 + Page/Focus 신설
- `2026-05-17-01-35-frame-migration.md` — 구 5 템플릿 → *Frame 수렴
- `2026-05-17-02-13-marketing-redesign.md` — PageFrame body container + Landing/
  Marketing editorial 재설계
- `2026-05-17-11-42-appframe-4-axis.md` — desktopNav/mobileNav union 폐기, 4 boolean
- (이번 라운드 — `popoverShell` 어휘 추가는 별도 리포트 없이 본 스냅샷에 반영)
