---
title: Library — Primitives
section: Component Library
status: draft
---

# Library — Primitives

Primitive 는 raw HTML 을 렌더하는 **유일한** 레이어다. 5 개로 고정된다 — `Box · Stack · Inline · Grid · Text`. Atom 부터는 이 5 개의 합성으로만 만들어진다.

`Box` 가 base 다. `Stack·Inline·Grid` 는 Box 의 color·shape·layout prop 을 모두 상속하고 자기 정체성 prop(배치 모드)만 더한다. `Text` 도 Box 의 layout prop 을 forward 한다.

> a11y 공통 원칙(DOM=논리 순서, 색만으로 의미 전달 금지 등)은 [Foundations / Accessibility](../foundations/accessibility.md) 가 시스템 차원에서 다룬다. 여기는 컴포넌트별 a11y 만 다룬다. 라이브 prop 탐색은 [Playground](./playground.md).

## When to use which

| 상황 | 선택 |
|---|---|
| 의미 없는 컨테이너 · 특정 태그(`as="section"`) · 토큰 직접 적용 | `Box` |
| 한 방향 세로 쌓기 (카드 항목, 폼 필드) | `Stack` |
| 한 줄 가로 배치 (버튼 묶음, 아이콘+라벨, 헤더 좌·우) | `Inline` |
| 2 차원 · 동일 너비 N column · 비대칭 column | `Grid` |
| 글자 (본문·제목·캡션·라벨) | `Text` |

읽기 방향과 같은 축이면 `Inline`, 다른 축으로 쌓이면 `Stack`. 진짜 격자(고정 column)면 `Grid`.

---

## Box

모든 컴포넌트의 base. 쓰는 경우 — 의미 없는 컨테이너(`<div>` 대체), 특정 태그(`as="section"`·`as="aside"`), Color·Shape·Layout 토큰 직접 적용. 다른 Primitive 가 의미적으로 맞으면 그쪽을 우선한다.

```tsx
<Box color="elevated" padding="lg" radius="md" shadow="sm">카드 모양 컨테이너</Box>
```

**Color** — 어휘는 [Foundations / Color](../foundations/color.md).

| prop | 타입 | 기본 | 설명 |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors \| "primary"` | — | 8 accent 또는 4 surface(`canvas·subtle·elevated·overlay`) |
| `variant` | `solid \| tonal \| plain \| outline \| ghost` | `solid` | 색의 강도 (`plain` = `tonal` 면색 + border 없음) |
| `status` | `default \| error \| warning \| success \| info` | — | default 외엔 status 색으로 교체 |

**Shape** — 어휘는 [Foundations / Shape](../foundations/shape.md).

| prop | 타입 | 설명 |
|---|---|---|
| `padding · paddingX · paddingY` | `ShapeSizes` | 안쪽 여백 (`xs`~`xl`) |
| `radius` | `ShapeSizes` | 모서리 |
| `gap` | `ShapeSizes` | 자식 간격 (flex/grid 부모일 때) |
| `shadow` | `sm \| md \| lg` | 그림자 깊이 |

**Layout** — 어휘는 [Foundations / Layout](../foundations/layout.md).

| 갈래 | prop |
|---|---|
| 자기 크기 | `width·height·minWidth·maxWidth·minHeight` — intent(`full·auto·fit·min·max·screen`) 또는 `xs`~`xl` |
| 자기 위치 | `position`(`relative·absolute·fixed·sticky`) · `inset`(+4 단변) · `zIndex`(`base·raised·sticky·overlay·modal·toast`) |
| 자기 흐름 | `grow`·`shrink`(boolean) · `selfAlign`(`start·center·end·stretch·baseline`) |
| 자기 container | `clip`(boolean) · `scroll`(`none·y·x·both`) |
| 자기 출현 | `srOnly`(boolean) |

모든 Box-level prop 은 `ResponsiveValue<T>` — 단일 값 또는 `{ mobile, tablet, desktop }` ([Foundations / Responsive](../foundations/responsive.md)). `as`(기본 `"div"`)·`ref`·`className`·`style`·native attribute 통과.

```tsx
<Box as="section" padding="xl" maxWidth="lg">…</Box>
<Box position="sticky" insetTop="0" zIndex="sticky" color="elevated" paddingX="lg" paddingY="md">헤더</Box>
<Box height="md" scroll="y" padding="md">긴 컨텐츠… 세로 스크롤</Box>
```

Box 자체는 의미 태그가 아니다. 의미가 필요하면 `as` — 섹션 `as="section"`, 본문 `as="main"`. clickable 은 `as="button"`/`as="a"` (raw `<div onClick>` 은 키보드 사용자가 접근 불가).

---

## Stack

자식을 세로로 쌓는 flex 컨테이너. Box 의 모든 prop 을 상속하고 배치 모드를 더한다.

| prop | 타입 | 기본 | 설명 |
|---|---|---|---|
| `align` | `start·center·end·stretch` | — | 가로 정렬 (cross-axis) |
| `justify` | `start·center·end·between·around·evenly` | — | 세로 정렬 (main-axis) |
| `wrap` | `boolean` | `false` | 넘치면 다음 줄 |

```tsx
<Stack gap="lg" align="center">
  <Avatar src="…" size="lg" /><Text variant="h2" as="h2">이름</Text><Text muted>역할</Text>
</Stack>
```

Box 로 직접 flex 를 짜는 대신 Stack 을 쓰는 이유 — 의도가 한 줄로 읽히고, `gap` 이 토큰으로 들어가며(raw px 0), `align`/`justify` 가 짧은 시스템 어휘다.

---

## Inline

Stack 의 가로 짝. 버튼 묶음, 아이콘+라벨, 헤더 좌·우.

| prop | 타입 | 기본 | 설명 |
|---|---|---|---|
| `align` | `start·center·end·stretch·baseline` | `center` | 세로 정렬 |
| `justify` | `start·center·end·between·around·evenly` | — | 가로 정렬 |
| `wrap` | `boolean` | `false` | 넘치면 다음 줄 |

`align` 기본이 `center` 다 — 한 줄 안 텍스트+아이콘 세로 중앙이 가장 흔하다. `baseline` 은 Inline 만의 추가 옵션이다.

```tsx
<Inline gap="sm">
  <Avatar src="…" /><Text>이름</Text>
  <Spacer />
  <Button variant="ghost">설정</Button>
</Inline>
```

---

## Grid

CSS Grid 의 가벼운 wrapper. 통계 카드 행, 라벨/입력 columns, 갤러리.

| prop | 타입 | 설명 |
|---|---|---|
| `columns` | `number \| string` | number → `repeat(n, minmax(0,1fr))`. string 그대로(`"1fr 2fr"`) |
| `rows` | `number \| string` | 같은 방식. 보통 column 만 |
| `rowGap · columnGap` | `ShapeSizes` | 축별 간격 |

`gap`(Box 상속)은 rowGap·columnGap 동시. 모두 `ResponsiveValue<T>` — `columns={{ mobile: 1, tablet: 2, desktop: 4 }}`.

```tsx
<Grid columns="auto 1fr" gap="md" align="center">
  <Label htmlFor="name">이름</Label> <Field id="name" />
</Grid>
```

폼 격자에서 라벨↔입력은 `htmlFor`/`id` 로 명시한다.

---

## Text

inline/block 텍스트. `variant` 한 prop 이 font-size·weight·line-height·tracking·default color 를 한 번에 정한다.

| prop | 타입 | 기본 | 설명 |
|---|---|---|---|
| `variant` | `display·h1·h2·h3·h4·body·caption·overline` | `body` | 위계. heading-tier(display~h4)는 viewport `clamp()`, body/caption/overline 은 fixed |
| `as` | `span·p·label·div·h1`~`h6` | variant 별 default | 렌더 태그 (시각 위계와 독립) |
| `weight` | `normal·medium·semibold·bold` | — | variant 기본 weight override |
| `muted` | `boolean` | — | `fg → fgMuted` |
| Layout prop 풀세트 | | | Box 와 동일 (forward) |

variant 별 절대값은 [Tokens / Shape](../tokens/shape.md). `caption`·`overline` 은 자동 `fgMuted`, `overline` 만 자동 `uppercase`.

| 원하는 것 | 쓰는 법 |
|---|---|
| 본문·캡션·라벨 | `<Text variant="body">` |
| 제목 (시각 h2 + 의미 h1) | `<Text variant="h2" as="h1">` |
| 시각만 큰 텍스트 (제목 아님) | `<Text variant="h3" as="p">` |

---

## Accessibility

5 Primitive 에 공통: DOM 순서 = 논리 순서 (역순 transform 미지원, 키보드 focus 도 DOM 순서). Box·Stack·Inline·Grid 는 의미 태그가 아니다 — 의미는 `as` 로 준다. Text 는 `as` 가 읽기 단위를 정한다 (`as="p"` 블록, `as="span"` 인라인, `as="label"`+`htmlFor` 폼 연결).

> 색만으로 의미 전달 금지, reduced-motion 등 시스템 차원 a11y 는 [Foundations / Accessibility](../foundations/accessibility.md).

## Next

- [Atoms](./atoms.md) · [Foundations / Accessibility](../foundations/accessibility.md) · viewport 적응 → [Foundations / Responsive](../foundations/responsive.md)
