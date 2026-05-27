---
title: Box
section: Component Library / Primitives
layer: primitive
category: base
status: stable
---

# Box

모든 Primitive 의 base. Color · Shape · Layout 토큰을 한 곳에서 받아 raw HTML 로 렌더하는 유일한 통로다. `<div>` 를 직접 쓰는 대신 Box 를 쓰면 시스템 어휘만으로 모든 시각 결정이 표현된다.

```tsx
import { Box } from "@studio-baeks/studio-ui";

<Box color="elevated" padding="lg" radius="md" shadow="sm">
  카드 모양 컨테이너
</Box>
```

---

## When to use

- **의미 없는 컨테이너** — 그룹화 · 배경 · 패딩만 필요한 경우.
- **특정 의미 태그** — `as="section" · "main" · "article" · "aside"` 처럼 의미 태그가 필요할 때.
- **토큰 직접 적용** — Color · Shape · Layout 어휘를 가장 가깝게 받는 컴포넌트.
- **scroll · clip · sticky 같은 컨테이너 기능** — position · scroll · zIndex 가 한 컴포넌트에 모인다.

## When not to use

- *세로 쌓기* 면 [`Stack`](./stack.md) — `flex-direction` 을 Box 가 직접 다루지 않는다.
- *가로 한 줄* 이면 [`Inline`](./inline.md) — 텍스트와 아이콘 정렬은 Inline 의 기본 `align="center"` 가 맞다.
- *격자 (2 차원)* 면 [`Grid`](./grid.md) — `columns` 어휘가 있다.
- *글자* 면 [`Text`](./text.md) — variant 한 prop 으로 위계가 정해진다.
- *액션* 이면 [`Button`](../atoms/button.md) — `as="button" onClick` 으로 raw `<div onClick>` 만들지 말 것.

다른 Primitive 가 의미적으로 맞으면 그쪽을 우선한다. Box 는 *남은 모든 경우* 의 base.

---

## Props

### Color

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors \| "primary"` | — | accent 8 색 (`terracotta · rust · mustard · sage · mauve · teal · sky · stone`) 또는 surface 4 (`canvas · subtle · elevated · overlay`) |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"solid"` | 색 강도. `plain` = `tonal` 면색 + border 없음 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | — | `default` 외엔 status 색이 `color` 보다 우선 |

### Shape

| Prop | Type | Description |
|---|---|---|
| `padding` | `ShapeSizes` (`xs`~`xl`) | 안쪽 여백 4 방향 |
| `paddingX` | `ShapeSizes` | 가로 padding 만 |
| `paddingY` | `ShapeSizes` | 세로 padding 만 |
| `radius` | `"sm" \| "md" \| "lg"` | 모서리 반지름 |
| `gap` | `ShapeSizes` | 자식 간격 (flex/grid 부모일 때) |
| `measure` | `ShapeSizes` | 본문 줄 길이 max-width — width ladder 와 직교한 가독 폭 |
| `shadow` | `"sm" \| "md" \| "lg"` | 그림자 깊이 3 단 |
| `texture` | `"dots" \| "grid" \| "lines"` | surface 배경 패턴 |
| `bg` | `"glass" \| "noise" \| "aurora"` | 데코 배경 효과 (`texture` 와 직교) |

### Layout

| 갈래 | Prop | 값 |
|---|---|---|
| 자기 크기 | `width · height · minWidth · maxWidth · minHeight` | intent (`full · auto · fit · min · max · screen`) 또는 ladder (`xs`~`xl`) |
| 자기 위치 | `position` · `inset` · `insetTop · insetRight · insetBottom · insetLeft` · `zIndex` | position: `relative · absolute · fixed · sticky` / zIndex: `base · raised · sticky · overlay · modal · toast` |
| 자기 흐름 | `grow · shrink` (boolean) · `selfAlign` · `colSpan` | selfAlign: `start · center · end · stretch · baseline` / colSpan: `1`~`12` |
| 자기 기울기 | `tilt` | `xs · sm · md · -xs · -sm · -md` (1·2·3deg ±) |
| 자기 container | `clip` (boolean) · `scroll` | scroll: `none · y · x · both` |
| 자기 출현 | `srOnly` (boolean) | sr-only — 시각 0, a11y tree 존속 |

모든 Box-level prop 은 [`ResponsiveValue<T>`](../../foundations/responsive.md) 다. 단일 값 또는 `{ mobile, tablet, desktop }` 객체.

### Polymorphic

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `ElementType` | `"div"` | 렌더 태그. `"section" · "main" · "article"` 등 의미 태그 지정 |
| `ref` | `Ref<ComponentRef<As>>` | — | 네이티브 element ref |
| `className` | `string` | — | 추가 className (resolver className 다음에 join) |
| `style` | `CSSProperties` | — | escape hatch — 토큰 값 주입 금지 (절대 규칙 2) |

`as` 로 지정한 태그의 native attribute (`onClick · aria-* · data-*` 등) 도 통과한다.

---

## Examples

### Surface card

```tsx
<Box color="elevated" padding="xl" radius="md" shadow="sm">
  카드 본문
</Box>
```

### Semantic section

```tsx
<Box as="section" paddingY="xl" maxWidth="lg">
  <Text variant="h2">제목</Text>
</Box>
```

### Sticky header

```tsx
<Box
  position="sticky"
  insetTop="0"
  zIndex="sticky"
  color="elevated"
  paddingX="lg"
  paddingY="md"
>
  헤더
</Box>
```

### Scroll container

```tsx
<Box height="md" scroll="y" padding="md">
  긴 컨텐츠… 세로 스크롤
</Box>
```

### Responsive layout

```tsx
<Box
  padding={{ mobile: "md", tablet: "lg", desktop: "xl" }}
  maxWidth={{ mobile: "full", desktop: "lg" }}
>
  …
</Box>
```

### Layout child

```tsx
<Stack gap="md">
  <Box grow color="subtle" padding="md">유동 영역</Box>
  <Box color="canvas" padding="md">고정 영역</Box>
</Stack>
```

---

## Composition rules

- **Raw HTML 의 유일한 통로** — Box (와 Atom 의 root tag) 만 raw element 를 렌더한다. Molecule 이상에서는 `<div> · <span>` 을 직접 쓰지 말고 Box / Stack / Inline / Grid 로 합성.
- **TS 토큰만** — `style` 로 색·크기·시간을 직접 넣지 않는다. `color="elevated"` 같은 prop 으로만 토큰을 받는다 (절대 규칙 1·2).
- **의미 태그는 `as`** — Box 자체는 의미가 없다. 섹션은 `as="section"`, 본문 영역은 `as="main"`. 클릭 가능한 요소는 `as="button"` 또는 `as="a"`.
- **layout 어휘는 forward 전용** — Box 가 받는 layout prop 은 모든 상위 컴포넌트 (Atom · Molecule · Component) 가 그대로 받는다. 따라서 `<Card grow>` 도 작동한다.

---

## Accessibility

- Box 는 의미 태그가 아니다. landmark · heading 같은 의미가 필요하면 `as` 로 명시한다.
- `as="button"` 또는 `as="a"` 없이 `<Box onClick>` 만 쓰면 키보드 사용자가 접근할 수 없다. 인터랙티브하면 [`Button`](../atoms/button.md) · [`Link`](../atoms/link.md) 를 쓰는 편이 맞다.
- `srOnly` 는 sr-only 영역 (시각 0 + a11y tree 존속). 시각 숨김이 필요하면 `aria-hidden` 을 native attribute 로 같이 준다.

---

## Related

- [`Stack`](./stack.md) — 세로 배치
- [`Inline`](./inline.md) — 가로 배치
- [`Grid`](./grid.md) — 2 차원 격자
- [`Text`](./text.md) — typography

## See also

- [Color foundation](../../foundations/color.md) — accent · surface · variant ladder
- [Shape foundation](../../foundations/shape.md) — padding · radius · shadow ladder
- [Layout foundation](../../foundations/layout.md) — width · position · zIndex 어휘
- [Responsive foundation](../../foundations/responsive.md) — `ResponsiveValue<T>` 메커니즘
- [Tokens / Shape](../../tokens/shape.md) — ladder 절대값
- [Provider setup](../../get-started/provider-setup.md) — `color="primary"` 가 가리키는 곳
