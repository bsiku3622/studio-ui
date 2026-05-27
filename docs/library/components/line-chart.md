---
title: LineChart
section: Component Library / Components
layer: component
category: chart
status: stable
---

# LineChart

카테고리 축 위에 다중 시리즈 꺾은선을 그리는 차트. zero-dep SVG 로 렌더하며 외부 차트 라이브러리에 의존하지 않는다. 색은 `tokens.color.accent` 에서, 크기는 `height.layout` ladder (`size` `xs`~`xl`) 에서 가져온다. 시간/순서축 위 값의 *추세* 를 보여주는 자리.

```tsx
import { LineChart } from "@studio-baeks/studio-ui";

<LineChart
  series={[{ label: "Sales", data: [12, 19, 7, 24, 30, 22] }]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
/>
```

---

## When to use

- **시간 · 순서축 위 값의 추세** — 매출 추이, 트래픽, 응답 시간 등 *연결된 변화* 를 보여줄 때.
- 여러 시리즈를 같은 축으로 비교하고 싶을 때 (2~4 개 권장).
- 데이터 포인트 자체가 의미 있으면 `showDots` 로 점을 노출.

## When not to use

- **점 사이가 연결 의미가 없는 카테고리 비교** 라면 [`BarChart`](./bar-chart.md). 막대가 *개별 값* 을 더 명확히 보여준다.
- **누적 면 강조 · 값의 부피감** 이 필요하면 [`AreaChart`](./area-chart.md).
- **비율** 이라면 [`DonutChart`](./donut-chart.md).
- **수학 / 물리 함수 그래프** (y = f(x), 자유 x 도메인) 라면 [`Plot`](./plot.md). LineChart 의 x 축은 카테고리 인덱스 기반이라 함수 곡선에 맞지 않다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `series` | `ReadonlyArray<ChartSeries>` | — | 시리즈 배열. 각 시리즈는 `{ label?, color?, data: ReadonlyArray<number> }` |
| `categories` | `ReadonlyArray<string>` | — | x 축 라벨. 시리즈의 `data` 인덱스와 1:1 매칭 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | `tokens.shapes.height.layout` ladder. 차트 박스 높이 |
| `showGrid` | `boolean` | `true` | 가로 grid 선 |
| `showAxis` | `boolean` | `true` | x · y 축 라벨 및 축선 |
| `showLegend` | `boolean` | `false` | 차트 하단 legend |
| `showDots` | `boolean` | `false` | 각 데이터 포인트에 점 마커 |
| `yTicks` | `number` | `4` | y 축 눈금 개수 (nice scale 이 근사) |
| `formatY` | `(n: number) => string` | `(n) => "${n}"` | y 축 라벨 포매터 (`$1.2k` 등 통화 포맷) |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 forward (`width · grow · selfAlign · colSpan` 등).

### `ChartSeries`

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | legend 라벨. 생략 시 `"Series N"` |
| `color` | `AccentColors` | — | accent 색 한 자리 (`terracotta · rust · mustard · sage · mauve · teal · sky · stone`). 생략 시 시리즈 인덱스 기반 자동 선택 |
| `data` | `ReadonlyArray<number>` | — | 카테고리당 값. `categories.length` 와 같아야 정렬 |

---

## Examples

### Single series

```tsx
<LineChart
  series={[{ label: "Sales", color: "terracotta", data: [12, 19, 7, 24, 30, 22] }]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
/>
```

### Multiple series + legend + dots

```tsx
<LineChart
  series={[
    { label: "2024", color: "terracotta", data: [12, 19, 7, 24, 30, 22] },
    { label: "2025", color: "sage",       data: [8,  14, 11, 28, 33, 25] },
  ]}
  categories={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
  showLegend
  showDots
/>
```

### Custom y formatting

```tsx
<LineChart
  series={[{ label: "Revenue", data: [1200, 1900, 700, 2400, 3000, 2200] }]}
  categories={months}
  formatY={(n) => `$${(n / 1000).toFixed(1)}k`}
  yTicks={5}
/>
```

### Size

```tsx
<LineChart series={series} categories={categories} size="sm" />
<LineChart series={series} categories={categories} size="xl" />
```

`size` 는 height ladder 자리. 가로폭은 부모 컨테이너가 결정 (`LayoutableProps` 의 `width` 로 override).

---

## Composition rules

- **Raw SVG 직접 작성 금지** — 차트 SVG 내부 구조는 시스템이 관리. 호출자는 데이터와 옵션만 넘긴다.
- **색은 accent 8 색만** — `color` prop 은 `AccentColors` 자리. raw hex 나 다른 토큰 직접 주입 금지.
- **공용 축 / 스케일** — grid · 축 · nice 눈금은 `chartShared` 의 `CartesianFrame` 한 곳에서 모든 카테고리 차트가 공유 (시각 일관성).

---

## Accessibility

- SVG 에 `role="img"` 부여. 차트 의미가 중요하면 wrapper 에 `aria-label` 또는 `<title>` 을 호출자가 보강.
- 색 단독으로 시리즈를 구분하지 말 것 — `showLegend` + 의미 있는 `label` 로 보조.

---

## Related

- [`AreaChart`](./area-chart.md) — 선 + 채워진 면
- [`BarChart`](./bar-chart.md) — 카테고리 막대
- [`Plot`](./plot.md) — Cartesian 좌표 (y = f(x))

## See also

- [Color foundation](../../foundations/color.md) — accent 8 색
- [Shape tokens](../../tokens/shape.md) — `height.layout` ladder
- [`Box` primitive](../primitives.md#box) — Layout prop forward
