---
title: DonutChart
section: Component Library / Components
layer: component
category: chart
status: stable
---

# DonutChart

전체 대비 부분의 *비율* 을 도넛으로 보여주는 차트. segments 배열에 `{label, value, color?}` 를 주면 시스템이 합계를 자동 계산해 비율로 환산한다. 가운데 슬롯에 합계나 라벨을 넣을 수 있다. zero-dep SVG, 색은 `tokens.color.accent`.

```tsx
import { DonutChart } from "@studio-baeks/studio-ui";

<DonutChart
  segments={[
    { label: "Pro",  value: 60, color: "terracotta" },
    { label: "Free", value: 30, color: "sage" },
    { label: "Trial", value: 10, color: "mustard" },
  ]}
  center="100%"
  showLegend
/>
```

---

## When to use

- **전체 대비 부분 비율** — plan 별 사용자 분포, 카테고리 점유율, 응답 분류.
- 분류 수가 적을 때 (2~6 개 권장). 너무 많으면 segment 가 가늘어져 가독성이 떨어진다.
- 가운데에 합계 / 핵심 수치를 강조하고 싶을 때 (`center` 슬롯).

## When not to use

- **카테고리 단위 값 비교** 라면 [`BarChart`](./bar-chart.md). 비율이 아닌 *절대값* 비교는 막대가 맞다.
- **시간축 추세** 라면 [`LineChart`](./line-chart.md) / [`AreaChart`](./area-chart.md).
- **분류가 7 개 이상** 이면 도넛이 깨진다 — 그룹으로 묶거나 BarChart 로 전환.
- **단일 비율 (한 값의 진행률)** 이라면 [`ProgressRing`](../atoms/progress-ring.md). 도넛은 *분할* 의 자리, 링은 *진행* 의 자리.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `segments` | `ReadonlyArray<DonutSegment>` | — | 도넛 조각. 합계 자동 계산 (0 이면 1 로 폴백) |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"lg"` | `height.layout` ladder. 도넛은 height 기준 정사각 (1:1) |
| `showLegend` | `boolean` | `false` | 도넛 옆 컬럼에 legend (라벨 + 퍼센트) 표시 |
| `thickness` | `number` | `0.38` | 도넛 두께 비율 (0..1). `0` 에 가까울수록 얇음, `1` 에 가까울수록 파이에 가까움 |
| `center` | `ReactNode` | — | 가운데 슬롯. string / number 면 `Text variant="h3"` 으로 렌더, ReactNode 면 그대로 |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 forward.

### `DonutSegment`

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | legend 라벨 |
| `value` | `number` | — | 절대값. 시스템이 합계로 나눠 비율 계산 |
| `color` | `AccentColors` | — | accent 색. 생략 시 인덱스 기반 자동 선택 |

---

## Examples

### Basic

```tsx
<DonutChart
  segments={[
    { label: "Pro",   value: 60 },
    { label: "Free",  value: 30 },
    { label: "Trial", value: 10 },
  ]}
  showLegend
/>
```

### Center slot

```tsx
<DonutChart
  segments={segments}
  center={
    <Stack gap="xs" align="center">
      <Text variant="h2">{total}</Text>
      <Text variant="caption" muted>users</Text>
    </Stack>
  }
/>
```

`center` 가 string / number 면 시스템이 `Text variant="h3"` 으로 감싼다. 더 복잡한 합성이 필요하면 ReactNode 로 직접 그린다.

### Thickness

```tsx
<DonutChart segments={segments} thickness={0.2} />  {/* 얇은 링 */}
<DonutChart segments={segments} thickness={0.6} />  {/* 두꺼운 도넛 */}
<DonutChart segments={segments} thickness={1} />    {/* 파이 (구멍 없음) */}
```

### Color override

```tsx
<DonutChart
  segments={[
    { label: "Success", value: 84, color: "sage" },
    { label: "Warning", value: 12, color: "mustard" },
    { label: "Error",   value: 4,  color: "rust" },
  ]}
  showLegend
/>
```

상태 의미 색을 직접 지정. (시스템의 status 톤과는 별개의 accent 직접 매핑.)

---

## Composition rules

- **Raw SVG 금지** — 도넛 path 는 시스템 내부 좌표계로 그려진다.
- **색은 accent 8 색만** — `color` prop 자리. 8 색을 넘는 segment 는 시스템이 wrap 한다.
- **합계는 자동** — segment 의 `value` 는 *절대값* 으로 그대로 두고, 비율은 시스템이 계산. 호출자가 미리 % 로 변환하지 않는다.

---

## Accessibility

- SVG `role="img"`. wrapper 에 `aria-label` 보강.
- legend 의 텍스트가 *각 segment 의 label + 퍼센트* 를 함께 노출하므로 시각이 어려운 환경에서도 비율을 전달.

---

## Related

- [`BarChart`](./bar-chart.md) — 절대값 비교
- [`ProgressRing`](../atoms/progress-ring.md) — 단일 비율 (진행률)
- [`LineChart`](./line-chart.md) · [`AreaChart`](./area-chart.md) — 추세

## See also

- [Color foundation](../../foundations/color.md) — accent 8 색
- [Shape tokens](../../tokens/shape.md) — `height.layout` ladder
