---
title: Inline
section: Component Library / Primitives
layer: primitive
category: layout
status: stable
---

# Inline

자식을 가로로 배치하는 flex 컨테이너. [`Stack`](./stack.md) 의 가로 짝이다. 버튼 묶음 · 아이콘 + 라벨 · 헤더 좌우처럼 *읽기 방향* 으로 늘어서는 모든 경우의 기본 선택.

```tsx
import { Inline } from "@studio-baeks/studio-ui";

<Inline gap="sm">
  <Icon><path d="…" /></Icon>
  <Text>라벨</Text>
</Inline>
```

`align` 기본이 `"center"` 인 것은 의도다 — 텍스트와 아이콘의 세로 중앙 정렬이 가장 흔하기 때문.

---

## When to use

- **버튼 묶음** — `<Inline gap="sm"><Button>...</Button><Button>...</Button></Inline>`.
- **아이콘 + 라벨** — 같은 baseline 위 정렬이 자연스러운 경우.
- **헤더 좌우** — `<Spacer />` 와 함께 양쪽 끝으로 밀어내는 패턴.
- **다른 크기의 텍스트 baseline 정렬** — `align="baseline"` 은 Inline 만 가진다.

## When not to use

- *세로* 면 [`Stack`](./stack.md). API 가 일부러 둘로 나뉘어 있다.
- *격자 정렬* (column 너비 맞추기) 이면 [`Grid`](./grid.md). flex 의 wrap 만으로는 column 이 정렬되지 않는다.
- *단순 컨테이너* 면 [`Box`](./box.md) — flex 컨텍스트가 필요 없으면 만들지 않는다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `ResponsiveValue<"start" \| "center" \| "end" \| "stretch" \| "baseline">` | `"center"` | 세로 정렬 (cross-axis). `baseline` 은 Inline 전용 |
| `justify` | `ResponsiveValue<"start" \| "center" \| "end" \| "between" \| "around" \| "evenly">` | — | 가로 정렬 (main-axis) |
| `wrap` | `ResponsiveValue<boolean>` | `false` | 넘치면 다음 줄로 |

추가로 [`Box`](./box.md) 의 모든 prop (Color · Shape · Layout · `as` · `ref` · native attr) 을 상속한다. `gap` 은 Box 의 Shape prop.

`align · justify · wrap` 은 Inline 의 *display-mode 권한* — forward 되지 않는다.

---

## Examples

### Button group

```tsx
<Inline gap="sm">
  <Button>저장</Button>
  <Button variant="outline">취소</Button>
</Inline>
```

### Icon + label

```tsx
<Inline gap="xs">
  <Icon><path d="…" /></Icon>
  <Text>설정</Text>
</Inline>
```

### Header (좌우 분리)

```tsx
<Inline gap="sm">
  <Text variant="h3">제목</Text>
  <Spacer />
  <Button variant="ghost">설정</Button>
</Inline>
```

`Spacer` 는 빈 공간을 채우는 utility Atom — flex margin 보다 정렬이 안정적이다.

### Baseline (큰 숫자 + 작은 단위)

```tsx
<Inline gap="xs" align="baseline">
  <Text variant="display">42</Text>
  <Text variant="caption" muted>건</Text>
</Inline>
```

### Wrap (Tag 묶음)

```tsx
<Inline gap="xs" wrap>
  {tags.map((t) => <Tag key={t}>{t}</Tag>)}
</Inline>
```

### Responsive (모바일은 세로로)

```tsx
<Inline gap="sm" wrap={{ mobile: true, desktop: false }}>
  <Button grow>저장</Button>
  <Button grow variant="outline">취소</Button>
</Inline>
```

---

## Composition rules

- **Box 상속** — Inline 의 시각 prop 은 [`Box`](./box.md) 와 동일.
- **`gap` 만 사용** — 자식 margin 으로 간격을 만들지 않는다 (절대 규칙 4).
- **`Spacer` 로 빈 공간** — `justify="between"` 도 좋지만 *명시적* 으로 빈 곳을 표시하려면 [`Spacer`](../atoms/spacer.md).
- **자식 인터랙티브 요소는 atom** — `<Inline>` 안의 클릭 요소는 [`Button`](../atoms/button.md) · [`Link`](../atoms/link.md) · [`IconButton`](../atoms/icon-button.md) 으로. raw `<button>` 금지 (절대 규칙 3).

---

## Accessibility

- DOM 순서 = 키보드 focus 순서. `justify="end"` 같은 시각 정렬이 focus 흐름을 바꾸지 않는다 — 시각 순서가 논리 순서와 다르게 보이도록 reverse 하지 말 것.
- 아이콘만 들어가는 Inline 자식은 `aria-label` 또는 시각 텍스트가 필요하다 — [`IconButton`](../atoms/icon-button.md) 의 a11y 가이드를 따른다.

---

## Related

- [`Stack`](./stack.md) — 세로 짝
- [`Grid`](./grid.md) — 2 차원 격자
- [`Box`](./box.md) — base
- [`Spacer`](../atoms/spacer.md) — 빈 공간 채우는 atom

## See also

- [Layout foundation](../../foundations/layout.md) — flex 어휘
- [Shape foundation](../../foundations/shape.md) — `gap` ladder
- [Responsive foundation](../../foundations/responsive.md) — viewport 별 `wrap` 토글
