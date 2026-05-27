---
title: Sidebar
section: Component Library / Components
layer: component
category: layout-chrome
status: stable
---

# Sidebar

세로 nav 패널 컴포넌트. 데스크탑에서 상시 보이는 보조 navigation chrome 입니다. root 는 시맨틱 `<aside>` 이며, `Sidebar.Section` 과 `Sidebar.Bottom` 컴파운드로 nav 항목 그룹과 하단 고정 영역을 구성합니다.

```tsx
import { Sidebar, NavItem } from "@studio-baeks/studio-ui";

<Sidebar>
  <Sidebar.Section title="Main">
    <NavItem active>Dashboard</NavItem>
    <NavItem>Projects</NavItem>
  </Sidebar.Section>
  <Sidebar.Bottom>
    <NavItem>Settings</NavItem>
  </Sidebar.Bottom>
</Sidebar>
```

---

## When to use

- 데스크탑 앱의 *지속* 세로 nav — 대시보드, 관리자, 도구 앱.
- 항목이 그룹화되어 있고 사용자가 자주 페이지를 오가는 경우.
- 보통은 [`AppFrame`](../templates/app-frame.md) 의 `desktopSidebar` chrome 축이 합성합니다. Sidebar 를 직접 마운트하는 경우는 드뭅니다.

## When not to use

- 모바일이라면 [`Drawer`](./drawer.md) (햄버거) 또는 [`Dock`](./dock.md) (하단 탭바). Sidebar 는 데스크탑 chrome.
- 가로 nav 라면 [`Navbar`](./navbar.md).
- 현재 페이지 내부의 anchor 목록이라면 [`TableOfContents`](./table-of-contents.md). Sidebar 는 *앱 전체 nav*, TOC 는 *문서 내부 nav*.
- 직접 마운트하기보다 가능한 한 [`AppFrame`](../templates/app-frame.md) 에 `desktopSidebar="local"` 같은 chrome 축으로 위임하세요.

---

## Props

### `Sidebar`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 보통 `<Sidebar.Section>` 시퀀스 + 마지막에 `<Sidebar.Bottom>` |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |
| `...LayoutableProps` | — | — | `width · grow · padding · gap` 등 Layout prop 전부 forward |

### `Sidebar.Section`

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` | — | 섹션 제목. 있으면 `Text variant="overline"` 으로 렌더 |
| `children` | `ReactNode` | — | NavItem 시퀀스 |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |
| `...LayoutableProps` | — | — | Layout prop forward |

### `Sidebar.Bottom`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 하단 고정 영역 컨텐츠 |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |
| `...LayoutableProps` | — | — | Layout prop forward |

---

## Examples

### Grouped sections

```tsx
<Sidebar>
  <Sidebar.Section title="Main">
    <NavItem active>Dashboard</NavItem>
    <NavItem>Projects</NavItem>
    <NavItem>Tasks</NavItem>
  </Sidebar.Section>
  <Sidebar.Section title="Library">
    <NavItem>Documents</NavItem>
    <NavItem>Media</NavItem>
  </Sidebar.Section>
  <Sidebar.Bottom>
    <NavItem>Settings</NavItem>
    <NavItem>Help</NavItem>
  </Sidebar.Bottom>
</Sidebar>
```

### Inside AppFrame

```tsx
<AppFrame
  desktopSidebar="local"
  navigation={{
    local: {
      items: [
        { id: "dashboard", label: "Dashboard" },
        { id: "projects", label: "Projects" },
      ],
      active: "dashboard",
      onChange: setActive,
    },
  }}
>
  {/* main */}
</AppFrame>
```

`AppFrame` 의 `desktopSidebar="local"` 축이 켜지면 시스템이 내부에서 Sidebar 를 자동으로 합성합니다. 직접 마운트할 필요 없습니다.

### Mobile drawer 안에서 재사용

```tsx
<Drawer open={navOpen} onClose={closeNav} side="left" title="Menu">
  <Drawer.Body>
    <Sidebar>
      <Sidebar.Section>
        <NavItem>Home</NavItem>
        <NavItem>Projects</NavItem>
      </Sidebar.Section>
    </Sidebar>
  </Drawer.Body>
</Drawer>
```

모바일 햄버거가 여는 Drawer 안의 nav 도 Sidebar 그대로 재사용합니다.

---

## Composition rules

- **`<aside>` 시맨틱** — root 는 `Box as="aside"` 로 렌더. landmark 가 자동.
- **Raw HTML 금지** — 내부는 Box · Stack · Text 합성. 항목은 [`NavItem`](../atoms/nav-item.md) atom 으로 합성합니다.
- **Section title 은 overline** — `Sidebar.Section` 의 `title` 은 Text `variant="overline"` 으로 통일 (시스템 결정 — 자유 변경 불가).
- **AppFrame 위임 우선** — 직접 마운트보다 [`AppFrame`](../templates/app-frame.md) 의 `desktopSidebar` chrome 축으로 위임하는 것이 권장 패턴. nav 데이터를 `FrameNavItem[]` 으로 한 번 정의하면 모든 chrome 축이 공유합니다.

---

## Accessibility

- root 는 시맨틱 `<aside>` — landmark 역할이 자동 부여됩니다.
- 항목의 active 상태는 [`NavItem`](../atoms/nav-item.md) 의 `active` prop 이 `aria-current="page"` 를 부여.
- Section title 의 `Text variant="overline"` 은 시각 위계만 — 스크린리더에는 일반 div 로 노출되므로 추가 heading 의미가 필요하면 사용자가 적절한 `as` 를 함께 합성.

---

## Related

- [`Navbar`](./navbar.md) — 가로 nav 바
- [`Dock`](./dock.md) — 모바일 하단 탭바
- [`TableOfContents`](./table-of-contents.md) — 현재 페이지 내부 anchor TOC
- [`Drawer`](./drawer.md) — 모바일 nav 슬라이드 패널

## See also

- [Layout foundation — chrome](../../foundations/layout.md) — chrome 5 축
- [`NavItem`](../atoms/nav-item.md) — 항목 atom
- [`AppFrame`](../templates/app-frame.md) — `desktopSidebar` chrome 축이 합성하는 Template
