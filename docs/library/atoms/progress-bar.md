---
title: ProgressBar
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# ProgressBar

가로 진행 막대. `value / max` 비율로 채워진다. Atom intrinsic 6px height — `size` prop 없음 (의도적 단일 사이즈).

```tsx
import { ProgressBar } from "@studio-baeks/studio-ui";

<ProgressBar value={42} max={100} />
```

---

## When to use

- 끝나는 시점이 *수치로 알려진* 작업 — 업로드·다운로드 진행률, 폼 단계, 차감 게이지 등.
- 가로로 긴 컨텍스트 — 카드 내부, 리스트 행, 진행 단계 표시.

## When not to use

- indeterminate (끝 시점 모름) 면 [`Spinner`](./spinner.md).
- 원형이 더 어울리면 [`ProgressRing`](./progress-ring.md).
- 사용자가 값을 *드래그로 바꾸는* 컨트롤이면 `Slider` (form atom).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | 현재값 (필수) |
| `max` | `number` | `100` | 최대값 |
| `color` | `AccentColors` | `"primary"` | 막대 색. `solid` variant 로 적용 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward. `width` 로 가로 길이를 조절한다.

`value / max` 가 0~1 범위로 clamp 되고 width % 만 inline style 로 적용된다 (계산된 수이므로 토큰 예외).

---

## Examples

### Basic

```tsx
<ProgressBar value={42} />
<ProgressBar value={7} max={10} />
```

### Color

```tsx
<ProgressBar value={70} color="sage" />
<ProgressBar value={30} color="terracotta" />
```

### Layout width

```tsx
<ProgressBar value={50} width="lg" />
<ProgressBar value={50} width="full" />
```

---

## Composition rules

- Raw HTML 1회 — root `<div role="progressbar">` 만 직접 렌더. 내부 채움 막대는 시스템 소유.
- `value` 가 0~max 범위를 벗어나도 시각은 0~100% 로 clamp.

---

## Accessibility

- `role="progressbar"` + `aria-valuenow` · `aria-valuemin=0` · `aria-valuemax` 자동.
- 의미 라벨이 필요하면 부모 컨텍스트에서 텍스트로 동반.

---

## Related

- [`ProgressRing`](./progress-ring.md) — 원형 짝
- [`Spinner`](./spinner.md) — indeterminate
- [`Skeleton`](./skeleton.md) — 형태 placeholder

## See also

- [Color foundation](../../foundations/color.md)
