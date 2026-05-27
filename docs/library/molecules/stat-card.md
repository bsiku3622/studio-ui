---
title: StatCard
section: Component Library / Molecules
layer: molecule
category: container
status: stable
---

# StatCard

수치 표시 카드. *label · value · delta · subtext* 4 부품 구조가 박혀있다. 대시보드 KPI 그리드의 단위가 되는 자리.

```tsx
import { StatCard } from "@studio-baeks/studio-ui";

<StatCard
  label="Active users"
  value="12,480"
  delta="+8.2%"
  trend="up"
  subtext="vs last week"
/>
```

---

## When to use

- **하나의 수치를 강조해서 보여주는 경우** — 매출, 활성 사용자, 진행률 같은 KPI.
- delta 와 trend 로 *방향성* 까지 한 카드에서 보여줘야 할 때.
- 같은 카드 안에 여러 stat 를 그리드로 빽빽이 늘어놓을 때 `padding="sm"` 으로 조밀화.

## When not to use

- **수치 없이 일반 컨텐츠** 를 담는 컨테이너라면 [`Card`](./card.md).
- 차트 + 수치 + 범례 같은 복잡한 구조라면 Components 레이어의 차트 (`LineChart` · `BarChart`) 위에 따로 라벨을 얹는다.
- **목록 가짓수** 같은 부수적 카운터는 stat 가 아니라 [`Badge`](../atoms/badge.md) 또는 [`Tag`](../atoms/tag.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | 상단 캡션. 보통 짧은 명사구 ("Active users") |
| `value` | `ReactNode` | — | 핵심 수치. `Text variant="h2"` 로 렌더 |
| `delta` | `ReactNode` | — | 변화량. `Badge` 로 렌더. 있을 때만 표시 |
| `trend` | `"up" \| "down" \| "flat"` | `"flat"` | delta 색 매핑. up → sage, down → rust, flat → stone |
| `subtext` | `ReactNode` | — | 하단 보조 캡션 ("vs last week") |
| `padding` | `ShapeSizes \| "none"` | Card default (`"md"`) | Card 의 padding forward. 밀도 조절용 |
| `elevation` | `ShadowLevels \| "none"` | `"sm"` | Card 의 elevation forward |

추가로 모든 `LayoutableProps` (`width · grow · selfAlign · colSpan` 등) 를 wrapper Card 에 forward.

> `color · variant · radius` 같은 Card 의 면 prop 은 노출하지 않는다. StatCard 는 *기본 면색 + Stack 구조* 로 정체성이 고정된 자리다.

---

## Examples

### Basic

```tsx
<StatCard label="Revenue" value="$48,200" />
```

### With delta / trend

```tsx
<StatCard label="Signups" value="1,240" delta="+12%" trend="up" />
<StatCard label="Churn" value="3.4%" delta="-0.6%" trend="down" />
<StatCard label="MRR" value="$8,400" delta="0%" trend="flat" />
```

### Density

```tsx
<Grid columns={4} gap="sm">
  <StatCard padding="sm" label="A" value="120" />
  <StatCard padding="sm" label="B" value="84" />
  <StatCard padding="sm" label="C" value="56" />
  <StatCard padding="sm" label="D" value="32" />
</Grid>
```

`padding="sm"` 으로 stat 그리드의 밀도를 한 단계 더 조밀하게.

### Subtext

```tsx
<StatCard
  label="Active users"
  value="12,480"
  delta="+8.2%"
  trend="up"
  subtext="vs last 7 days"
/>
```

---

## Composition rules

- **Raw HTML 금지** — 내부는 `Card` + `Stack` + `Inline` + `Text` + `Badge` 합성.
- **Card 위에 올라간다** — wrapper 가 `Card` 이므로 surface · radius · shadow 는 Card 의 default 를 따른다.
- **value 의 line-height** 는 1 로 고정 (시각 위계 anchor). 사용자가 inline style 로 override 가능하지만 권장하지 않는다.

---

## Accessibility

- 단순 시각 표시이므로 추가 ARIA 는 없음. value 가 동적으로 갱신되는 라이브 메트릭이라면 wrapper 에 `aria-live="polite"` 를 직접 부여한다.
- delta 의 색만으로 의미를 전달하지 않도록 — `delta` 텍스트 자체가 `+` / `-` 부호를 포함하는 것이 권장.

---

## Related

- [`Card`](./card.md) — 일반 컨테이너 (base)
- [`AlertBanner`](./alert-banner.md) — status 톤 알림
- [`Badge`](../atoms/badge.md) — delta 가 사용하는 atom

## See also

- [Color foundation](../../foundations/color.md) — trend 색 매핑 (sage · rust · stone)
- [Shape foundation](../../foundations/shape.md) — padding · radius ladder
- [`Text` primitive](../primitives.md#text) — value/label/subtext variant
