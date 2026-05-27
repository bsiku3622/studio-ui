---
title: StatusIcon
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# StatusIcon

status (error · warning · success · info) 별 표준 아이콘 geometry 의 단일 단위. 내부에서 `Icon` 을 렌더하고 status 에 맞는 SVG geometry 를 children 으로 주입한다.

```tsx
import { StatusIcon } from "@studio-baeks/studio-ui";

<StatusIcon status="success" />
<StatusIcon status="error" size="lg" />
```

---

## When to use

- AlertBanner · Toast · EmptyState · HelperText 같은 status 표현에서 아이콘이 필요할 때.
- 4 가지 status 의 시각 어휘를 통일하고 싶을 때 — geometry 가 시스템 결정.

## When not to use

- 임의 SVG 가 필요하면 [`Icon`](./icon.md) 을 직접 사용.
- 면색 안 아이콘 마커면 [`IconBox`](./icon-box.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"error" \| "warning" \| "success" \| "info"` | — | 어떤 status geometry 인가 (필수) |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Icon 과 같은 ladder |
| `className` | `string` | — | 추가 클래스 |

색은 자체 prop 이 아니다 — 부모 컨텍스트의 `currentColor` 를 따라간다 (`AlertBanner` · `Toast` 등이 status 별 색을 이미 깔아둠).

---

## Examples

### Basic

```tsx
<StatusIcon status="success" />
<StatusIcon status="warning" />
<StatusIcon status="error" />
<StatusIcon status="info" />
```

### Size

```tsx
<StatusIcon status="success" size="sm" />
<StatusIcon status="success" size="lg" />
```

### Inside AlertBanner

```tsx
<AlertBanner status="error" icon={<StatusIcon status="error" />}>
  Save failed
</AlertBanner>
```

---

## Composition rules

- 내부는 `Icon` 합성 — raw HTML 직접 렌더 없음 (Icon atom 이 root 책임).
- geometry 는 시스템 고정 — 호출자가 children 으로 override 불가.

---

## Related

- [`Icon`](./icon.md) — 임의 SVG geometry
- [`IconBox`](./icon-box.md) — 면색 마커
- molecule [`AlertBanner`](../molecules.md) · [`Toast`](../molecules.md) — 주요 합성 컨텍스트

## See also

- [Color foundation](../../foundations/color.md) — status 색 어휘
