---
title: Menu
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# Menu

수직으로 쌓이는 *액션 리스트*. WAI-ARIA Menu 패턴 — roving tabindex + ↑/↓/Home/End 방향키. Menu 자체는 *컨텐츠* 일 뿐 — 떠 있는 면은 [`Dropdown`](./dropdown.md) 또는 [`Popover`](./popover.md) 가 owner.

```tsx
import { Menu, Dropdown } from "@studio-baeks/studio-ui";

<Dropdown trigger="Actions">
  <Menu>
    <Menu.Item onClick={onEdit}>Edit</Menu.Item>
    <Menu.Item onClick={onDuplicate}>Duplicate</Menu.Item>
    <Menu.Item onClick={onDelete} disabled>Delete</Menu.Item>
  </Menu>
</Dropdown>
```

---

## When to use

- *액션* (`onClick`) 의 묶음 — Edit · Duplicate · Delete 같은 명령 리스트.
- 컨텍스트 메뉴 · 옵션 메뉴 · "more actions" 패널.
- 항목마다 *아이콘 + 라벨 + trailing* (단축키 · 화살표) 가 필요한 경우.

## When not to use

- 폼 값 *선택* 이라면 [`Select`](./select.md) (단일) · [`MultiSelect`](./multi-select.md) (다중) — Menu 는 *action*, Select 는 *value*.
- 페이지 항해라면 [`NavItem`](../atoms/nav-item.md) (`aria-current=page`). Menu.Item 은 `onClick` 액션 의미.
- 떠 있지 않은 정적 액션 리스트라면 Stack + [`Button`](../atoms/button.md) 직접 구성.

Menu 는 *컨텐츠* — 떠 있게 만들려면 [`Dropdown`](./dropdown.md) 이나 [`Popover`](./popover.md) 안에 넣는다.

---

## Props

### `Menu` (Root)

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `Menu.Item` 들. |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

### `Menu.Item`

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `ReactNode` | — | 왼쪽 아이콘. [`Icon`](../atoms/icon.md) 권장. |
| `trailing` | `ReactNode` | — | 오른쪽 슬롯 (단축키 · 체크 마크 · chevron). |
| `disabled` | `boolean` | `false` | 비활성. 키보드 항해(roving)에서도 건너뛴다. |
| `children` | `ReactNode` | — | 라벨. |

native `ButtonHTMLAttributes` (`onClick · aria-* · data-*` 등, `color` 제외) 와 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Inside Dropdown

```tsx
<Dropdown trigger="More">
  <Menu>
    <Menu.Item icon={<Icon>…</Icon>} onClick={onEdit}>Edit</Menu.Item>
    <Menu.Item icon={<Icon>…</Icon>} trailing="⌘D" onClick={onDuplicate}>
      Duplicate
    </Menu.Item>
  </Menu>
</Dropdown>
```

### Inside Popover (custom trigger)

```tsx
<Popover.Root open={open} onOpenChange={setOpen}>
  <Popover.Trigger>
    <IconButton aria-label="More"><Icon>…</Icon></IconButton>
  </Popover.Trigger>
  <Popover.Content role="menu">
    <Menu>
      <Menu.Item onClick={…}>Rename</Menu.Item>
      <Menu.Item onClick={…}>Archive</Menu.Item>
    </Menu>
  </Popover.Content>
</Popover.Root>
```

`Popover.Content` 의 `role` 을 `"menu"` 로 override.

### Disabled item

```tsx
<Menu.Item disabled onClick={onDelete}>Delete (admin only)</Menu.Item>
```

---

## Composition rules

- **Menu 는 컨텐츠** — 자기 자신은 떠 있지 않다. 떠 있게 하려면 `Dropdown` 또는 `Popover` 의 `children` 으로 넣는다.
- **Raw HTML 직접 렌더 금지** — root 는 `Box`, item 은 `Box as="button"`.
- **Disabled 는 키보드도 skip** — roving 이 enabled item 만 훑는다.

---

## Accessibility

- root 에 `role="menu"`, item 에 `role="menuitem"` 이 부여된다.
- 첫 enabled item 만 `tabIndex=0`, 나머지는 `-1`. ↑/↓ 로 focus 이동 (wrap around), Home/End 로 양끝.
- disabled item 은 키보드 항해에서 건너뛴다.
- 떠 있을 때 ESC 로 닫는 동작은 owner (`Dropdown` / `Popover`) 의 책임.

---

## Related

- [`Dropdown`](./dropdown.md) — Field-trigger + Menu 의 흔한 합성
- [`Select`](./select.md) — 폼 값 선택 (action 이 아닌 value)
- [`MultiSelect`](./multi-select.md) — 다중 선택 (Menu 합성으로 구현됨)
- [`Popover`](./popover.md) — 일반 떠 있는 면

## See also

- [Interaction foundation](../../foundations/interaction.md) — 키보드 항해 · roving tabindex
- [`Icon` atom](../atoms/icon.md) — Menu.Item 의 `icon` 슬롯
