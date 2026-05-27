---
title: Icon
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Icon

SVG 아이콘 atom. `viewBox="0 0 24 24"` 좌표계 안에 children 으로 path/circle/line 등 geometry 만 넣으면 된다. stroke·linecap·linejoin 은 시스템이 결정한다.

```tsx
import { Icon } from "@studio-baeks/studio-ui";

<Icon>
  <path d="M5 12l5 5L20 7" />
</Icon>
```

---

## When to use

- 어떤 SVG geometry든 시스템 정체성 (stroke width · linecap · color=currentColor) 으로 통일해서 렌더할 때.
- `Button`·`IconButton`·`NavItem` 등의 `leftIcon`·`rightIcon`·`icon` prop 자식.

## When not to use

- 면색 안에 들어간 아이콘 마커면 [`IconBox`](./icon-box.md).
- status 별 표준 geometry (error·warning·success·info) 면 [`StatusIcon`](./status-icon.md) 이 미리 그려준다.
- 클릭 가능한 아이콘 버튼이면 [`IconButton`](./icon-button.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 5단 ladder (12 / 14 / 16 / 20 / 24px) |
| `children` | `ReactNode` | — | SVG geometry (`<path>`·`<circle>`·`<line>` 등). `viewBox="0 0 24 24"` 좌표계 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native SVG attribute (단 `children · className · style · color` 제외) 를 forward.

색은 항상 `currentColor` — 부모의 color 를 따라간다.

---

## Examples

### Basic

```tsx
<Icon>
  <polyline points="20 6 9 17 4 12" />
</Icon>
```

### Size

```tsx
<Icon size="xs"><path d="..." /></Icon>
<Icon size="sm"><path d="..." /></Icon>
<Icon size="md"><path d="..." /></Icon>
<Icon size="lg"><path d="..." /></Icon>
<Icon size="xl"><path d="..." /></Icon>
```

### Inside Button

```tsx
<Button leftIcon={<Icon><path d="M5 12l5 5L20 7" /></Icon>}>Save</Button>
```

---

## Composition rules

- Raw HTML 1회 — root `<svg>` 만 직접 렌더. 내부는 children 그대로 SVG.
- stroke·linecap 등은 시스템이 결정 — 호출자가 override 하지 않는다.
- 색을 바꾸려면 부모의 text color 를 바꾼다 (currentColor 상속).

---

## Accessibility

- 기본 장식 (aria 없음). 의미를 부여하려면 `aria-label` 을 직접 넘기거나, Button 등 부모 컨텍스트에서 설명한다.

---

## Related

- [`IconBox`](./icon-box.md) — 면색 안 아이콘 마커
- [`IconButton`](./icon-button.md) — 인터랙티브 아이콘 버튼
- [`StatusIcon`](./status-icon.md) — status 별 표준 geometry
- [`Spinner`](./spinner.md) — 같은 ladder, indeterminate 회전

## See also

- [Shape foundation](../../foundations/shape.md) — `size` ladder
