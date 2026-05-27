---
title: Badge
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Badge

작은 메타데이터 표식이다. 카운트·플래그·상태 라벨 같은 *짧은 indicator* 를 텍스트 옆에 붙인다.

```tsx
import { Badge } from "@studio-baeks/studio-ui";

<Badge>NEW</Badge>
<Badge color="terracotta" variant="tonal">3</Badge>
<Badge dot status="success">Live</Badge>
```

---

## When to use

- 행·헤더·라벨 옆에 *작은 부가 정보* 를 붙일 때 — 카운트, 신규 플래그, 상태.
- 단독으로 서지 않고 다른 텍스트와 함께 등장하는 indicator.

## When not to use

- 카테고리 라벨이면 [`Tag`](./tag.md). Tag 는 standalone, 더 크고 pill 형이다.
- 토글 가능한 라벨이면 [`Chip`](./chip.md).
- 단순 presence 점이면 [`Dot`](./dot.md). Badge `dot` prop 은 텍스트 *옆에 점을 붙이는* 합성이고, 점 자체만 필요하면 Dot 를 직접 쓴다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors` | `"stone"` | 면색 |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"plain"` | 강도 ladder. 기본 `plain` 은 잔잔한 라벨 톤 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | — | status 적용 시 `color` 보다 우선 |
| `dot` | `boolean` | `false` | 좌측에 작은 점 표시 (presence indicator 합성) |
| `children` | `ReactNode` | — | 라벨 텍스트 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Badge>NEW</Badge>
<Badge variant="tonal" color="terracotta">3</Badge>
<Badge variant="outline">draft</Badge>
```

### Status

```tsx
<Badge status="success" dot>Live</Badge>
<Badge status="warning">Pending</Badge>
<Badge status="error">Down</Badge>
```

### Dot

```tsx
<Badge dot color="sage">Online</Badge>
```

`dot` 은 텍스트 왼쪽에 8px 점을 추가한다. 점 색은 면색을 따른다.

---

## Composition rules

- Raw HTML 1회 — root `<span>` 만 직접 렌더.
- 내부 dot 은 시스템이 그린다 (`dot` prop). Dot atom 을 children 으로 합성하지 말 것 — 중복.

---

## Related

- [`Tag`](./tag.md) — standalone 카테고리 라벨
- [`Chip`](./chip.md) — 토글 가능한 pill
- [`Dot`](./dot.md) — 점만 필요한 경우

## See also

- [Color foundation](../../foundations/color.md) — variant · status
