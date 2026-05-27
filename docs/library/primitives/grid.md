---
title: Grid
section: Component Library / Primitives
layer: primitive
category: layout
status: stable
---

# Grid

CSS Grid 의 가벼운 wrapper. [`Box`](./box.md) 의 모든 prop 을 상속하고 자기 정체성으로 `columns · rows · rowGap · columnGap` 을 더한다. 통계 카드 행 · 라벨/입력 column · 갤러리처럼 *2 차원 정렬* 이 필요한 모든 경우의 선택.

```tsx
import { Grid } from "@studio-baeks/studio-ui";

<Grid columns={3} gap="lg">
  <StatCard label="Users" value="1,234" />
  <StatCard label="Revenue" value="$5.6K" />
  <StatCard label="Churn" value="0.4%" />
</Grid>
```

---

## When to use

- **N column 같은 너비** — `columns={3}` 처럼 정수로 균등 분할 (`repeat(N, minmax(0, 1fr))`).
- **비대칭 column** — `columns="auto 1fr"` 처럼 CSS Grid 문자열 그대로.
- **라벨/입력 정렬** — `columns="auto 1fr"` 로 라벨 폭이 자동, 입력이 남은 공간.
- **viewport 별 column 수 변경** — `columns={{ mobile: 1, tablet: 2, desktop: 4 }}`.

## When not to use

- *한 줄 가로* 면 [`Inline`](./inline.md) — Grid 로 한 줄을 만들 필요 없음.
- *한 줄 세로* 면 [`Stack`](./stack.md).
- *컬럼이 wrap 되어도 정렬이 필요 없으면* `<Inline wrap>` 으로 충분 — Grid 는 *정렬* 이 핵심.
- *데이터 표* 면 [`Table`](../components/table.md) · [`DataTable`](../components/data-table.md) — 의미 마크업 (`<table>`) 이 필요.

---

## Props

| Prop | Type | Description |
|---|---|---|
| `columns` | `ResponsiveValue<number \| string>` | number → `repeat(N, minmax(0, 1fr))`. string 은 grid-template-columns 에 그대로 (`"auto 1fr"`, `"1fr 2fr"`) |
| `rows` | `ResponsiveValue<number \| string>` | column 과 같은 규칙. 보통 column 만 다룬다 |
| `rowGap` | `ResponsiveValue<ShapeSizes>` | 행 간격. `gap` 보다 우선 |
| `columnGap` | `ResponsiveValue<ShapeSizes>` | 열 간격. `gap` 보다 우선 |

추가로 [`Box`](./box.md) 의 모든 prop (Color · Shape · Layout · `as` · `ref` · native attr) 을 상속한다. Box 의 `gap` 은 rowGap 과 columnGap 을 *동시에* 설정 — 축별로 다르게 주려면 `rowGap` · `columnGap` 을 명시.

`columns · rows · rowGap · columnGap` 모두 forward 되지 않는다 — Grid 의 display-mode 권한.

### 자식의 column span

자식이 여러 column 을 차지하려면 자식에 `colSpan` 을 준다 ([Box](./box.md) 의 Layout prop).

```tsx
<Grid columns={4} gap="md">
  <Box colSpan={2} color="elevated" padding="md">2 column 차지</Box>
  <Box color="canvas" padding="md">1</Box>
  <Box color="canvas" padding="md">1</Box>
</Grid>
```

---

## Examples

### Equal columns

```tsx
<Grid columns={3} gap="md">
  <Card>1</Card>
  <Card>2</Card>
  <Card>3</Card>
</Grid>
```

### Label / input

```tsx
<Grid columns="auto 1fr" gap="md" align="center">
  <Label htmlFor="name">이름</Label>
  <Field id="name" />
  <Label htmlFor="email">이메일</Label>
  <Field id="email" />
</Grid>
```

라벨과 입력은 `htmlFor` / `id` 로 명시 연결한다 — 시각 인접만으로는 스크린리더가 관계를 모른다.

### Responsive columns

```tsx
<Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="lg">
  {items.map((item) => <Card key={item.id}>{item.title}</Card>)}
</Grid>
```

### Asymmetric gap

```tsx
<Grid columns={3} rowGap="xl" columnGap="md">
  …
</Grid>
```

행은 넓고 열은 좁은 격자.

### colSpan (자식이 여러 column)

```tsx
<Grid columns={3} gap="md">
  <Box colSpan={2} color="elevated" padding="lg">메인</Box>
  <Box color="subtle" padding="lg">사이드</Box>
</Grid>
```

---

## Composition rules

- **Box 상속** — Grid 의 시각 prop 은 [`Box`](./box.md) 와 동일.
- **자식 span 은 `colSpan`** — Grid 가 자식에 부여하는 것이 아니라 *자식 자신* 이 [`Box`](./box.md) 의 Layout prop `colSpan` 으로 받는다.
- **`gap` vs `rowGap`/`columnGap`** — `gap` (Box) 은 두 축 동시 설정. 비대칭이 필요할 때만 `rowGap` · `columnGap` 명시.
- **표가 아니다** — Grid 는 시각 정렬용. 데이터 의미 (`<table>` · `<th>` · `<td>`) 가 필요하면 [`Table`](../components/table.md).

---

## Accessibility

- DOM 순서 = 읽기 / focus 순서. CSS Grid 의 `order` · `grid-row-start` 같은 시각 reorder 는 지원하지 않는다.
- 라벨/입력 grid 에서 `<Label htmlFor>` 와 `<Field id>` 를 반드시 연결한다 — 위 예시 참고.

---

## Related

- [`Stack`](./stack.md) — 1 차원 세로
- [`Inline`](./inline.md) — 1 차원 가로
- [`Box`](./box.md) — base · `colSpan` 의 정의 위치
- [`Table`](../components/table.md) — 데이터 표 (의미 마크업)

## See also

- [Layout foundation](../../foundations/layout.md) — grid · `colSpan` 어휘
- [Shape foundation](../../foundations/shape.md) — `gap` ladder
- [Responsive foundation](../../foundations/responsive.md) — viewport 별 column 수
