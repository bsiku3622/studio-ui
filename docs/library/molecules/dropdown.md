---
title: Dropdown
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# Dropdown

Field 모양 trigger + Popover 의 *generic* 합성. `children` 은 popover content 그대로 — Menu 로 감싸지 않는다. ([`Select`](./select.md) · [`MultiSelect`](./multi-select.md) · [`DatePicker`](./date-picker.md) 가 모두 Dropdown 위에 얹혀 있다.)

```tsx
import { Dropdown, Menu } from "@studio-baeks/studio-ui";

<Dropdown trigger="Actions">
  <Menu>
    <Menu.Item onClick={…}>Edit</Menu.Item>
    <Menu.Item onClick={…}>Duplicate</Menu.Item>
  </Menu>
</Dropdown>
```

---

## When to use

- *Field 와 어울리는 외형* (Button/Input 과 같은 라인) 의 trigger 가 필요한 경우.
- 임의의 popover content (메뉴 · 폼 보조 · 작은 패널) 를 *데이터 의미 없이* 띄우는 경우.
- *generic* 위치 — 더 구체적인 의미가 있다면 ([`Select`](./select.md) · [`MultiSelect`](./multi-select.md) · [`DatePicker`](./date-picker.md)) 그쪽을 쓴다.

## When not to use

- 폼 값 *단일 선택* 이라면 [`Select`](./select.md) — combobox 의미론 (`role="combobox"` · listbox · aria-activedescendant) 이 자동 적용된다.
- 폼 값 *다중 선택* 이라면 [`MultiSelect`](./multi-select.md).
- 날짜 선택이라면 [`DatePicker`](./date-picker.md).
- 일반 버튼 trigger (Button · IconButton) 가 필요한 경우 [`Popover`](./popover.md) 가 적합하다 — Dropdown trigger 는 *Field 외형* 이다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `ReactNode` | — | trigger 버튼 *안에 들어갈* 노드 (라벨 / 선택된 값). **Button 등 다른 button element 를 넘기지 않는다** — nested button. |
| `placeholder` | `boolean` | `false` | trigger 가 placeholder (값 없음) 상태인지 — muted 색 적용. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. Field · Button 과 같은 ladder. |
| `disabled` | `boolean` | `false` | 비활성. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | popover 선호 방향. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | popover 직교 축 정렬. |
| `open` | `boolean` | — | open 상태 (controlled). 미지정 시 내부 state. |
| `onOpenChange` | `(open: boolean) => void` | — | open 변경 콜백. |
| `ref` | `Ref<HTMLButtonElement>` | — | trigger 버튼 ref. |
| `children` | `ReactNode` | — | popover content (보통 `<Menu>`). |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic (uncontrolled)

```tsx
<Dropdown trigger="Actions">
  <Menu>
    <Menu.Item onClick={…}>Edit</Menu.Item>
  </Menu>
</Dropdown>
```

### Controlled open

```tsx
const [open, setOpen] = useState(false);

<Dropdown trigger="Filter" open={open} onOpenChange={setOpen}>
  <FilterPanel onApply={() => setOpen(false)} />
</Dropdown>
```

### Size + placeholder

```tsx
<Dropdown trigger="Select sort…" placeholder size="sm">
  <Menu>…</Menu>
</Dropdown>
```

### Custom popover content (without Menu)

```tsx
<Dropdown trigger="More info">
  <Box padding="md" width="sm">
    <Text>Custom panel</Text>
  </Box>
</Dropdown>
```

---

## Composition rules

- **`trigger` 는 *라벨 노드* 만** — Button · IconButton · 다른 `<button>` element 를 넘기지 않는다. Dropdown 이 자기 trigger button 을 직접 렌더한다 (nested button 방지).
- **`children` 은 popover content 그대로** — Menu 로 감싸는 건 *선택*. 일반 패널도 가능.
- **Raw HTML 직접 렌더 금지** — trigger 는 `Box as="button"`, caret 은 [`Icon`](../atoms/icon.md).
- **Controlled vs uncontrolled** — `open` 을 주면 controlled, 아니면 내부 state.

---

## Accessibility

- trigger 에 `aria-haspopup="menu"` 가 자동 부여된다 (popover content 가 menu 인 일반적 경우 기준).
- `aria-expanded` 가 open 상태로 자동 토글.
- ESC + outside click 으로 자동 닫힘 (`Popover` 의 `dismissOnOutside` 기본 동작).
- combobox 의미론이 필요하면 [`Select`](./select.md) 를 쓴다 (Dropdown 은 일반 menu 가정).

---

## Related

- [`Select`](./select.md) — 폼 단일 선택 (combobox 의미)
- [`MultiSelect`](./multi-select.md) — 다중 선택
- [`DatePicker`](./date-picker.md) — 날짜 선택
- [`Menu`](./menu.md) — Dropdown 의 흔한 children
- [`Popover`](./popover.md) — 일반 떠 있는 면 (custom trigger 필요 시)

## See also

- [Shape foundation](../../foundations/shape.md) — `size` ladder · Field height
- [Interaction foundation](../../foundations/interaction.md) — disabled · focus 정책
