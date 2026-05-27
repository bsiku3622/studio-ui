---
title: Dot
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Dot

작은 원형 표식. presence·activity·읽지 않음 같은 *상태 점* 단위.

```tsx
import { Dot } from "@studio-baeks/studio-ui";

<Dot color="sage" />
<Dot color="terracotta" size="sm" />
```

---

## When to use

- 단순 status 점 — online indicator, 읽지 않은 알림 표식, 색 칩.
- 다른 텍스트나 아이콘 *옆에* 작은 점만 필요할 때.

## When not to use

- 인터랙티브 색 swatch (color picker · theme 선택) 면 [`DotButton`](./dot-button.md). DotButton 은 `<button>`, Dot 은 `<span>` 장식.
- 텍스트가 동반된 indicator 면 [`Badge`](./badge.md) (특히 `Badge dot` prop 으로 합성).
- 면색을 가진 아이콘 마커면 [`IconBox`](./icon-box.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors` | `"primary"` | 점 색. `solid` variant 로 적용 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | dot axis 5단 ladder (interaction 과 별개) |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Dot />
<Dot color="sage" />
<Dot color="terracotta" />
```

### Size

```tsx
<Dot size="xs" />
<Dot size="sm" />
<Dot size="md" />
<Dot size="lg" />
<Dot size="xl" />
```

---

## Composition rules

- Raw HTML 1회 — root `<span>` 만 직접 렌더.
- 항상 `aria-hidden="true"` — 의미는 부모 컨텍스트가 책임진다.

---

## Related

- [`DotButton`](./dot-button.md) — 인터랙티브 짝
- [`Badge`](./badge.md) — 텍스트 동반 indicator (`dot` prop 으로 점 합성)
- [`StatusIcon`](./status-icon.md) — status geometry

## See also

- [Color foundation](../../foundations/color.md)
- [Shape foundation](../../foundations/shape.md) — `dot` axis
