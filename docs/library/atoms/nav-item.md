---
title: NavItem
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# NavItem

단일 네비게이션 행. 두 variant 로 sidebar 의 block 행과 inline (Navbar) 의 가로 행을 모두 표현한다. `active` 일 때 `aria-current="page"` 가 자동 부여된다.

```tsx
import { NavItem } from "@studio-baeks/studio-ui";

<NavItem active icon={<Icon><path d="..." /></Icon>}>Dashboard</NavItem>
```

---

## When to use

- Sidebar · Drawer · Dock · Navbar 안의 *네비게이션 행* 단위. Studio UI 의 frame chrome (sidebar · headerNav · drawer · dock) 이 이 atom 으로 채워진다.
- `active` 가 *현재 페이지* 를 의미하는 경우 — `aria-current="page"` 가 자동.

## When not to use

- *액션* 을 트리거하는 행이라면 [`Button`](./button.md) (variant=ghost).
- *외부 링크* 라면 [`Link`](./link.md). NavItem 은 `<button>` element 기반이라 페이지 이동 의도가 약하다.
- 토글 상태(다중 선택) 라면 [`Chip`](./chip.md).
- 보통은 atom 직접 사용보다 [`AppFrame`](../templates/app-frame.md) 의 nav data 가 NavItem 을 자동 렌더해준다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"sidebar" \| "inline"` | `"sidebar"` | `sidebar` = block 행 (width 100%, active = primary tonal bg). `inline` = 가로 nav (content width, bg 없음, active = primary 색만) |
| `active` | `boolean` | `false` | 현재 위치 표시. `aria-current="page"` 자동 부여 |
| `icon` | `ReactNode` | — | 라벨 왼쪽 아이콘. `<Icon>` 권장 |
| `trailing` | `ReactNode` | — | 라벨 오른쪽 보조 항목. badge · chevron · count 등 |
| `disabled` | `boolean` | `false` | 비활성 상태 |
| `children` | `ReactNode` | — | 라벨 |
| `ref` | `Ref<HTMLButtonElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `ButtonHTMLAttributes` (`onClick · aria-* · data-*` 등) 를 forward 한다.

---

## Examples

### Sidebar (default)

```tsx
<Stack gap="3xs">
  <NavItem active icon={<Icon><path d="..." /></Icon>}>Dashboard</NavItem>
  <NavItem icon={<Icon><path d="..." /></Icon>}>Projects</NavItem>
  <NavItem icon={<Icon><path d="..." /></Icon>} trailing={<Badge>3</Badge>}>Inbox</NavItem>
</Stack>
```

### Inline (Navbar)

```tsx
<Inline gap="md">
  <NavItem variant="inline">Docs</NavItem>
  <NavItem variant="inline" active>Library</NavItem>
  <NavItem variant="inline">Playground</NavItem>
</Inline>
```

### Disabled

```tsx
<NavItem disabled icon={<Icon><path d="..." /></Icon>}>Coming soon</NavItem>
```

---

## Composition rules

- **Raw HTML 1회** — NavItem 은 자기 root `<button>` 만 직접 렌더한다. 내부 icon / label / trailing 슬롯은 시스템 소유 `<span>`.
- **active 색 결정** — `sidebar` variant 일 때 active = `primary plain`, 비활성 = `canvas ghost`. `inline` 은 typographic — bg 없이 색만 표시.
- **Frame data 우선** — 직접 NavItem 을 합성하기보다 [`AppFrame`](../templates/app-frame.md) 의 `local · global · account` nav data API 가 일반적이다.

---

## Accessibility

- 네이티브 `<button>` element — 키보드 포커스 · Enter/Space 활성화 자동.
- `aria-current="page"` 가 `active` 값과 동기.
- `icon` 슬롯은 `aria-hidden="true"` 처리 — 라벨이 accessible name 을 책임진다.

---

## Related

- [`Button`](./button.md) — 액션 행 (variant=ghost)
- [`Link`](./link.md) — 외부 링크
- [`AppFrame`](../templates/app-frame.md) — NavItem 을 data 로 자동 렌더
- [`Navbar`](../components/navbar.md) — inline NavItem 의 컨테이너

## See also

- [Layout foundation](../../foundations/layout.md) — frame chrome 5축
- [Color foundation](../../foundations/color.md) — active 색 결정
