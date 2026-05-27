---
title: Popover
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# Popover

떠 있는 면의 *base*. 임의의 컨텐츠를 trigger 옆에 띄운다. portal-to-scroll-parent + 좌표 측정 + auto-flip 의 메커니즘이 한 곳에 모여 있고, 다른 overlay molecule ([`Menu`](./menu.md) · [`Dropdown`](./dropdown.md) · [`Select`](./select.md) · [`MultiSelect`](./multi-select.md) · [`DatePicker`](./date-picker.md)) 가 모두 이 위에 합성된다.

```tsx
import { Popover, Button } from "@studio-baeks/studio-ui";

const [open, setOpen] = useState(false);

<Popover.Root open={open} onOpenChange={setOpen} side="bottom" align="start">
  <Popover.Trigger>
    <Button>Open</Button>
  </Popover.Trigger>
  <Popover.Content>
    <Box padding="md">Floating content</Box>
  </Popover.Content>
</Popover.Root>
```

---

## When to use

- 임의의 컨텐츠를 *trigger 옆에* 띄우는 경우 — 폼 보조 패널, info card, 작은 미니 도구.
- 동작이 *click toggle* 인 경우 (hover-only 는 [`Tooltip`](./tooltip.md)).
- 한 페이지 안에서 여러 trigger 가 *같은 패턴* 으로 자기 옆에 면을 띄우는 경우.

## When not to use

- 짧은 텍스트 hint 라면 [`Tooltip`](./tooltip.md) (hover 기반, text-only).
- 액션 목록이라면 [`Menu`](./menu.md) (Popover 안에 합성) 또는 [`Dropdown`](./dropdown.md) (Field-trigger).
- 폼 값 선택이라면 [`Select`](./select.md) · [`MultiSelect`](./multi-select.md).
- 페이지 전체를 덮는 dialog 라면 [`Modal`](../components/modal.md) · [`Drawer`](../components/drawer.md).

---

## Props

### `Popover.Root`

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | open 상태 (controlled). |
| `onOpenChange` | `(open: boolean) => void` | — | open 변경 콜백. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | 선호 방향. viewport 가 부족하면 auto-flip. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | 직교 축 정렬. `center` 는 flip 대상 아님. |
| `dismissOnOutside` | `boolean` | `true` | ESC + outside click 으로 자동 닫힘. |
| `children` | `ReactNode` | — | `Popover.Trigger` + `Popover.Content`. |

### `Popover.Trigger`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | *단일 focusable element* 권장 ([`Button`](../atoms/button.md) · [`IconButton`](../atoms/icon-button.md) 등). `cloneElement` 로 `aria-expanded` + `onClick` 을 얹는다. |

### `Popover.Content`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 떠 있는 면의 본문. |
| `role` | `AriaRole` | `"dialog"` | listbox/menu 등 wrapping role 이 필요한 소비자가 override. |
| `id` | `string` | — | combobox 의 `aria-controls` 등 a11y wiring 용. |

resolved side/align 은 `data-side` · `data-align` attribute 로 노출된다 (CSS 화살표 방향 등에 활용).

---

## Examples

### Controlled

```tsx
const [open, setOpen] = useState(false);

<Popover.Root open={open} onOpenChange={setOpen}>
  <Popover.Trigger><Button>Filter</Button></Popover.Trigger>
  <Popover.Content>
    <FilterPanel onApply={() => setOpen(false)} />
  </Popover.Content>
</Popover.Root>
```

### Side + align

```tsx
<Popover.Root open={open} onOpenChange={setOpen} side="right" align="center">
  …
</Popover.Root>
```

### Persistent (no auto-dismiss)

```tsx
<Popover.Root open={open} onOpenChange={setOpen} dismissOnOutside={false}>
  …
</Popover.Root>
```

폼 입력 중 outside click 으로 닫히면 안 되는 경우.

---

## Composition rules

- **단일 focusable trigger** — `Popover.Trigger` 는 자식 element 위에 직접 `cloneElement` 로 props 를 얹는다. wrapping `<span>` 이 가운데 끼면 실제 focus 받는 버튼이 `aria-expanded` 를 못 읽는다.
- **Trigger 안에 또 button 금지** — 자식이 이미 `<button>` 이므로 nested button 패턴이 되면 안 된다.
- **Content 는 portal** — `Popover.Content` 는 *trigger 의 closest scroll parent* 로 portal 된다. Card 같은 `overflow:hidden` 부모를 escape 하면서, scroll 시 native compositor 가 같이 움직인다.
- **Controlled 만** — `open` + `onOpenChange` 필수. uncontrolled 모드는 없다 (대개 다른 상태와 묶이는 자원이라 소비자 소유가 맞다).

---

## Accessibility

- Trigger 의 `aria-expanded` 가 open 상태로 자동 토글된다.
- `dismissOnOutside` 가 true 면 ESC 키 + outside click 으로 자동 닫힘.
- `Popover.Content` 의 `role` 기본은 `"dialog"`. listbox/menu 가 필요한 소비자는 직접 override.
- focus trap 은 기본 적용하지 않는다 — 필요 시 [`Modal`](../components/modal.md) 을 쓴다.

---

## Related

- [`Tooltip`](./tooltip.md) — hover-only 짧은 hint
- [`Menu`](./menu.md) — 액션 리스트 (Popover 안에 합성)
- [`Dropdown`](./dropdown.md) — Field-trigger + Popover
- [`Select`](./select.md) / [`MultiSelect`](./multi-select.md) / [`DatePicker`](./date-picker.md) — 폼 값 선택

## See also

- [Interaction foundation](../../foundations/interaction.md) — focus · ESC · outside-click 정책
- [Layout foundation](../../foundations/layout.md) — z-index tier
- [Tokens / zIndex](../../tokens/shape.md) — `overlay` tier
