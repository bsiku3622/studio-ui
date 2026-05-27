---
title: Card
section: Component Library / Molecules
layer: molecule
category: container
status: stable
---

# Card

면 컨테이너 molecule. `Box` 를 감싼 얇은 wrapper 로, *elevated surface · md padding · md radius · sm shadow · clip:true* 가 default. 컨텐츠 그룹을 한 면으로 묶을 때 가장 기본이 되는 단위다.

```tsx
import { Card, Stack, Text } from "@studio-baeks/studio-ui";

<Card>
  <Stack gap="sm">
    <Text variant="h3">Title</Text>
    <Text muted>본문</Text>
  </Stack>
</Card>
```

---

## When to use

- **여러 요소를 한 면으로 묶는 경우** — 본문 블록, 폼, 리스트 행, 대시보드 패널.
- 그림자 / 둥근 모서리 / 면색 default 가 그대로 통하는 컨테이너 자리.
- 자식이 컨테이너 모서리 밖으로 흘러나오면 안 되는 경우 (`clip:true` default 가 받아준다).

## When not to use

- **수치 + 라벨 + delta 의 stat 표시** 라면 [`StatCard`](./stat-card.md). label/value/delta 구조가 이미 박혀있다.
- **빈 리스트의 placeholder** 라면 [`EmptyState`](./empty-state.md). icon · title · description · CTA 묶음.
- **알림 메시지** 라면 [`AlertBanner`](./alert-banner.md) (in-page) 또는 [`Toast`](./toast.md) (timed overlay).
- 단순한 `padding + radius` 면이면 `Card` 도 가능하지만, padding 없는 raw surface 라면 [`Box`](../primitives.md#box) 가 더 직접적이다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `padding` | `ShapeSizes \| "none"` | `"md"` | padding ladder 단계. `"none"` 이면 padding 미적용 |
| `elevation` | `ShadowLevels \| "none"` | `"sm"` | 그림자 ladder 단계 (`sm \| md \| lg`). `"none"` 이면 그림자 미적용 |
| `color` | `SurfaceColors \| AccentColors \| "primary"` | `"elevated"` | Box 의 color prop. default 는 elevated surface |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"solid"` | Box 의 variant prop |
| `radius` | `ShapeSizes` | `"md"` | radius ladder. Box 의 radius prop forward |
| `clip` | `boolean` | `true` | radius 와 짝. 자식이 모서리 밖으로 삐져나오지 않게 |

추가로 `BoxProps` 전부 forward (children · padding · shadow 는 위 매핑 규칙 적용). Layout prop (`width · grow · selfAlign · colSpan` 등) 도 포함.

> `shadow` 는 Card 의 `elevation` 으로 받는다. `Box` 의 `shadow` prop 을 Card 가 가린다 — 같은 단계를 의미하지만 이름만 elevation 으로 노출 (카드 위계 어휘).

---

## Examples

### Basic

```tsx
<Card>본문</Card>
<Card padding="lg">넉넉한 카드</Card>
<Card padding="none">패딩 없음</Card>
```

### Elevation

```tsx
<Card elevation="sm">기본 그림자</Card>
<Card elevation="md">중간 그림자</Card>
<Card elevation="lg">강한 그림자</Card>
<Card elevation="none">평면</Card>
```

### Color / variant override

```tsx
<Card color="canvas" variant="outline">아웃라인 카드</Card>
<Card color="sage" variant="tonal" elevation="none">tonal 강조</Card>
```

### Layout

```tsx
<Grid columns={3} gap="md">
  <Card colSpan={2}>넓은 카드</Card>
  <Card>좁은 카드</Card>
</Grid>
```

---

## Composition rules

- **Raw HTML 금지** — Card 내부는 자식으로 받은 Primitive/Atom/Molecule 만 렌더. 자기 root 도 `Box` 로 합성.
- **자식 합성** — 본문은 `Stack` / `Inline` / `Grid` + Text 로 짠다. Card 안에서 raw `<div>` 를 쓰지 않는다.
- **Card 안 Card** 가능하지만, 보통은 padding/elevation 을 줄여 위계 차이를 만든다.

---

## Accessibility

- 단순 컨테이너이므로 기본 role 없음. 클릭 가능한 카드라면 [`Box`](../primitives.md#box) 의 `as="button"` 또는 내부에 [`Button`](../atoms/button.md) 을 두는 쪽이 의도가 더 분명하다.
- 자식이 focusable 이면 카드 root 도 자연스럽게 keyboard reachable.

---

## Related

- [`StatCard`](./stat-card.md) — 수치 표시 전용 카드
- [`EmptyState`](./empty-state.md) — 빈 상태 placeholder
- [`AlertBanner`](./alert-banner.md) — status 톤의 in-page 알림

## See also

- [Shape foundation](../../foundations/shape.md) — `padding · radius` ladder
- [Layout foundation](../../foundations/layout.md) — Box layout prop forward
- [Shape tokens](../../tokens/shape.md) — shadow level 정본
- [`Box` primitive](../primitives.md#box) — 기반 surface
