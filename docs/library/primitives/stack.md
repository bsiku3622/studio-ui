---
title: Stack
section: Component Library / Primitives
layer: primitive
category: layout
status: stable
---

# Stack

자식을 세로로 쌓는 flex 컨테이너. [`Box`](./box.md) 의 모든 Color · Shape · Layout prop 을 그대로 상속하고, 자기 정체성으로 `align · justify · wrap` 만 더한다. 카드 항목 · 폼 필드 · 본문 단락처럼 *읽기 방향 외 축* 으로 쌓이는 모든 경우의 기본 선택이다.

```tsx
import { Stack } from "@studio-baeks/studio-ui";

<Stack gap="md">
  <Text variant="h2">제목</Text>
  <Text>본문 한 줄.</Text>
  <Text>본문 두 줄.</Text>
</Stack>
```

---

## When to use

- **세로로 쌓이는 모든 묶음** — 폼 필드 · 카드 본문 · 본문 단락 · 사이드바 항목.
- `gap` 으로 항목 간격을 토큰으로만 제어해야 할 때 — margin 으로 흩뿌리는 대신 부모가 한 곳에서 결정.
- 정렬이 시스템 어휘 (`start · center · end · stretch`) 안에 들어가는 경우.

## When not to use

- *가로 한 줄* 이면 [`Inline`](./inline.md). `Stack direction="row"` 같은 API 는 없다 — Inline 이 그 역할이다.
- *2 차원 격자* (라벨/입력 column · 카드 grid) 면 [`Grid`](./grid.md). Stack 으로 grid 를 흉내내지 말 것.
- *컨테이너 시각만* 필요하고 자식 배치는 의미 없으면 [`Box`](./box.md). flex 컨텍스트를 만들 필요 없음.
- *글자 한 덩어리* 면 [`Text`](./text.md) — 단락 안의 줄바꿈은 typography 의 line-height 가 담당.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `ResponsiveValue<"start" \| "center" \| "end" \| "stretch">` | — | 가로 정렬 (cross-axis) |
| `justify` | `ResponsiveValue<"start" \| "center" \| "end" \| "between" \| "around" \| "evenly">` | — | 세로 정렬 (main-axis) |
| `wrap` | `ResponsiveValue<boolean>` | `false` | 넘치면 다음 줄로 |

추가로 [`Box`](./box.md) 의 모든 prop (Color · Shape · Layout · `as` · `ref` · native attr) 을 상속한다. `gap` 은 Box 의 Shape prop — Stack 만의 것이 아님.

`align · justify · wrap` 은 Stack 의 *display-mode 권한* 이므로 forward 되지 않는다. 자식이 받는 것이 아니라 Stack 자기가 결정한다.

---

## Examples

### Basic

```tsx
<Stack gap="md">
  <Text variant="h2">제목</Text>
  <Text>본문.</Text>
</Stack>
```

### Form column

```tsx
<Stack gap="lg" align="stretch">
  <TextField label="이름" />
  <TextField label="이메일" />
  <Button>저장</Button>
</Stack>
```

`align="stretch"` 로 자식 너비를 부모에 맞춘다. 폼 필드처럼 모두 같은 너비여야 할 때 표준.

### Center stack

```tsx
<Stack gap="sm" align="center">
  <Avatar src="/me.jpg" size="lg" />
  <Text variant="h3">이름</Text>
  <Text muted>역할</Text>
</Stack>
```

### Justify between (full-height)

```tsx
<Stack height="full" justify="between" padding="lg">
  <Text variant="h2">상단</Text>
  <Inline gap="sm">
    <Button variant="outline">취소</Button>
    <Button>확인</Button>
  </Inline>
</Stack>
```

### Responsive gap

```tsx
<Stack gap={{ mobile: "sm", desktop: "lg" }}>
  …
</Stack>
```

### Layout forward (Stack 도 layout prop 을 받음)

```tsx
<Inline gap="md">
  <Stack grow gap="sm">…</Stack>
  <Stack gap="sm">…</Stack>
</Inline>
```

Stack 이 flex item 으로 들어갈 때 `grow · selfAlign` 으로 자기 자리를 결정한다.

---

## Composition rules

- **Box 상속** — Stack 의 모든 시각 (color · padding · radius · width · position) 은 [`Box`](./box.md) 와 동일하다. 별도 어휘를 만들지 않는다.
- **`gap` 만 사용** — 자식 간격은 부모 Stack 의 `gap` 으로만 제어. 자식에 margin 을 뿌리지 말 것 (절대 규칙 4 — 시스템 우회 금지).
- **`direction="row"` 없음** — 가로면 [`Inline`](./inline.md) 을 쓴다. API 가 일부러 분리됐다 — 의도가 컴포넌트 이름에 드러난다.
- **자식 정렬은 자식이** — Stack 의 `align` 은 *모든* 자식 공통 정렬이다. 한 항목만 다르게 정렬하려면 그 자식에 `selfAlign` 을 준다.

---

## Accessibility

- Stack 은 의미 태그가 아니다 (`as` 기본 `"div"`). 의미가 필요하면 `as="section"` 같은 식으로 명시한다.
- DOM 순서가 곧 키보드 focus 순서다. 시각 정렬을 위한 역순 배치는 피한다.

---

## Related

- [`Inline`](./inline.md) — 가로 짝
- [`Grid`](./grid.md) — 2 차원 격자
- [`Box`](./box.md) — base (시각 prop 의 정의 위치)
- [`Spacer`](../atoms/spacer.md) — Stack/Inline 안에서 빈 공간 채우는 utility Atom

## See also

- [Layout foundation](../../foundations/layout.md) — flex/grid 어휘
- [Shape foundation](../../foundations/shape.md) — `gap` ladder
- [Responsive foundation](../../foundations/responsive.md) — `align · justify · wrap` 의 viewport 별 값
