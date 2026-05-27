---
title: IconBox
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# IconBox

아이콘 또는 짧은 글리프를 감싸는 정사각 마커다. "색 있는 둥근 정사각 안에 Icon 1 개" 패턴의 단일 단위 — Box + 수동 width/height/flex-center 보일러플레이트를 흡수한다.

```tsx
import { IconBox, Icon } from "@studio-baeks/studio-ui";

<IconBox color="primary" variant="solid">
  <Icon><path d="..." /></Icon>
</IconBox>
```

---

## When to use

- 통계 카드·feature list·툴바 그룹처럼 *아이콘을 면색 위에 강조* 하는 곳.
- 같은 줄에 텍스트 라벨이 붙는 경우 — `Avatar` 와 같은 `height.interaction` ladder 라서 정렬이 자동.

## When not to use

- 정체성 마커 (사용자·엔티티) 면 [`Avatar`](./avatar.md). 둘은 사각 ↔ 둥근 사각의 짝이다.
- 클릭 가능한 아이콘 액션이면 [`IconButton`](./icon-button.md).
- 면색 없이 아이콘만 필요하면 그냥 [`Icon`](./icon.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `SurfaceColors \| AccentColors \| "primary"` | `"primary"` | 면색. surface 또는 accent 모두 허용 |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"solid"` | 강도 ladder 5단 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | `height.interaction` ladder 재사용 |
| `radius` | `"sm" \| "md" \| "lg"` | `"md"` | 모서리 둥글기 (radius.layout ladder) |
| `children` | `ReactNode` | — | 보통 `<Icon>` 하나 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<IconBox><Icon>{/* path */}</Icon></IconBox>
<IconBox variant="tonal" color="sage"><Icon>{/* path */}</Icon></IconBox>
<IconBox variant="outline" color="canvas"><Icon>{/* path */}</Icon></IconBox>
```

### Size

```tsx
<IconBox size="xs" />
<IconBox size="sm" />
<IconBox size="md" />
<IconBox size="lg" />
<IconBox size="xl" />
```

### Radius

```tsx
<IconBox radius="sm">{/* squarish */}</IconBox>
<IconBox radius="md">{/* default */}</IconBox>
<IconBox radius="full">{/* circle */}</IconBox>
```

---

## Composition rules

- Raw HTML 1회 — root `<span>` 만 직접 렌더. 내부는 children 그대로.
- 기본 `aria-hidden="true"` — 장식 의미. 의미가 필요하면 children 의 Icon 에 라벨을 두지 말고 부모 컨텍스트에서 설명한다.

---

## Related

- [`Avatar`](./avatar.md) — 정체성을 가진 둥근 사각 마커
- [`Icon`](./icon.md) — 원시 SVG geometry
- [`IconButton`](./icon-button.md) — 인터랙티브 정사각 버튼

## See also

- [Shape foundation](../../foundations/shape.md) — `height.interaction` ladder · `radius`
- [Color foundation](../../foundations/color.md) — variant 강도
