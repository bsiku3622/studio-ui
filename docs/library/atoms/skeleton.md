---
title: Skeleton
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Skeleton

로딩 placeholder. 실제 콘텐츠가 들어올 *형태* 를 미리 비워두는 회색 블록이다. `surface.subtle` 배경 + opacity pulse 애니메이션.

```tsx
import { Skeleton } from "@studio-baeks/studio-ui";

<Skeleton width="lg" height="md" />
<Skeleton width="full" height="sm" radius="full" />
```

---

## When to use

- 비동기 콘텐츠 로드 중에 *최종 형태* 를 미리 차지해 layout shift 를 막을 때.
- 카드·리스트 행·이미지 자리 같은 *구조가 있는* 영역.

## When not to use

- 형태가 단순한 spinner 로 충분하면 [`Spinner`](./spinner.md). Skeleton 은 *모양 placeholder*, Spinner 는 *작업 표시*.
- 진행률을 알 수 있으면 [`ProgressBar`](./progress-bar.md) · [`ProgressRing`](./progress-ring.md).

---

## Props

`Box` 의 모든 prop 을 받는다 (단 `color` · `variant` · `status` · `children` 제외).

| Prop | Type | Default | Description |
|---|---|---|---|
| `radius` | `RadiusLayoutSize` | `"md"` | 모서리 둥글기. `"full"` 이면 원형 (avatar placeholder 등) |
| `width` · `height` · `minWidth` · `maxWidth` · `minHeight` | `ResponsiveValue<...>` | — | 크기는 Box ladder/intent 그대로 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Skeleton width="lg" height="md" />
```

### Avatar placeholder

```tsx
<Skeleton width="md" height="md" radius="full" />
```

### Card placeholder

```tsx
<Stack gap="sm">
  <Skeleton width="full" height="lg" />
  <Skeleton width="lg" height="xs" />
  <Skeleton width="md" height="xs" />
</Stack>
```

### List rows

```tsx
<Stack gap="md">
  {Array.from({ length: 5 }).map((_, i) => (
    <Skeleton key={i} width="full" height="sm" />
  ))}
</Stack>
```

---

## Composition rules

- 내부는 `Box` 합성 — raw HTML 직접 렌더 없음 (Box 가 root).
- `color · variant · status` 는 시스템 고정 (`surface.subtle`).
- pulse 애니메이션은 시스템 소유 — override 금지.

---

## Accessibility

- 항상 `aria-hidden="true"` — placeholder 는 의미 없음.
- 로딩 상태의 의미는 부모 컨텍스트에서 `aria-busy` 등으로 표현.

---

## Related

- [`Spinner`](./spinner.md) — 작업 진행 표시
- [`ProgressBar`](./progress-bar.md) — determinate 진행

## See also

- [Color foundation](../../foundations/color.md) — `surface.subtle`
- [Motion foundation](../../foundations/motion.md) — pulse
