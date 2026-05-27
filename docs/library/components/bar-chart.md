---
title: BarChart
section: Component Library / Components
layer: component
category: chart
status: stable
---

# BarChart

카테고리별 막대 차트. 시리즈가 여러 개면 카테고리 안에서 *나란히 (grouped)* 그린다. zero-dep SVG, 색은 `tokens.color.accent`, 크기는 `height.layout` ladder. 카테고리 단위의 *값 비교* 를 보여주는 자리.

```tsx
import { BarChart } from "@studio-baeks/studio-ui";

<BarChart
  series={[{ label: "Sales", data: [12, 19, 7, 24, 30, 22] }]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
/>
```

---

## When to use

- **카테고리 단위의 값 비교** — 월별 매출, 부서별 인원, 등급별 분포.
- 시리즈 2~3 개를 카테고리 안에서 나란히 비교하고 싶을 때 (그룹 막대).
- 데이터 포인트가 *이산적* 이라 선으로 잇는 의미가 약할 때.

## When not to use

- **시간축 위 연속 추세** 라면 [`LineChart`](./line-chart.md) 또는 [`AreaChart`](./area-chart.md). 막대는 점 사이 연속성을 깨는 시각이다.
- **비율** 이라면 [`DonutChart`](./donut-chart.md). 비율은 막대보다 도넛 / 파이가 직관적.
- **누적 stacked bar** 가 필요한 경우 — 현재 시스템은 *grouped (나란히)* 만 지원. 누적이 필요하면 향후 확장 자리.
- **순위만 보여주고 싶다면** 막대도 가능하지만, 길이 비교가 핵심이면 정렬된 BarChart 가 맞고, 라벨이 길면 horizontal bar 가 더 읽기 좋다 — 현재 시스템은 vertical 만 지원.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `series` | `ReadonlyArray<ChartSeries>` | — | 시리즈 배열. 여러 개면 카테고리 안 grouped |
| `categories` | `ReadonlyArray<string>` | — | x 축 라벨 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | `height.layout` ladder |
| `showGrid` | `boolean` | `true` | 가로 grid 선 |
| `showAxis` | `boolean` | `true` | 축 라벨 / 축선 |
| `showLegend` | `boolean` | `false` | 차트 하단 legend |
| `yTicks` | `number` | `4` | y 축 눈금 개수 |
| `formatY` | `(n: number) => string` | `(n) => "${n}"` | y 축 라벨 포매터 |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 forward.

`ChartSeries` 형은 [`LineChart`](./line-chart.md#chartseries) 와 동일.

---

## Examples

### Single series

```tsx
<BarChart
  series={[{ label: "Sales", color: "terracotta", data: [12, 19, 7, 24, 30, 22] }]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
/>
```

### Grouped (multi series)

```tsx
<BarChart
  series={[
    { label: "2024", color: "terracotta", data: [12, 19, 7, 24, 30, 22] },
    { label: "2025", color: "sage",       data: [14, 17, 11, 28, 26, 30] },
  ]}
  categories={months}
  showLegend
/>
```

카테고리 안에서 막대가 나란히 그려진다.

### Format axis values

```tsx
<BarChart
  series={[{ label: "Revenue", data: [1200, 1900, 700, 2400, 3000, 2200] }]}
  categories={months}
  formatY={(n) => `$${(n / 1000).toFixed(1)}k`}
/>
```

---

## Composition rules

- **Raw SVG 금지** — 막대 / 축 / grid 모두 시스템 SVG.
- **색은 accent 8 색만** — `color` prop 자리.
- **양수 / 음수 자동** — y 축의 0 기준선이 자동 계산되어 음수 막대는 0 아래로 그려진다.

---

## Accessibility

- SVG `role="img"`. wrapper 에 `aria-label` 부여로 차트 의미 보강.
- 색만으로 시리즈를 구분하지 말 것 — legend label 필수.

---

## Related

- [`LineChart`](./line-chart.md) — 연속 추세
- [`AreaChart`](./area-chart.md) — 면 강조
- [`DonutChart`](./donut-chart.md) — 비율

## See also

- [Color foundation](../../foundations/color.md) — accent 8 색
- [Shape tokens](../../tokens/shape.md) — `height.layout` ladder
