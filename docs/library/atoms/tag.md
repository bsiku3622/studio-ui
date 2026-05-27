---
title: Tag
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Tag

분류 라벨이다. Standalone pill 형태로, 카테고리·태그·필터 결과 같은 *주제 표시* 를 담는다.

```tsx
import { Tag } from "@studio-baeks/studio-ui";

<Tag>Design</Tag>
<Tag color="sage" variant="tonal">Frontend</Tag>
```

---

## When to use

- 카테고리·키워드·메타 분류 라벨.
- 검색 필터 결과·블로그 태그·프로젝트 분류처럼 standalone 으로 나열되는 라벨.

## When not to use

- 다른 텍스트 옆 작은 indicator 면 [`Badge`](./badge.md). Tag 는 더 크고 pill 형, Badge 는 작고 텍스트 동반.
- 클릭으로 선택/해제되면 [`Chip`](./chip.md). Tag 는 non-interactive.
- 키 입력 표기면 [`Kbd`](./kbd.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors` | `"stone"` | 면색 |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"plain"` | 강도 ladder |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | — | status 적용 시 `color` 보다 우선 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"sm"` | ShapeSizes ladder |
| `children` | `ReactNode` | — | 라벨 텍스트 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Tag>Design</Tag>
<Tag variant="tonal" color="terracotta">Featured</Tag>
<Tag variant="outline">Draft</Tag>
```

### Size

```tsx
<Tag size="xs">XS</Tag>
<Tag size="sm">SM</Tag>
<Tag size="md">MD</Tag>
```

### Status

```tsx
<Tag status="success">Approved</Tag>
<Tag status="error">Rejected</Tag>
```

---

## Composition rules

- Raw HTML 1회 — root `<span>` 만 직접 렌더.
- 인터랙션이 필요하면 Tag 대신 `Chip` 을 쓴다 — Tag 는 `<button>` 이 아니다.

---

## Related

- [`Badge`](./badge.md) — 작은 동반 indicator
- [`Chip`](./chip.md) — 토글 가능한 pill
- [`Kbd`](./kbd.md) — 키 표기

## See also

- [Color foundation](../../foundations/color.md) — variant · status
- [Shape foundation](../../foundations/shape.md) — `size` ladder
