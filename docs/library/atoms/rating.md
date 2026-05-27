---
title: Rating
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Rating

별점 입력. controlled / uncontrolled 모두 지원하고 `readOnly` 면 표시 전용으로 동작한다. 각 별이 `<button role="radio">` 이므로 Tab 이동 + Enter/Space 선택이 자연스럽다.

```tsx
import { Rating } from "@studio-baeks/studio-ui";

<Rating defaultValue={4} max={5} />
```

---

## When to use

- 별점 입력 또는 표시 — 리뷰 · 만족도 · 난이도.
- 0 ~ N 의 이산적인 점수 표현.

## When not to use

- 연속 수치 입력이라면 [`Slider`](./slider.md).
- 정확한 수치라면 [`Field`](./field.md) (`type="number"`).
- 진행률 표시라면 [`ProgressBar`](./progress-bar.md) · [`ProgressRing`](./progress-ring.md).
- 이산적 선택지(요금제 등) 라면 [`Radio`](./radio.md) + [`RadioGroup`](../molecules/radio-group.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | controlled 값 (0 ~ `max`) |
| `defaultValue` | `number` | `0` | uncontrolled 초기값 |
| `onValueChange` | `(value: number) => void` | — | 변경 콜백. 같은 별 재클릭 시 0 (해제) 으로 호출됨 |
| `max` | `number` | `5` | 별 개수 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. `dot` axis ladder 재사용 (별점 전용 토큰 없음) |
| `readOnly` | `boolean` | `false` | 표시 전용 (클릭 비활성, focus 가능) |
| `disabled` | `boolean` | `false` | 비활성 (클릭 · focus 모두 차단) |
| `name` | `string` | — | 폼 필드명 |
| `aria-label` | `string` | `"Rating"` | 그룹 accessible name |
| `ref` | `Ref<HTMLDivElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
<Rating defaultValue={3} />
```

### Controlled

```tsx
const [score, setScore] = useState(0);

<Rating value={score} onValueChange={setScore} />
```

### Size

```tsx
<Rating size="sm" defaultValue={4} />
<Rating size="md" defaultValue={4} />
<Rating size="lg" defaultValue={4} />
```

### Read-only (표시)

```tsx
<Rating value={4.5} readOnly aria-label="평균 4.5점" />
```

### Custom max

```tsx
<Rating max={10} defaultValue={7} />
```

### 재클릭 해제

같은 별을 다시 클릭하면 값이 0 으로 리셋된다. 해제가 필요 없는 시나리오라면 `onValueChange` 에서 0 을 막을 수 있다.

---

## Composition rules

- **Raw HTML — root `<div>`** — Rating 은 자기 root `<div role="radiogroup">` 과 각 별 `<button role="radio">` 를 직접 렌더한다 (atom intrinsic 한도 내).
- **별 크기 = dot ladder** — 별점 전용 토큰을 만들지 않고 `dot` axis ladder 를 재사용한다. atom 인터랙션 ladder 와 직교 — Rating 의 별은 정사각 marker 자리.
- **5축 prop 부분 제공** — `color` 는 없다. 별은 항상 status warning (mustard 계) 으로 고정된다.

---

## Accessibility

- 그룹은 `role="radiogroup"`, 각 별은 `role="radio"` + `aria-checked`.
- Tab 으로 그룹에 진입, 그 다음 화살표 키 또는 Tab 으로 별 사이 이동, Enter/Space 로 선택.
- `aria-label` 로 그룹 의미를 알린다 (default `"Rating"` — 컨텍스트에 맞게 override).

---

## Related

- [`Slider`](./slider.md) — 연속 수치 입력
- [`ProgressBar`](./progress-bar.md) · [`ProgressRing`](./progress-ring.md) — 진행률 표시
- [`Dot`](./dot.md) — 별 크기와 같은 ladder 사용

## See also

- [Shape foundation](../../foundations/shape.md) — `dot` axis ladder
- [Accessibility foundation](../../foundations/accessibility.md) — `radiogroup` 패턴
