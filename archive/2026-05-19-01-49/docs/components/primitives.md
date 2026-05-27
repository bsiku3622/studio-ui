# Primitives

Primitive 는 raw HTML 을 렌더하는 **유일한** 레이어다. 5 개로 고정된다 — `Box` · `Stack` · `Inline` · `Grid` · `Text`. Atom 부터는 이 5 개의 합성으로만 만들어진다 (`Heading` 은 `Text` 로 흡수됐다 — 시각 위계는 `variant`, 의미 태그는 `as`).

`Box` 가 base 다. `Stack`·`Inline`·`Grid` 는 Box 의 color·shape·layout prop 을 모두 상속하고, 거기에 *자기 정체성* prop (배치 모드) 만 더한다. `Text` 도 Box 의 layout prop 을 forward 한다.

## 언제 무엇을

| 상황 | 선택 |
|---|---|
| 의미 없는 컨테이너 · 특정 태그 (`as="section"`) · 토큰 직접 적용 | `Box` |
| 한 방향 세로 쌓기 (카드 항목, 폼 필드) | `Stack` |
| 한 줄 가로 배치 (버튼 묶음, 아이콘+라벨, 헤더 좌·우) | `Inline` |
| 2 차원 · 동일 너비 N column · 비대칭 column | `Grid` |
| 글자 (본문·제목·캡션·라벨) | `Text` |

읽기 방향과 같은 축으로 흐르면 `Inline`, 다른 축으로 쌓이면 `Stack`. wrap 으로 여러 줄이 *진짜 격자* 가 되어야 하면 `Grid` (column 수가 고정 — wrap 은 자식 크기로 줄이 흔들린다).

---

## Box

모든 컴포넌트의 base. 사용자가 직접 쓰는 경우 — 의미 없는 단순 컨테이너 (`<div>` 대체), 특정 HTML 태그 (`as="section"`·`as="aside"`), Color·Shape·Layout 토큰 직접 적용. 다른 Primitive 가 의미적으로 맞으면 그쪽을 우선한다.

```tsx
import { Box } from '@studio-ui/web';

<Box color="elevated" padding="lg" radius="md" shadow="sm">
  카드 모양의 컨테이너
</Box>
```

### Props

**Color** — `tokens` 어휘는 [Systems → Color](../systems/color.md).

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors \| "primary"` | — | 8 accent (`terracotta`·`rust`·`mustard`·`sage`·`mauve`·`teal`·`sky`·`stone`) 또는 4 surface (`canvas`·`subtle`·`elevated`·`overlay`) |
| `variant` | `solid \| tonal \| outline \| ghost` | `solid` | 색의 강도 |
| `status` | `default \| error \| warning \| success \| info` | — | default 외에는 색을 status 색으로 교체 |

**Shape** — 어휘는 [Systems → Shape](../systems/shape.md).

| prop | 타입 | 설명 |
|---|---|---|
| `padding` · `paddingX` · `paddingY` | `ShapeSizes` | 안쪽 여백 (`xs`~`xl`) |
| `radius` | `ShapeSizes` | 모서리 둥글기 |
| `gap` | `ShapeSizes` | 자식 사이 간격 (flex/grid 부모일 때) |
| `shadow` | `sm \| md \| lg` | 그림자 깊이 |

**Layout** — 어휘는 [Systems → Layout](../systems/layout.md).

| 갈래 | prop |
|---|---|
| 자기 크기 | `width`·`height`·`minWidth`·`maxWidth`·`minHeight` — `full \| auto \| fit \| min \| max \| screen` 또는 `xs`~`xl` |
| 자기 위치 | `position` (`relative \| absolute \| fixed \| sticky`) · `inset`·`insetTop`·`insetRight`·`insetBottom`·`insetLeft` (`ShapeSizes \| "0"`) · `zIndex` (`base \| raised \| sticky \| overlay \| modal \| toast`) |
| 자기 흐름 | `grow` (boolean) · `shrink` (boolean) · `selfAlign` (`start \| center \| end \| stretch \| baseline`) |
| 자기 container | `clip` (boolean) · `scroll` (`none \| y \| x \| both`) |
| 자기 출현 | `srOnly` (boolean) |

모든 Box-level prop 은 `ResponsiveValue<T>` — 단일 값 또는 `{ mobile, tablet, desktop }` 객체 ([Guides → Responsive](../guides/responsive.md)).

**Polymorphic** — `as` (`ElementType`, 기본 `"div"`) · `ref` · `className` · `style`. native HTML attribute (`onClick`·`id`·`data-*`) 는 그대로 통과.

### Examples

```tsx
// Surface card
<Box color="elevated" padding="lg" radius="md" shadow="sm">
  <Text variant="h3" as="h3">제목</Text>
  <Text>본문</Text>
</Box>

// Polymorphic
<Box as="section" padding="xl" maxWidth="lg">…</Box>
<Box as="a" href="/docs" color="primary" variant="ghost" padding="sm">Docs 보기</Box>

// Sticky 헤더
<Box position="sticky" insetTop="0" zIndex="sticky" color="elevated" paddingX="lg" paddingY="md">
  헤더 컨텐츠
</Box>

// Scroll container
<Box height="md" scroll="y" padding="md">긴 컨텐츠… 세로 스크롤</Box>
```

Box 자체는 의미 태그가 아니다. 의미가 필요하면 `as` — 섹션 `as="section"`, 사이드바 `as="aside"`, 본문 `as="main"`, 헤더/푸터 `as="header"`/`as="footer"`. clickable 은 `as="button"`/`as="a"` (raw `<div onClick>` 은 키보드 사용자가 접근 불가).

---

## Stack

자식을 세로로 쌓는 flex 컨테이너. Box 의 모든 prop 을 상속하고, 배치 모드 prop 을 더한다.

```tsx
<Stack gap="md">
  <Text variant="h3" as="h3">제목</Text>
  <Text>본문 한 줄</Text>
  <Button>액션</Button>
</Stack>
```

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `align` | `start \| center \| end \| stretch` | — | 가로 정렬 (cross-axis, `align-items`) |
| `justify` | `start \| center \| end \| between \| around \| evenly` | — | 세로 정렬 (main-axis, `justify-content`) |
| `wrap` | `boolean` | `false` | 부모 너비 초과 시 다음 줄로 |

`gap` 은 Box 에서 상속한 Shape prop (`xs`~`xl`). 배치 모드 prop 도 모두 `ResponsiveValue<T>`.

```tsx
// 가로 가운데 정렬 프로필
<Stack gap="lg" align="center">
  <Avatar src="…" size="lg" />
  <Text variant="h2" as="h2">이름</Text>
  <Text muted>역할 / 소속</Text>
</Stack>

// 위·아래 끝 분리
<Stack gap="md" justify="between" height="full">
  <Text variant="h3" as="h3">상단</Text>
  <Box>가운데</Box>
  <Button>하단 액션</Button>
</Stack>
```

Box 로 직접 flex 를 짜는 대신 Stack 을 쓰는 이유 — 의도가 한 줄로 읽히고, `gap` 이 시스템 토큰으로 들어가며 (raw px 0), `align`/`justify` 가 짧은 시스템 어휘 (`start` 등) 다.

---

## Inline

Stack 의 가로 짝. 버튼 묶음, 아이콘 + 라벨, 헤더의 좌·우 영역.

```tsx
<Inline gap="sm">
  <Button color="primary">저장</Button>
  <Button variant="ghost">취소</Button>
</Inline>
```

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `align` | `start \| center \| end \| stretch \| baseline` | `center` | 세로 정렬 (cross-axis) |
| `justify` | `start \| center \| end \| between \| around \| evenly` | — | 가로 정렬 (main-axis) |
| `wrap` | `boolean` | `false` | 부모 너비 초과 시 다음 줄로 |

Stack 과 달리 `align` 기본값이 `"center"` — 한 줄 안 텍스트+아이콘의 세로 중앙 정렬이 가장 흔하다. `baseline` 은 Inline 만의 추가 옵션 (글자 baseline 정렬).

```tsx
// 헤더 좌·우
<Inline justify="between" align="center" paddingX="lg" paddingY="md">
  <Text variant="h2" as="h2">대시보드</Text>
  <Inline gap="sm">
    <Button variant="ghost">필터</Button>
    <Button color="primary">새로 만들기</Button>
  </Inline>
</Inline>

// Wrap 태그 목록
<Inline gap="xs" wrap>{tags.map((t) => <Chip key={t}>{t}</Chip>)}</Inline>

// Spacer 로 끝으로 밀기 (justify="between" 의 대안)
<Inline gap="sm">
  <Avatar src="…" /><Text>이름</Text>
  <Spacer />
  <Button variant="ghost">설정</Button>
</Inline>
```

---

## Grid

CSS Grid 의 가벼운 wrapper. 통계 카드 행, 라벨/입력 columns, 갤러리.

```tsx
<Grid columns={3} gap="md">
  <StatCard label="가입" value="124" />
  <StatCard label="활성" value="3,421" />
  <StatCard label="에러" value="3" />
</Grid>
```

| prop | 타입 | 설명 |
|---|---|---|
| `columns` | `number \| string` | number → `repeat(n, minmax(0, 1fr))`. string 은 그대로 (`"1fr 2fr"`·`"auto 1fr"`) |
| `rows` | `number \| string` | 같은 방식. 보통 column 만 쓴다 |
| `rowGap` · `columnGap` | `ShapeSizes` | 축별 간격 |

`gap` (Box 상속) 은 rowGap·columnGap 동시 설정. 모두 `ResponsiveValue<T>` — `columns={{ mobile: 1, tablet: 2, desktop: 4 }}`.

```tsx
// 라벨 + 입력 (비대칭)
<Grid columns="auto 1fr" gap="md" align="center">
  <Label htmlFor="name">이름</Label>  <Field id="name" />
  <Label htmlFor="email">이메일</Label> <Field id="email" />
</Grid>

// 자동 반응형 (CSS 직접)
<Grid columns="repeat(auto-fit, minmax(240px, 1fr))" gap="md">
  {cards.map((c) => <Card key={c.id}>{c.title}</Card>)}
</Grid>
```

폼 필드 격자에서 라벨↔입력 연결은 `htmlFor`/`id` 로 명시한다.

---

## Text

inline 또는 block 텍스트. `variant` 한 prop 이 font-size·weight·line-height·tracking·default color 를 한 번에 결정한다. `Heading` 은 Text 로 흡수됐다.

```tsx
<Text>기본 본문 텍스트</Text>
<Text variant="caption">캡션</Text>
<Text variant="overline">SECTION</Text>
<Text variant="h2" as="h1">제목 (시각 h2 · 의미 h1)</Text>
```

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `variant` | `display \| h1 \| h2 \| h3 \| h4 \| body \| caption \| overline` | `body` | 글자 위계. heading-tier (display~h4) 는 viewport `clamp()`, body/caption/overline 은 fixed |
| `as` | `span \| p \| label \| div \| h1`~`h6` | variant 별 default | 렌더할 HTML 태그 (변경 시 시각 위계와 독립) |
| `weight` | `normal \| medium \| semibold \| bold` | — | variant 기본 weight override |
| `muted` | `boolean` | — | `fg` → `fgMuted` |
| Layout prop 풀세트 | | | Box 와 동일 (forward) |

variant 별 절대값 (size·weight·lineHeight·tracking) 은 [Systems → Shape § Typography](../systems/shape.md) · [Reference → Values § Typography](../reference/values.md). `caption`·`overline` 은 자동 `fgMuted`, `overline` 만 자동 `uppercase`. native HTML attribute (`onClick`·`htmlFor`·`id`) 는 그대로 통과.

### variant ⟂ as — 위계와 태그의 분리

시각 위계는 `variant`, 문서 구조상 의미 태그는 `as` 가 *직교* 로 결정한다.

| 원하는 것 | 쓰는 법 |
|---|---|
| 본문·캡션·라벨 | `<Text variant="body">` |
| 제목 (시각 h2 + 의미 h1) | `<Text variant="h2" as="h1">` |
| 시각만 큰 텍스트 (제목 아님) | `<Text variant="h3" as="p">` |

```tsx
// 섹션 헤더 묶음
<Stack gap="xs">
  <Text variant="overline">SECTION</Text>
  <Text variant="h2" as="h2">섹션 제목</Text>
  <Text variant="caption">2026년 5월 12일</Text>
</Stack>

// 인라인 label (간단한 자리 — 정식 폼 label 은 Label atom)
<Text as="label" htmlFor="email" weight="medium">이메일</Text>

// flex item 안 위치 결정
<Inline gap="sm">
  <Text grow>가운데 내용 (남은 공간 차지)</Text>
  <Button>액션</Button>
</Inline>
```

---

## Accessibility — 공통 원칙

5 Primitive 에 공통으로 적용된다.

- **DOM 순서 = 논리 순서.** `flex-direction: *-reverse`, CSS Grid `order`/`grid-template-areas` 같은 시각적 역순은 키보드·screen reader 사용자와 시각 사용자의 경험을 어긋나게 하므로 지원하지 않는다. 키보드 focus 도 DOM 순서대로 흐른다.
- **의미는 `as` 로.** Box·Stack·Inline·Grid 자체는 의미 태그가 아니다. 섹션·article 등이 필요하면 `as` 로 지정한다.
- **Text — `as` 가 읽기 단위를 정한다.** `as="p"` (블록), `as="span"` (인라인), `as="label"`+`htmlFor` (폼 연결). 색만으로 의미를 전달하지 않는다 (`status="error"` 단독이 아니라 텍스트·아이콘을 함께).

## Next

- 색·모양·움직임·레이아웃의 결정 → [Systems](../systems/color.md)
- 컴포넌트 카탈로그 → [Components](./README.md)
- viewport 적응 → [Guides → Responsive](../guides/responsive.md)
