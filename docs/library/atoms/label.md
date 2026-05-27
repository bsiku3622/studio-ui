---
title: Label
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Label

폼 라벨. 네이티브 `<label>` element 위에 caption text variant + medium weight + 시스템 전경색을 입힌다. `required` 가 `true` 면 라벨 뒤에 `*` 표식이 붙는다 (terracotta — 시각적으로 약하지만 의미가 명확).

```tsx
import { Label, Field } from "@studio-baeks/studio-ui";

<Label htmlFor="email" required>이메일</Label>
<Field id="email" type="email" />
```

---

## When to use

- 단독 [`Field`](./field.md) · [`Textarea`](./textarea.md) · [`Checkbox`](./checkbox.md) 등의 외부 라벨로.
- molecule 합성 안에서 라벨 슬롯 — 보통 [`TextField`](../molecules/text-field.md) 가 알아서 합성하므로 직접 사용은 드물다.

## When not to use

- 라벨 · 헬퍼 · 에러를 함께 묶는 일반적인 폼 필드라면 molecule [`TextField`](../molecules/text-field.md) 가 모든 합성을 대신한다. atom 직접 사용은 *molecule 으로 표현되지 않는 자리* (예: Switch 옆 외부 라벨, 인라인 라벨 그리드 등) 에 한정된다.
- 인라인 본문 텍스트라면 [`Text`](../primitives/text.md) (`variant="caption"`).
- 표시 전용 보조 텍스트라면 [`HelperText`](./helper-text.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `htmlFor` | `string` | — | 연결할 input 의 `id` |
| `required` | `boolean` | `false` | `*` 표식 표시 (terracotta) |
| `children` | `ReactNode` | — | 라벨 텍스트 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `LabelHTMLAttributes` (`onClick · aria-* · data-*` 등, `htmlFor` 별도 처리) 를 forward 한다.

5축 prop 은 없다 — Label 은 caption variant + medium weight 로 고정.

---

## Examples

### Basic

```tsx
<Label htmlFor="name">이름</Label>
<Field id="name" />
```

### Required

```tsx
<Label htmlFor="email" required>이메일</Label>
<Field id="email" type="email" required />
```

### molecule 안에서 (일반적인 경우)

```tsx
<TextField label="이름" required helperText="실명으로 입력해주세요" />
```

molecule 이 `Label` + `Field` + `HelperText` 를 합성한다.

### Stack 합성

```tsx
<Stack gap="3xs">
  <Label htmlFor="bio">자기소개</Label>
  <Textarea id="bio" rows={4} />
  <HelperText>200자 이내로 작성해주세요</HelperText>
</Stack>
```

---

## Composition rules

- **Raw HTML 1회** — Label 은 자기 root `<label>` 만 직접 렌더한다. `*` 표식은 시스템 소유 `<span>`.
- **molecule 우선** — 보통 [`TextField`](../molecules/text-field.md) · [`CheckboxGroup`](../molecules/checkbox-group.md) 등이 합성을 대신한다. atom 직접 사용은 *부속이 필요 없는 경우* 로 제한.
- **`htmlFor` 권장** — 라벨이 children 으로 input 을 감싸는 패턴 대신 `htmlFor` + 외부 input 패턴이 시스템 기본이다.

---

## Accessibility

- 네이티브 `<label>` element — `htmlFor` 가 input 의 클릭 영역을 확장한다.
- `*` 표식은 `aria-hidden="true"` — 시각적 표시만 담당. 실제 required 의미는 input 의 `required` 또는 `aria-required` 에서 온다.

---

## Related

- [`HelperText`](./helper-text.md) — 라벨 아래 보조 텍스트
- [`Field`](./field.md) · [`Textarea`](./textarea.md) · [`Checkbox`](./checkbox.md) — 라벨이 연결되는 입력
- [`TextField`](../molecules/text-field.md) — Label + Field + HelperText molecule

## See also

- [Shape foundation](../../foundations/shape.md) — caption text variant
- [Accessibility foundation](../../foundations/accessibility.md) — 라벨 연결 패턴
