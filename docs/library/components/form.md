---
title: Form
section: Component Library / Components
layer: component
category: form
status: stable
---

# Form

native `<form>` 위의 얇은 wrapper + `Form.Field` 컴파운드. submit 시 `FormData` 를 `FormValues = Record<string, string | string[]>` 로 자동 추출해 `onSubmit` 콜백에 넘긴다. 상태 / 검증 엔진은 의도적으로 제외했다 — 검증은 호출자가 `status="error"` + helper 텍스트로 표현한다.

```tsx
import { Form, Field, Button } from "@studio-baeks/studio-ui";

<Form onSubmit={(values) => save(values)}>
  <Form.Field label="Email" required>
    <Field name="email" type="email" />
  </Form.Field>
  <Button type="submit">Save</Button>
</Form>
```

---

## When to use

- **여러 필드를 묶어 한 번에 submit 하는 경우** — 가입, 설정 저장, 결제 정보.
- 외부 상태 관리 없이 *단순한 폼* 을 짤 때. native FormData 추출로 `useState` 없이도 동작.
- 필드마다 label · helper · status 묶음을 균일하게 표현하고 싶을 때 (`Form.Field`).

## When not to use

- **단일 필드** 라면 [`Field`](../atoms/field.md) 또는 [`TextField`](../molecules/text-field.md) 만으로 충분. Form 까지 갈 필요 없다.
- **즉시 반영되는 필터 패널** 이라면 [`FilterPanel`](./filter-panel.md). Form 의 submit 모델과 다르다.
- **복잡한 검증 · 비동기 의존 필드 · multi-step 위저드** 라면 시스템 밖 폼 라이브러리 (react-hook-form 등) 를 함께 쓰는 게 합리적. Form 은 *얇은* 자리만 차지한다.
- 코드 표시처럼 입력이 아닌 경우라면 [`CodeBlock`](./code-block.md) 등 다른 component.

---

## Props

### `Form` (root)

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSubmit` | `(values: FormValues, e: FormEvent) => void` | — | submit 시 호출. FormData → `Record<string, string \| string[]>` 자동 추출. 같은 name 이 여러 번이면 배열로 묶임. 콜백이 있으면 시스템이 `e.preventDefault()` 자동 호출 |
| `children` | `ReactNode` | — | 폼 내용 (필드 + submit 버튼 등) |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 + native `FormHTMLAttributes` (`action · method · noValidate · onChange` 등, `onSubmit · color` 제외) forward.

### `Form.Field`

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | 위쪽 [`Label`](../atoms/label.md). 생략하면 라벨 행 미렌더 |
| `helper` | `ReactNode` | — | 아래쪽 [`HelperText`](../atoms/helper-text.md). 검증 메시지 자리 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | — | HelperText 의 status. 검증 실패는 `"error"` 로 표현 |
| `required` | `boolean` | `false` | Label 의 required marker 표시 |
| `htmlFor` | `string` | `useId()` | Label 의 `htmlFor` 와 control 의 `id` 연결. 생략 시 자동 생성된 id 사용 (호출자가 control 의 `id` 를 직접 부여하면 그것을 그대로 두고 `htmlFor` 만 일치시키면 됨) |
| `children` | `ReactNode` | — | 단일 control. `Field` · `Checkbox` · `Switch` · `Select` · `Slider` 등 자유 |
| `className`, `style` | — | — | wrapper 패스스루 |

추가로 `LayoutableProps` 전부 forward.

---

## Examples

### Basic

```tsx
<Form onSubmit={(values) => console.log(values)}>
  <Form.Field label="Name" required>
    <Field name="name" />
  </Form.Field>
  <Form.Field label="Email" helper="회사 이메일을 사용해주세요">
    <Field name="email" type="email" />
  </Form.Field>
  <Button type="submit">Save</Button>
</Form>
```

`onSubmit` 의 `values` 는 `{ name: "...", email: "..." }`.

### Validation feedback

```tsx
<Form.Field
  label="Password"
  status="error"
  helper="8자 이상이어야 합니다"
>
  <Field name="password" type="password" status="error" />
</Form.Field>
```

검증 실패는 *두 자리에 같은 status* 를 부여한다 — control 시각 (`Field status`) + 메시지 (`Form.Field status`).

### Multiple values (same name)

```tsx
<Form onSubmit={(v) => save(v.tags)}>
  <Form.Field label="Tags">
    <CheckboxGroup name="tags" options={tagOptions} value={tags} onChange={setTags} />
  </Form.Field>
  <Button type="submit">Save</Button>
</Form>
```

같은 `name="tags"` 가 여러 번 submit 되면 `values.tags` 는 `string[]` 로 들어온다.

### Mixed controls

```tsx
<Form onSubmit={save}>
  <Form.Field label="Notification">
    <Switch name="notify" />
  </Form.Field>
  <Form.Field label="Plan">
    <RadioGroup name="plan" options={planOptions} value={plan} onChange={setPlan} />
  </Form.Field>
  <Button type="submit">Save</Button>
</Form>
```

---

## Composition rules

- **Raw HTML 금지** — Form 은 `Box as="form"` 위의 wrapper 다. 내부에 raw `<input>` · `<label>` · `<select>` 를 직접 두지 않고 Atom / Molecule 로 합성.
- **submit 버튼은 명시적** — Button 은 default `type="button"` 이라 폼 안에 있어도 submit 동작 안 함. submit 트리거는 [`Button`](../atoms/button.md) 에 `type="submit"` 명시.
- **상태는 호출자 owner** — Form 자체는 값 / 검증을 *보관하지 않는다*. native FormData 로 한번에 추출하거나, 각 필드를 controlled 로 직접 관리.

---

## Accessibility

- `Form.Field` 가 Label ↔ control 의 `id`/`htmlFor` 연결을 자동 처리. control 에 별도 `id` 를 부여하지 않아도 보조 기술이 라벨을 인식.
- HelperText 는 status 에 따라 색 + 의미가 매핑된다 (`error` 는 빨강 + alert 톤). screen reader live region 이 필요하면 호출자가 `aria-live` 부여.
- submit 버튼은 native `<button type="submit">` 이므로 Enter 키 자동 동작.

---

## Related

- [`FilterPanel`](./filter-panel.md) — 검증 없는 즉시 commit 패널
- [`Modal`](./modal.md) — 폼을 다이얼로그로 띄울 때

## See also

- [`Field` atom](../atoms/field.md) — 단일 텍스트 입력 단위
- [`TextField` molecule](../molecules/text-field.md) — label + helper 까지 묶인 짧은 폼 단위
- [`Label` atom](../atoms/label.md) · [`HelperText` atom](../atoms/helper-text.md) — Form.Field 가 내부 사용
- [Interaction foundation](../../foundations/interaction.md) — `status` 의 의미
