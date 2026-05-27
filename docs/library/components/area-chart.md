---
title: AreaChart
section: Component Library / Components
layer: component
category: chart
status: stable
---

# AreaChart

[`LineChart`](./line-chart.md) + 면을 채운 변형. 시리즈가 여러 개여도 *누적이 아니라 겹쳐 그린다* (soft fill, opacity 0.5). 값의 *부피감* 을 강조하고 싶을 때 자리. zero-dep SVG, 색은 `tokens.color.accent`, 크기는 `height.layout` ladder.

```tsx
import { AreaChart } from "@studio-baeks/studio-ui";

<AreaChart
  series={[{ label: "Visits", data: [120, 180, 90, 220, 260, 200] }]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
/>
```

---

## When to use

- **값의 부피 / 면적 감각** 이 추세보다 중요할 때 — 누적 시간, 트래픽 볼륨.
- 시리즈가 1~2 개로 면 겹침이 가독성을 해치지 않을 때.
- LineChart 와 같은 데이터 모양이지만 시각 weight 를 키우고 싶을 때.

## When not to use

- **시리즈 3 개 이상** 의 비교 — 면이 겹쳐 가독성이 떨어진다. [`LineChart`](./line-chart.md) 가 맞다.
- **점 마커 강조** 가 필요하면 [`LineChart`](./line-chart.md) 의 `showDots`. AreaChart 는 점을 그리지 않는다.
- **개별 카테고리 값 비교** 라면 [`BarChart`](./bar-chart.md).
- **누적 stacked area** 가 필요한 경우 — 현재 시스템은 *겹쳐 그리는* 모델만 지원. 누적이 필요하면 데이터를 호출자가 미리 누적해 LineChart 로 그리거나 향후 확장 자리.

---

## Props

`LineChart` 와 동일한 base. `showDots` 만 제외된다.

| Prop | Type | Default | Description |
|---|---|---|---|
| `series` | `ReadonlyArray<ChartSeries>` | — | 시리즈 배열. `{ label?, color?, data }` |
| `categories` | `ReadonlyArray<string>` | — | x 축 라벨 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | `height.layout` ladder |
| `showGrid` | `boolean` | `true` | 가로 grid 선 |
| `showAxis` | `boolean` | `true` | x · y 축 라벨 및 축선 |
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
<AreaChart
  series={[{ label: "Visits", color: "sage", data: [120, 180, 90, 220, 260, 200] }]}
  categories={months}
/>
```

### Two series overlap

```tsx
<AreaChart
  series={[
    { label: "Mobile",  color: "terracotta", data: [40, 60, 80, 120, 150, 130] },
    { label: "Desktop", color: "sky",        data: [80, 90, 70,  90, 110, 100] },
  ]}
  categories={months}
  showLegend
/>
```

면이 겹쳐 그려져 (opacity 0.5) 두 영역을 동시에 본다.

### Compact size

```tsx
<AreaChart series={series} categories={categories} size="sm" showAxis={false} showGrid={false} />
```

대시보드 카드 안 작은 sparkline 자리. 축 / grid 를 끄면 면만 남는다.

---

## Composition rules

- **시각 weight 의 자리** — Area 는 *면적 = 강조* 다. 여러 시리즈를 겹쳐 그릴 때 가독성을 호출자가 책임.
- **Raw SVG 금지** — 차트 내부는 시스템 소유.
- **색은 accent 8 색만** — `color` prop 자리.

---

## Accessibility

- SVG 에 `role="img"`. 의미 있는 차트면 wrapper 에 `aria-label` 보강.
- 시리즈 구분은 색 외에 legend label 로도 가능하게.

---

## Related

- [`LineChart`](./line-chart.md) — 선만
- [`BarChart`](./bar-chart.md) — 카테고리 막대
- [`DonutChart`](./donut-chart.md) — 비율

## See also

- [Color foundation](../../foundations/color.md) — accent 8 색
- [Shape tokens](../../tokens/shape.md) — `height.layout` ladder
