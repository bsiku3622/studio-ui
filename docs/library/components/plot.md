---
title: Plot
section: Component Library / Components
layer: component
category: chart
status: stable
---

# Plot

Cartesian 좌표 그래프 component. `y = f(x)` 함수 곡선, `{x, y}` 데이터 시리즈, 단일 점을 같은 좌표계에 함께 그린다. 수학 · 물리 그래프의 자리 — 원점을 지나는 축, 양방향 grid, nice 눈금이 시스템 기본. zero-dep SVG, 색은 `tokens.color.accent`, 크기는 `height.layout` ladder.

```tsx
import { Plot } from "@studio-baeks/studio-ui";

<Plot
  xDomain={[-Math.PI, Math.PI]}
  functions={[{ fn: Math.sin, label: "sin(x)" }]}
/>
```

---

## When to use

- **수학 / 물리 함수 그래프** — `y = sin(x)`, 운동 궤적, 함수의 시각화.
- *자유로운 x 도메인* (음수, 비정수, 실수 구간) 이 필요할 때 — LineChart 는 카테고리 인덱스 기반이라 맞지 않다.
- 함수 + 측정 데이터 + 표시 점을 같은 좌표계 위에 함께 그리고 싶을 때.
- 원점 (0, 0) 과 음수 영역이 시각에 포함돼야 할 때.

## When not to use

- **시간 · 카테고리 축의 비즈니스 데이터** 라면 [`LineChart`](./line-chart.md). x 축이 라벨 (`Jan · Feb …`) 인 경우.
- **개별 카테고리 값 비교** 라면 [`BarChart`](./bar-chart.md).
- **비율** 이라면 [`DonutChart`](./donut-chart.md).
- **수치 + 라벨 한 자리** 면 [`StatCard`](../molecules/stat-card.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `xDomain` | `[number, number]` | — | x 축 표시 구간 (필수) |
| `yDomain` | `[number, number]` | — | y 축 표시 구간. 생략 시 functions · series · points 의 값들로 자동 계산 |
| `functions` | `ReadonlyArray<PlotFunction>` | `[]` | 함수 곡선. `{ fn: (x) => y, color?, label?, samples? }` |
| `series` | `ReadonlyArray<PlotSeries>` | `[]` | 좌표 점의 시퀀스. `{ data: [{x, y}], color?, label? }`. 점선으로 렌더 |
| `points` | `ReadonlyArray<PlotPoint>` | `[]` | 단일 점. `{ x, y, color?, label? }` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | `height.layout` ladder |
| `showGrid` | `boolean` | `true` | 양방향 grid 선 |
| `showAxis` | `boolean` | `true` | 원점 축선 + 눈금 라벨 |
| `xTicks` | `number` | `6` | x 축 눈금 개수 |
| `yTicks` | `number` | `5` | y 축 눈금 개수 |
| `showLegend` | `boolean` | `false` | 차트 하단 legend (functions + series) |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 forward.

### `PlotFunction`

| Prop | Type | Default | Description |
|---|---|---|---|
| `fn` | `(x: number) => number` | — | 함수. `Infinity` / `NaN` 반환 시 그 지점에서 곡선이 끊어진다 |
| `color` | `AccentColors` | — | accent 색. 생략 시 인덱스 기반 자동 |
| `label` | `string` | — | legend 라벨. 생략 시 `"f{n}(x)"` |
| `samples` | `number` | `160` | 샘플 수. 곡선이 복잡할수록 늘림 |

### `PlotSeries`

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `ReadonlyArray<{x, y}>` | — | 좌표 점 배열. 점선으로 잇는다 (측정값 표시용) |
| `color` | `AccentColors` | — | accent 색 |
| `label` | `string` | — | legend 라벨 |

### `PlotPoint`

| Prop | Type | Default | Description |
|---|---|---|---|
| `x`, `y` | `number` | — | 좌표 |
| `color` | `AccentColors` | — | 점 색 |
| `label` | `string` | — | (legend 표시 없음 — 향후 자리) |

---

## Examples

### Function curve

```tsx
<Plot
  xDomain={[-Math.PI * 2, Math.PI * 2]}
  functions={[
    { fn: Math.sin, color: "terracotta", label: "sin(x)" },
    { fn: Math.cos, color: "sky",        label: "cos(x)" },
  ]}
  showLegend
/>
```

### Polynomial + sample points

```tsx
<Plot
  xDomain={[-5, 5]}
  yDomain={[-2, 30]}
  functions={[{ fn: (x) => x * x, label: "x²" }]}
  points={[
    { x: -3, y: 9, color: "sage"  },
    { x:  2, y: 4, color: "sage"  },
    { x:  4, y: 16, color: "rust" },
  ]}
/>
```

### Measured data + fitted curve

```tsx
<Plot
  xDomain={[0, 10]}
  functions={[{ fn: (x) => 2 * x + 1, label: "fit" }]}
  series={[{
    label: "measured",
    color: "mustard",
    data: [{ x: 0, y: 1.2 }, { x: 2, y: 5.1 }, { x: 5, y: 11.3 }, { x: 8, y: 17.1 }],
  }]}
  showLegend
/>
```

### Origin behavior

```tsx
<Plot xDomain={[-2, 2]} yDomain={[-2, 2]} functions={[{ fn: (x) => x ** 3 }]} />
```

원점 (0, 0) 이 도메인 안에 들어가면 축이 그 자리를 지나간다. 도메인이 모두 양수 / 음수면 축은 가장자리에 붙는다.

---

## Composition rules

- **Raw SVG 금지** — 곡선 / 점 / 축은 시스템이 좌표계 안에서 계산해 그린다.
- **색은 accent 8 색만** — `color` prop 자리.
- **함수의 불연속 처리** — `fn(x)` 가 `Infinity` / `NaN` 을 반환하는 구간에서 곡선이 자동으로 끊어진다 (점프나 발산이 있어도 그래프가 깨지지 않음).

---

## Accessibility

- SVG `role="img"`. 의미 있는 그래프면 wrapper 에 `aria-label` 보강.
- 색만으로 함수 / 시리즈를 구분하지 말 것 — legend label 필수.

---

## Related

- [`LineChart`](./line-chart.md) — 시간 / 카테고리 축
- [`AreaChart`](./area-chart.md) — 면 강조
- [`BarChart`](./bar-chart.md) — 카테고리 비교
- [`DonutChart`](./donut-chart.md) — 비율

## See also

- [Color foundation](../../foundations/color.md) — accent 8 색
- [Shape tokens](../../tokens/shape.md) — `height.layout` ladder
