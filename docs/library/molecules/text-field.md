---
title: TextField
section: Component Library / Molecules
layer: molecule
category: form
status: stable
---

# TextField

라벨 + 입력 + 헬퍼 텍스트의 묶음. 폼에서 텍스트 입력이 필요한 거의 모든 곳에서 쓰이는 단위. `multiline=true` 면 내부에 [`Field`](../atoms.md) 대신 [`Textarea`](../atoms.md) 를 렌더한다 — 라벨 + 헬퍼 패턴을 multiline 입력에도 그대로 적용하기 위한 단일 API.

```tsx
import { TextField } from "@studio-baeks/studio-ui";

<TextField
  label="이메일"
  placeholder="you@example.com"
  helper="로그인할 때 사용해요"
  required
/>
```

---

## When to use

- **폼의 텍스트 입력 거의 모든 자리** — 이름, 이메일, URL, 설명 같은 입력.
- 라벨 / required / 헬퍼 텍스트 / 에러 메시지가 같이 붙는 경우 (대부분).
- 짧은 한 줄 입력 (default) 과 여러 줄 입력 (`multiline`) 둘 다.

## When not to use

- **라벨 없이 *순수 input* 만 필요한 자리** (toolbar 안의 인라인 입력 등) 라면 [`Field`](../atoms.md) atom 을 직접 쓴다. 거의 드물다.
- **검색 전용** 이라면 [`SearchInput`](./search-input.md). 좌측 search icon · clear 버튼이 박혀있다.
- **숫자 단위 선택** 이라면 [`Slider`](../atoms.md).
- **선택형 입력** 이라면 [`Select`](../molecules.md) / [`MultiSelect`](../molecules.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | 상단 라벨. 있으면 `Label` atom 으로 렌더 + `htmlFor` 연결 |
| `helper` | `ReactNode` | — | 하단 헬퍼 텍스트. status 에 맞춰 색 자동 |
| `required` | `boolean` | `false` | Label 에 required 표시 |
| `multiline` | `boolean` | `false` | true → `Textarea`, false → `Field` 를 렌더 |
| `rows` | `number` | — | multiline 일 때 초기 행 수 |
| `autoResize` | `boolean` | — | multiline 일 때 컨텐츠에 맞춰 자동 확장 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | Field/Textarea + Helper 의 톤 일괄. `error` 면 `aria-invalid` 자동 |
| `id` | `string` | auto (`useId`) | input id. 미지정 시 자동 생성 + label htmlFor 연결 |
| `className` | `string` | — | wrapper Stack 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 [`FieldProps`](../atoms.md) (`color · variant · size · placeholder · value · onChange · disabled · leftIcon · rightIcon · type` 등) 와 `LayoutableProps` (wrapper Stack 에 적용) 를 forward.

> Layout prop 은 wrapper *Stack* 에 적용된다. 입력 자체가 아니라 *라벨+입력+헬퍼 묶음* 이 페이지 안 자기 위치를 결정.

---

## Examples

### Basic

```tsx
<TextField label="이름" placeholder="홍길동" />
```

### Required + helper

```tsx
<TextField
  label="이메일"
  required
  placeholder="you@example.com"
  helper="로그인 ID 로 사용돼요"
/>
```

### Status

```tsx
<TextField label="비밀번호" type="password" status="error" helper="8자 이상이어야 합니다" />
<TextField label="닉네임" status="success" helper="사용 가능한 닉네임이에요" />
```

### Multiline (Textarea)

```tsx
<TextField label="설명" multiline rows={4} placeholder="자기소개를 적어주세요" />
<TextField label="메모" multiline autoResize />
```

### Controlled

```tsx
const [v, setV] = useState("");

<TextField
  label="제목"
  value={v}
  onChange={(e) => setV(e.target.value)}
  helper={`${v.length}/80`}
/>;
```

### Size / icons / disabled

```tsx
<TextField label="검색어" size="sm" leftIcon={<Icon>…</Icon>} />
<TextField label="ID" disabled value="고정값" />
```

---

## Composition rules

- **Raw HTML 금지** — wrapper 는 `Stack`, 라벨 `Label`, 입력 `Field` 또는 `Textarea`, 헬퍼 `HelperText`. 모두 atom 합성.
- **multiline 브리지** — `Field` ↔ `Textarea` 는 *event target 만 다르다* (input vs textarea). color/variant/status/size/value/onChange 같은 prop 은 공유. TextField 는 단일 API 로 둘을 통합.
- **htmlFor 자동 연결** — `id` 미지정 시 `useId()` 로 생성해 Label htmlFor 와 Field id 가 자동 연결된다.

---

## Accessibility

- Label `htmlFor` ↔ Field `id` 자동 연결. label 클릭으로 input 포커스.
- `helper` 가 있으면 `aria-describedby` 로 input 에 연결됨.
- `status="error"` 면 `aria-invalid` 자동 부여. 다른 status (success · warning) 는 시각만 — invalid 가 아니라는 의미.
- `required` 는 Label 에 시각 표시 + `aria-required` 까지 일관.

---

## Related

- [`SearchInput`](./search-input.md) — 검색 전용
- [`RadioGroup`](./radio-group.md) · [`CheckboxGroup`](./checkbox-group.md) — 선택형 그룹
- [`Field` atom](../atoms.md) · [`Textarea` atom](../atoms.md) — 내부 입력

## See also

- [Shape foundation](../../foundations/shape.md) — Field/Textarea size ladder
- [Color foundation](../../foundations/color.md) — status × variant
- [Interaction foundation](../../foundations/interaction.md) — focus · disabled
- [`Label` atom](../atoms.md) · [`HelperText` atom](../atoms.md)
