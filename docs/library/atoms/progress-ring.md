---
title: ProgressRing
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# ProgressRing

원형 진행 링. `value / max` 비율만큼 호가 그려진다. Icon · Spinner 와 같은 5단 ladder.

```tsx
import { ProgressRing } from "@studio-baeks/studio-ui";

<ProgressRing value={66} max={100} />
```

---

## When to use

- 진행률을 *원형* 으로 표시 — 컴팩트한 카드 코너, 아이콘 사이즈와 같이 놓는 곳.
- 같은 ladder 라 Icon · Spinner 와 정렬이 자동.

## When not to use

- 가로로 긴 진행 막대가 더 자연스러우면 [`ProgressBar`](./progress-bar.md).
- 끝 시점 모름이면 [`Spinner`](./spinner.md). ProgressRing 은 *수치 기반*.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | 현재값 (필수) |
| `max` | `number` | `100` | 최대값 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Icon 과 같은 ladder |
| `color` | `AccentColors` | `"primary"` | 호 색 |
| `thickness` | `number` | `2` | stroke 두께 (px). `iconStrokeWidth` 와 같은 의미 |
| `aria-label` | `string` | — | 스크린 리더 라벨 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

stroke-dashoffset 만 inline style — 계산값이라 토큰 예외 (ProgressBar width% 와 같은 정당화).

---

## Examples

### Basic

```tsx
<ProgressRing value={66} aria-label="Loading" />
<ProgressRing value={7} max={10} />
```

### Size

```tsx
<ProgressRing value={50} size="xs" />
<ProgressRing value={50} size="md" />
<ProgressRing value={50} size="xl" />
```

### Color · thickness

```tsx
<ProgressRing value={75} color="sage" thickness={3} />
```

---

## Composition rules

- Raw HTML 1회 — root `<svg role="progressbar">` 만 직접 렌더. 두 `<circle>` (track + progress) 은 시스템 소유.

---

## Accessibility

- `role="progressbar"` + `aria-valuenow` · `aria-valuemin=0` · `aria-valuemax` 자동.
- `aria-label` 은 필요할 때 명시.

---

## Related

- [`ProgressBar`](./progress-bar.md) — 가로 짝
- [`Spinner`](./spinner.md) — indeterminate
- [`Icon`](./icon.md) — 같은 ladder

## See also

- [Color foundation](../../foundations/color.md)
- [Shape foundation](../../foundations/shape.md) — `size` ladder
