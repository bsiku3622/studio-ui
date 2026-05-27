---
title: Dock
section: Component Library / Components
layer: component
category: layout-chrome
status: stable
---

# Dock

floating 하단 navigation. Apple Dock 과 iOS bottom nav 어휘가 만나는 컴포넌트입니다. viewport-agnostic — 모바일의 bottom nav 와 데스크탑의 floating dock 모두 같은 컴포넌트로 그립니다.

```tsx
import { Dock } from "@studio-baeks/studio-ui";

<Dock
  items={[
    { id: "home", icon: <HomeIcon />, label: "Home" },
    { id: "search", icon: <SearchIcon />, label: "Search" },
    { id: "profile", icon: <ProfileIcon />, label: "Profile" },
  ]}
  active="home"
  onActiveChange={setActive}
/>
```

---

## When to use

- 모바일 하단 탭바. 핵심 항목 3~5 개의 라우트 스위치.
- 데스크탑의 floating dock — 도구 모음, 페르소나 스위처, 빠른 액션 모음.
- 보통은 [`AppFrame`](../templates/app-frame.md) 의 `mobileDock` chrome 축이 합성합니다.

## When not to use

- 데스크탑의 *지속* 세로 nav 라면 [`Sidebar`](./sidebar.md).
- 가로 상단 nav 라면 [`Navbar`](./navbar.md).
- 항목이 5 개 초과라면 Dock 는 비좁아집니다 — Navbar 또는 Drawer + Sidebar 조합을 검토하세요.
- 액션 메뉴라면 [`Menu`](../molecules/menu.md) 또는 [`Dropdown`](../molecules/dropdown.md).

---

## Props

### `Dock`

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `ReadonlyArray<DockItem>` | — | 항목 배열 |
| `active` | `string` | — | 현재 active id |
| `onActiveChange` | `(id: string) => void` | — | 항목 클릭 콜백 |
| `floating` | `"fixed" \| "absolute" \| "none"` | `"fixed"` | positioning 모드 (아래 참조) |
| `showLabels` | `"active" \| "all" \| "none"` | `"active"` | 라벨 표시 정책 |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |

### `DockItem`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | 고유 id |
| `icon` | `ReactNode` | 아이콘 |
| `label` | `string` | aria-label + (showLabels 정책에 따라) 시각 라벨 |

### `floating` 의미

| 값 | 의미 |
|---|---|
| `"fixed"` | viewport 기준 floating. 실제 모바일 bottom nav 의 일반적인 모드 |
| `"absolute"` | 가장 가까운 positioned ancestor 기준. device frame demo 같은 컨테이너 안에서 사용 |
| `"none"` | inline 흐름에 그대로 — 사용자가 직접 positioning |

### `showLabels` 의미

| 값 | 의미 |
|---|---|
| `"active"` | active 항목만 라벨 표시. Material Expressive 어휘 |
| `"all"` | 모든 항목 라벨 표시 |
| `"none"` | icon-only. Apple Dock 어휘 |

---

## Examples

### Mobile bottom nav

```tsx
<Dock
  items={[
    { id: "home", icon: <HomeIcon />, label: "Home" },
    { id: "feed", icon: <FeedIcon />, label: "Feed" },
    { id: "create", icon: <PlusIcon />, label: "Create" },
    { id: "alerts", icon: <BellIcon />, label: "Alerts" },
    { id: "me", icon: <UserIcon />, label: "Me" },
  ]}
  active={tab}
  onActiveChange={setTab}
  showLabels="active"
/>
```

### Apple Dock 어휘 (icon-only)

```tsx
<Dock
  items={tools}
  active={tool}
  onActiveChange={setTool}
  showLabels="none"
/>
```

### Inside device frame demo

```tsx
<Box position="relative" width="lg" height="lg">
  <Dock items={items} active={tab} onActiveChange={setTab} floating="absolute" />
</Box>
```

`floating="absolute"` 는 데모용 device frame 안에 dock 을 가두고 싶을 때 사용합니다.

### Inside AppFrame

```tsx
<AppFrame
  mobileDock="local"
  navigation={{
    local: {
      items: [
        { id: "home", label: "Home", icon: <HomeIcon /> },
        { id: "feed", label: "Feed", icon: <FeedIcon /> },
      ],
      active: tab,
      onChange: setTab,
    },
  }}
>
  {/* main */}
</AppFrame>
```

`AppFrame` 의 `mobileDock` chrome 축이 켜지면 시스템이 자동으로 Dock 을 합성합니다.

---

## Composition rules

- **Raw HTML 금지** — 내부는 Box 합성. 시맨틱 list 도 `Box as="ul" / as="li"` 로 렌더.
- **`role="navigation"`** — root Box 에 `role="navigation"` + `aria-label="Dock"` 자동 부여.
- **AppFrame 위임 우선** — 직접 마운트보다 [`AppFrame`](../templates/app-frame.md) 의 `mobileDock` chrome 축으로 위임하세요. nav 데이터를 `FrameNavItem[]` 으로 한 번 정의하면 sidebar · drawer · dock 모두 같은 데이터를 공유합니다.

---

## Accessibility

- 항목 버튼은 네이티브 `<button>` 으로 렌더 — 키보드 포커스 가능.
- `aria-label` 은 `DockItem.label` 에서 자동 부여. `aria-current="page"` 는 active 항목에 자동.
- `showLabels="none"` 이어도 `aria-label` 은 항상 부여되므로 스크린리더에서 항목 의미가 보존됩니다.

---

## Related

- [`Sidebar`](./sidebar.md) — 세로 nav 패널
- [`Navbar`](./navbar.md) — 가로 nav 바
- [`TableOfContents`](./table-of-contents.md) — 페이지 내부 anchor TOC

## See also

- [Layout foundation — chrome](../../foundations/layout.md) — chrome 5 축
- [`AppFrame`](../templates/app-frame.md) — `mobileDock` chrome 축이 합성하는 Template
