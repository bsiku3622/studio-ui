---
title: HelperText
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# HelperText

폼 입력 아래 보조 텍스트. caption text variant 위에 `status` 색을 입힌다. `id` 를 노출해 [`Field`](./field.md) 의 `aria-describedby` 와 연결할 수 있도록 한다 — molecule [`TextField`](../molecules/text-field.md) 가 이 연결을 자동으로 한다.

```tsx
import { HelperText } from "@studio-baeks/studio-ui";

<HelperText status="error" id="email-help">유효하지 않은 형식입니다</HelperText>
```

---

## When to use

- 폼 입력의 보조 설명 — 형식 안내 · 글자 수 · 에러 메시지.
- molecule [`TextField`](../molecules/text-field.md) 의 `helperText` · `errorText` slot 에 자동으로 들어간다 — 직접 합성은 *molecule 으로 표현되지 않는 자리* 에 한정.

## When not to use

- 라벨이라면 [`Label`](./label.md).
- 본문 텍스트라면 [`Text`](../primitives/text.md) (`variant="caption"` 또는 `body`).
- 상태 알림 배너라면 molecule [`AlertBanner`](../molecules/alert-banner.md).
- 임시 알림이라면 molecule [`Toast`](../molecules/toast.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | 색 결정 |
| `id` | `string` | — | input 의 `aria-describedby` 와 연결용 |
| `children` | `ReactNode` | — | 텍스트 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

`color · variant · size` 같은 5축 prop 은 없다 — caption variant 와 status 색으로 고정.

---

## Examples

### Basic

```tsx
<HelperText>형식: 010-1234-5678</HelperText>
```

### Status

```tsx
<HelperText status="error">유효하지 않은 형식입니다</HelperText>
<HelperText status="warning">곧 만료됩니다</HelperText>
<HelperText status="success">사용 가능한 ID 입니다</HelperText>
<HelperText status="info">팀원과 공유됩니다</HelperText>
```

### Field 와 연결

```tsx
<Stack gap="3xs">
  <Label htmlFor="email">이메일</Label>
  <Field
    id="email"
    type="email"
    status="error"
    aria-describedby="email-help"
  />
  <HelperText id="email-help" status="error">
    유효하지 않은 형식입니다
  </HelperText>
</Stack>
```

### molecule 안에서 (일반적인 경우)

```tsx
<TextField
  label="이메일"
  status="error"
  errorText="유효하지 않은 형식입니다"
/>
```

molecule 이 `id` 생성 + `aria-describedby` 연결을 자동으로 한다.

---

## Composition rules

- **Raw HTML 1회** — HelperText 는 자기 root `<span>` 만 직접 렌더한다.
- **molecule 우선** — [`TextField`](../molecules/text-field.md) 가 `helperText` · `errorText` slot 으로 합성을 대신한다.
- **`id` 노출** — molecule 합성이 필요 없을 때 직접 `aria-describedby` 와 연결할 수 있도록 `id` 를 받는다.

---

## Accessibility

- input 의 `aria-describedby` 가 HelperText 의 `id` 를 가리키면 스크린리더가 입력 시 함께 읽는다.
- `status="error"` 는 색만 바꾼다 — 실제 에러 의미는 input 의 `aria-invalid="true"` 가 책임진다 ([`TextField`](../molecules/text-field.md) 가 자동 처리).

---

## Related

- [`Label`](./label.md) — 라벨
- [`Field`](./field.md) · [`Textarea`](./textarea.md) — 연결되는 입력
- [`TextField`](../molecules/text-field.md) — Label + Field + HelperText molecule
- [`AlertBanner`](../molecules/alert-banner.md) — 상태 알림 배너

## See also

- [Color foundation](../../foundations/color.md) — status 색 정의
- [Accessibility foundation](../../foundations/accessibility.md) — `aria-describedby` 패턴
