---
title: Navbar
section: Component Library / Components
layer: component
category: layout-chrome
status: stable
---

# Navbar

가로 nav 바. `brand · nav · actions` 세 슬롯으로 구성되며 nav 영역은 *slot 모드* (free-form ReactNode) 또는 *data 모드* (`items: NavbarItem[]`) 둘 다 받습니다. 동반 export 인 `HeaderNavBar` 와 `renderNavbarItems` 는 [`AppFrame`](../templates/app-frame.md) 의 `desktopHeaderNav` 와 [`PageFrame`](../templates/page-frame.md) topbar 가 같은 nav row 를 공유하도록 사용됩니다.

```tsx
import { Navbar } from "@studio-baeks/studio-ui";

<Navbar
  brand={<StudioUILogo />}
  items={[
    { id: "home", label: "Home" },
    { id: "docs", label: "Docs" },
  ]}
  active="home"
  onActiveChange={setActive}
  actions={<Button>Sign in</Button>}
/>
```

---

## When to use

- 사이트 또는 앱 상단의 가로 nav 바. 데스크탑 chrome.
- marketing 사이트의 topbar, 또는 데스크탑 앱 header 의 nav row.
- [`AppFrame`](../templates/app-frame.md) 의 `desktopHeaderNav` chrome 축 또는 [`PageFrame`](../templates/page-frame.md) topbar 가 내부에서 합성합니다 — 직접 마운트는 드뭅니다.

## When not to use

- 세로 nav 라면 [`Sidebar`](./sidebar.md).
- 모바일 하단 탭바라면 [`Dock`](./dock.md).
- 페이지 내부 anchor 목록이라면 [`TableOfContents`](./table-of-contents.md).
- 직접 합성하기보다 가능한 한 [`AppFrame`](../templates/app-frame.md) · [`PageFrame`](../templates/page-frame.md) 의 chrome 축에 데이터를 넘기는 방식을 선호하세요.

---

## Props

### `Navbar`

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `ReactNode` | — | 좌측 brand 슬롯 (로고 등) |
| `nav` | `ReactNode` | — | (a) slot 모드 — free-form nav 영역. `items` 와 동시에 주면 `nav` 가 이김 |
| `items` | `ReadonlyArray<NavbarItem>` | — | (b) data 모드 — 시스템이 NavItem inline row 로 자동 렌더 |
| `active` | `string` | — | 현재 active 항목 id (data 모드) |
| `onActiveChange` | `(id: string) => void` | — | 항목 클릭 콜백 (data 모드) |
| `actions` | `ReactNode` | — | 우측 actions 슬롯 (CTA · account · search) |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |

### `NavbarItem`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | 고유 id |
| `label` | `string` | 표시 라벨 |
| `icon` | `ReactNode` | 좌측 아이콘 (선택) |
| `disabled` | `boolean` | 비활성 항목 |

### `HeaderNavBar` (동반 export)

*Frame 헤더의 canonical 내부 row. AppFrame · PageFrame 이 같은 헤더 모양을 공유하도록 합성용으로 export 됩니다.

| Prop | Type | Description |
|---|---|---|
| `leading` | `ReactNode` | brand 좌측 앞 (모바일 햄버거 등) |
| `brand` | `ReactNode` | brand 슬롯 |
| `items` | `ReadonlyArray<NavbarItem>` | data 모드 항목 |
| `active` | `string` | 현재 active id |
| `onActiveChange` | `(id: string) => void` | 클릭 콜백 |
| `trailing` | `ReactNode` | 우측 actions / account / CTA |

정렬 규칙은 `[leading] [brand] [── items ──] [trailing]`. leading · brand · trailing 은 고정 폭, items 가 남는 공간을 차지하고 부족하면 가로 스크롤 (모든 항목 도달 가능).

### `renderNavbarItems` (동반 export)

`(items, active?, onActiveChange?)` 시그니처. NavItem inline row 한 줄을 그대로 반환합니다. *Frame 외부에서 동일 nav 모양을 다른 chrome 에 끼우고 싶을 때 사용.

---

## Examples

### Data mode

```tsx
<Navbar
  brand={<StudioUILogo />}
  items={[
    { id: "home", label: "Home" },
    { id: "docs", label: "Docs" },
    { id: "explorer", label: "Explorer" },
  ]}
  active="docs"
  onActiveChange={setActive}
/>
```

### Slot mode (custom nav)

```tsx
<Navbar
  brand={<Logo />}
  nav={
    <Inline gap="md">
      <Link href="/products">Products</Link>
      <Dropdown trigger="Resources">…</Dropdown>
      <Link href="/pricing">Pricing</Link>
    </Inline>
  }
  actions={<Button>Sign up</Button>}
/>
```

`nav` 와 `items` 를 동시에 주면 `nav` (slot) 가 우선합니다 — backward compat.

### Inside PageFrame topbar

```tsx
<PageFrame
  topbar={{
    brand: <StudioUILogo />,
    items: [
      { id: "products", label: "Products" },
      { id: "docs", label: "Docs" },
    ],
    active: section,
    onActiveChange: setSection,
    actions: <Button>Sign up</Button>,
  }}
>
  <Section>…</Section>
</PageFrame>
```

PageFrame 이 내부에서 `HeaderNavBar` 로 같은 row 를 합성합니다.

---

## Composition rules

- **`<nav>` 시맨틱** — root 는 `Box as="nav"` 로 렌더. landmark 자동.
- **Raw HTML 금지** — 내부는 Box · Inline · Icon · NavItem 합성.
- **slot 우선** — `nav` 와 `items` 를 동시에 주면 `nav` 가 이깁니다. data 모드는 명시적으로 `nav` 를 빼야 동작합니다.
- **Template 공유** — `renderNavbarItems` 와 `HeaderNavBar` 가 [`AppFrame`](../templates/app-frame.md) `desktopHeaderNav` 와 [`PageFrame`](../templates/page-frame.md) topbar 에서 함께 호출됩니다. nav 한 줄의 시각 정의가 한 곳에 모입니다.

---

## Accessibility

- root 는 시맨틱 `<nav>` — landmark 역할이 자동.
- data 모드의 항목은 [`NavItem`](../atoms/nav-item.md) atom 으로 렌더되어 `aria-current="page"` 가 active 에 자동 부여됩니다.
- 항목이 많아 가로 스크롤이 발생해도 키보드 포커스가 모든 항목에 도달 가능 (`HeaderNavBar` 의 `headerNavScroll` 처리).

---

## Related

- [`Sidebar`](./sidebar.md) — 세로 nav 패널
- [`Dock`](./dock.md) — 모바일 하단 탭바
- [`TableOfContents`](./table-of-contents.md) — 페이지 내부 anchor TOC
- [`Breadcrumb`](../molecules/breadcrumb.md) — 계층 경로

## See also

- [Layout foundation — chrome](../../foundations/layout.md) — chrome 5 축
- [`NavItem`](../atoms/nav-item.md) — 항목 atom
- [`AppFrame`](../templates/app-frame.md) — `desktopHeaderNav` 축이 합성
- [`PageFrame`](../templates/page-frame.md) — topbar 가 합성
