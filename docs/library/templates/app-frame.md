---
title: AppFrame
section: Component Library / Templates
layer: template
category: frame
status: stable
---

# AppFrame

지속 nav chrome 이 있는 앱 골격이다. 대시보드 · 워크스페이스 · 관리자 화면처럼 *내비게이션이 항상 보여야 하는* 앱에 쓴다. 같은 nav 데이터 (`FrameNavItem[]`) 가 3 category (`local · global · account`) × 5 chrome 축으로 기계적 렌더된다.

```tsx
import { AppFrame } from "@studio-baeks/studio-ui";

<AppFrame
  brand={<Brand />}
  local={{ items: pages, active: pageId, onChange: setPage }}
  account={{ trigger: <Avatar />, menu: <AccountMenu /> }}
>
  {content}
</AppFrame>
```

기본값만으로 흔한 SaaS 골격 (desktop sidebar + mobile drawer, 둘 다 `local`) 이 나온다. chrome prop 0 개 + `local` 데이터만 넘기면 된다.

---

## When to use

- **지속적인 좌측 sidebar 또는 모바일 hamburger drawer 가 있는 앱** — 대시보드 · 어드민 · 워크스페이스.
- **여러 앱을 한 사이트 안에서 옮겨다니는 경우** — `global` 데이터 + `brandNav` 또는 `desktopHeaderNav` 로 앱 사이 진입점.
- **유저 자리가 필요한 경우** — `account` 슬롯이 헤더 맨 우측에 고정 트리거를 그린다.
- **본문 옆에 보조 패널 (TOC · 필터)** — `aside` 슬롯은 `AppFrame` 만 가진다.

## When not to use

- 마케팅 · 랜딩 · 도큐먼트 페이지라면 [`PageFrame`](./page-frame.md). topbar + scroll content 가 그쪽 자리.
- 로그인 · 가입 · 404 · paywall 처럼 nav 가 *없어야* 하는 단일 작업이면 [`FocusFrame`](./focus-frame.md).
- 단순한 컨텐츠 블록 배치라면 Frame 이 아니라 [`Box`](../primitives.md) · [`Stack`](../primitives.md). Templates 는 *페이지 전체* 골격용.

---

## Props

### Brand · header · content

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `ReactNode` | — | 헤더 좌상단 brand 슬롯 (logo 등). `brandNav` 가 켜진 경우 클릭 트리거가 된다 |
| `brandMenu` | `ReactNode` | — | brand Popover 의 free-form 메뉴 (workspace switcher 등). `brandNav` 켜져 있으면 nav 메뉴 뒤에 divider 로 이어 붙는다 |
| `header` | `ReactNode` | — | 헤더 우측 free-form (검색 · 알림 · 액션) |
| `aside` | `ReactNode` | — | 본문 우측 보조 패널 (목차 · 필터). `AppFrame` 만 가지는 슬롯 |
| `navBottom` | `ReactNode` | — | sidebar/drawer 하단 promo (Pro 카드 등) |
| `navBottomRail` | `ReactNode` | — | 접힌 rail (4rem) 의 하단 슬롯 |
| `children` | `ReactNode` | — | 본문 |

### Nav category — data IA

| Prop | Type | Default | Description |
|---|---|---|---|
| `local` | `FrameNavGroup` | — | 앱 *내부* IA. 같은 앱 안 페이지 사이 길찾기 |
| `global` | `FrameNavGroup` | — | 앱 *사이* IA. 사이트 안 여러 앱 사이 길찾기 |
| `account` | `AppFrameAccount` | — | 유저 자기 항목 — 헤더 맨 우측 트리거, 클릭 → Popover |

### Chrome 5 축 — 어디에 그릴지

| Prop | Type | Default | Recommended kind | Viewport |
|---|---|---|---|---|
| `desktopSidebar` | `ChromeFlag` | `true` | `local` | desktop |
| `desktopHeaderNav` | `ChromeFlag` | `false` | `global` | desktop |
| `brandNav` | `ChromeFlag` | `false` | `global` | 전 사이즈 |
| `mobileDrawer` | `ChromeFlag` | `true` | `local` | mobile |
| `mobileDock` | `ChromeFlag` | `false` | `local` | mobile |

`ChromeFlag = boolean | "local" | "global"`. `true` 면 recommended kind, `"local"` / `"global"` 이면 명시적 kind, `false` 면 끈다. 해당 category 의 데이터 (`local` / `global`) 가 없거나 비어 있으면 자동으로 그려지지 않는다.

### 기타

| Prop | Type | Default | Description |
|---|---|---|---|
| `sidebarFoldable` | `boolean` | `true` | active 항목 재클릭 → icon-only rail 로 접기 허용. `false` 면 rail 모드 자체가 없음 |
| `className` | `string` | — | root element class merge |
| `style` | `CSSProperties` | — | root element inline style |

### Shared types

```ts
type FrameNavItem = {
  id: string;
  label: string;
  icon?: ReactNode;     // raw SVG primitives 권장
  group?: string;       // group 헤더로 묶이는 기준
  disabled?: boolean;
  trailing?: string;    // Badge 로 그려짐
};

type FrameNavGroup = {
  items: ReadonlyArray<FrameNavItem>;
  active?: string;
  onChange?: (id: string) => void;
};

type AppFrameAccount = {
  trigger: ReactNode;   // 헤더 우측 트리거 (아바타 등)
  menu?: ReactNode;     // 클릭 Popover 내용. 미지정 시 정적 표시
};

type ChromeFlag = boolean | "local" | "global";
```

---

## Examples

### Basic — SaaS 기본 (sidebar + mobile drawer)

```tsx
const pages: FrameNavItem[] = [
  { id: "home", label: "Home", icon: <path d="..." /> },
  { id: "projects", label: "Projects", icon: <path d="..." />, group: "Work" },
  { id: "billing", label: "Billing", group: "Account" },
];

<AppFrame
  brand={<Brand />}
  local={{ items: pages, active: page, onChange: setPage }}
  account={{ trigger: <Avatar />, menu: <AccountMenu /> }}
>
  <Outlet />
</AppFrame>
```

`desktopSidebar` 와 `mobileDrawer` 가 기본 켜져 있어 추가 prop 없이 동작한다.

### Multi-app — global nav 추가

```tsx
<AppFrame
  brand={<Brand />}
  local={{ items: pages, active: page, onChange: setPage }}
  global={{ items: apps, active: appId, onChange: setApp }}
  account={{ trigger: <Avatar />, menu: <AccountMenu /> }}
  desktopHeaderNav        // global 을 헤더 top tabs 로
>
  <Outlet />
</AppFrame>
```

`desktopHeaderNav` 와 `brandNav` 는 *대안* 이다 — global 진입점이 둘이라 중복되므로 같이 켜지 말 것. `desktopHeaderNav` 를 쓰면 brand 슬롯은 home 링크로 두는 것이 자연스럽다.

### Brand 클릭 → global nav Popover

```tsx
<AppFrame
  brand={<Brand />}
  local={{ items: pages, active: page, onChange: setPage }}
  global={{ items: apps, active: appId, onChange: setApp }}
  brandNav                // brand 클릭 → global Popover
>
  <Outlet />
</AppFrame>
```

`brandNav` 는 전 사이즈에 동작하므로 모바일 global 진입점도 겸한다.

### Mobile dock — local 을 하단 탭바로

```tsx
<AppFrame
  local={{ items: pages, active: page, onChange: setPage }}
  mobileDrawer={false}
  mobileDock              // 모바일 하단 floating dock
>
  <Outlet />
</AppFrame>
```

### Aside — 본문 우측 보조 패널

```tsx
<AppFrame
  brand={<Brand />}
  local={{ items: pages, active: page, onChange: setPage }}
  aside={<TableOfContents />}
>
  <Article />
</AppFrame>
```

데스크톱은 2-column grid, mobile 은 본문 아래로 자동 stack 된다.

### Sidebar foldable 끄기

```tsx
<AppFrame
  local={{ items: pages, active: page, onChange: setPage }}
  sidebarFoldable={false}   // rail 모드 자체 비활성
>
  <Outlet />
</AppFrame>
```

---

## Composition rules

- **컨텐츠 소유 금지** — `AppFrame` 은 layout shell. `children · brand · header · aside · navBottom` 등 슬롯으로만 컨텐츠를 받는다. raw HTML 직접 렌더는 절대 안 된다 (절대 규칙 3).
- **Nav 는 data IA** — `FrameNavItem[]` 배열을 category 별로 넘긴다. 같은 배열이 chrome 축마다 다른 컴포넌트 (Sidebar · Drawer · HeaderNavBar · Dock) 로 *기계적* 렌더된다. 호출자는 어떤 컴포넌트로 그려질지 알 필요가 없다.
- **`desktopHeaderNav` 와 `brandNav` 동시 사용 금지** — 둘 다 `global` 진입점이라 중복된다.
- **Account 위치는 시스템 소유** — 헤더 맨 우측, Popover 트리거. 호출자는 trigger 와 menu 내용만 결정한다.
- **`PageFrame` 의 topbar 와 `desktopHeaderNav` 는 같은 [`Navbar`](../components/navbar.md) (`HeaderNavBar`) 컴포넌트** — `items / active / onActiveChange` 데이터 API 가 동일하다.
- **Layout prop forward 안 됨** — Templates 는 자기 자리를 자기가 결정한다. `width · grow · selfAlign` 등을 받지 않는다.

---

## Responsive behavior

| Chrome 축 | < 768px (mobile) | ≥ 768px (tablet/desktop) |
|---|---|---|
| `desktopSidebar` | 그리지 않음 | 좌측 세로 패널 (접힘 → icon rail) |
| `desktopHeaderNav` | 그리지 않음 | 헤더 가로 탭 |
| `brandNav` | brand 클릭 Popover | brand 클릭 Popover |
| `mobileDrawer` | 햄버거 → 좌측 슬라이드 Drawer | 그리지 않음 |
| `mobileDock` | 하단 floating dock | 그리지 않음 |

Breakpoint 는 `useBreakpoint()` 가 결정 (768px 컷오프). 데스크톱 sidebar 가 활성이면 viewport 고정 grid (`100dvh`), 아니면 문서 스크롤 flow.

---

## Accessibility

- 헤더는 `<header>`, 본문은 `<main>` landmark 로 렌더된다.
- Drawer 열기/닫기 IconButton 에 `aria-label="Open navigation" / "Close navigation"` 자동 부여.
- Sidebar / drawer / dock 의 active 항목은 `aria-current="page"` 자동 (rail 모드의 IconButton 포함).
- Popover (brand · account) 는 [`Popover`](../molecules/popover.md) 의 focus trap · ESC 닫기 어휘 그대로.

---

## Related

- [`PageFrame`](./page-frame.md) — marketing topbar + scroll content
- [`FocusFrame`](./focus-frame.md) — nav 없는 단일 작업

## See also

- [Get Started / Use AppShell](../../get-started/use-appshell.md) — Frame 선택과 nav 운용 처방
- [Layout foundation](../../foundations/layout.md) — chrome 토큰 · sidebar/header 치수
- [Responsive foundation](../../foundations/responsive.md) — breakpoint 어휘
- [`Navbar`](../components/navbar.md) — `HeaderNavBar` 데이터 API (PageFrame 과 공유)
- [`Sidebar`](../components/sidebar.md) — desktop sidebar 의 렌더 컴포넌트
- [`Drawer`](../components/drawer.md) — mobile drawer 의 렌더 컴포넌트
- [`Dock`](../components/dock.md) — mobile dock 의 렌더 컴포넌트
