---
title: Checkbox
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Checkbox

다중 선택 가능한 폼 입력. atom intrinsic 16px 정사각 (`size` prop 없음 — ShapeSizes ladder 의 예외 중 하나). children 으로 인라인 라벨을 받거나 외부 `Label` 과 `aria-labelledby` 로 연결한다.

```tsx
import { Checkbox } from "@studio-baeks/studio-ui";

<Checkbox defaultChecked>이용 약관에 동의합니다</Checkbox>
```

---

## When to use

- *다중 선택* — 여러 항목에서 0개 이상 고를 수 있는 경우.
- 폼에서 boolean 값으로 제출되는 입력 (약관 동의 · 옵션 활성화 등).
- 같은 그룹의 여러 옵션을 한 번에 다루려면 molecule [`CheckboxGroup`](../molecules/checkbox-group.md) 가 합성을 대신한다.

## When not to use

- *단일 boolean 토글* (설정의 on/off) 이라면 [`Switch`](./switch.md) — 시각적으로 더 명확.
- 여러 옵션 중 *하나* 만 골라야 한다면 [`Radio`](./radio.md) (또는 molecule [`RadioGroup`](../molecules/radio-group.md)).
- 인라인 *filter 토글* 이라면 [`Chip`](./chip.md) (`active` prop).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | — | controlled 값 |
| `defaultChecked` | `boolean` | — | uncontrolled 초기값 |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | — | 변경 이벤트 |
| `disabled` | `boolean` | — | 비활성 상태 |
| `name` | `string` | — | 폼 필드명 |
| `value` | `string` | — | 폼 값 |
| `id` | `string` | auto | `useId()` fallback. 외부 Label `htmlFor` 연결용 |
| `children` | `ReactNode` | — | 인라인 라벨 (있으면 클릭으로 toggle) |
| `aria-label` · `aria-labelledby` · `aria-describedby` | `string` | — | 외부 라벨 사용 시 accessible name 연결 |
| `ref` | `Ref<HTMLInputElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

`color · variant · status · size` 같은 5축 prop 은 없다. Checkbox 는 시스템에서 *단일 정체성* (16px primary tonal box) 로 고정된다.

---

## Examples

### Basic

```tsx
<Checkbox>옵션 A</Checkbox>
<Checkbox defaultChecked>옵션 B (체크됨)</Checkbox>
<Checkbox disabled>비활성</Checkbox>
```

### Controlled

```tsx
const [agreed, setAgreed] = useState(false);

<Checkbox
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
>
  이용 약관에 동의합니다
</Checkbox>
```

### 외부 라벨 (molecule TextField 패턴)

```tsx
<Stack direction="row" gap="xs">
  <Checkbox id="news" aria-describedby="news-help" />
  <Stack gap="3xs">
    <Label htmlFor="news">뉴스레터 구독</Label>
    <HelperText id="news-help">매주 화요일 발송됩니다</HelperText>
  </Stack>
</Stack>
```

### 그룹

```tsx
<CheckboxGroup label="알림 설정" value={["email"]} onChange={setSelected}>
  <Checkbox value="email">이메일</Checkbox>
  <Checkbox value="sms">SMS</Checkbox>
  <Checkbox value="push">푸시</Checkbox>
</CheckboxGroup>
```

---

## Composition rules

- **Raw HTML 1회** — Checkbox 는 자기 root `<label>` 만 직접 렌더한다 (label 안 input + 시각용 box span).
- **다중 선택은 CheckboxGroup** — 여러 Checkbox 의 값 관리는 molecule [`CheckboxGroup`](../molecules/checkbox-group.md) 가 한다.
- **5축 prop 없음** — Checkbox 의 색 · 사이즈는 시스템 고정.

---

## Accessibility

- 네이티브 `<input type="checkbox">` element — 키보드 포커스 · Space 토글 자동.
- `children` 라벨이 있으면 `<label>` wrapper 가 클릭 영역을 확장한다.
- 외부 라벨 사용 시 `aria-label` 또는 `aria-labelledby` 로 연결.
- 에러 · 헬퍼는 `aria-describedby` 로 [`HelperText`](./helper-text.md) 의 `id` 와 연결.

---

## Related

- [`Switch`](./switch.md) — 단일 boolean 토글
- [`Radio`](./radio.md) — 다중 옵션 중 하나
- [`Chip`](./chip.md) — 인라인 filter 토글
- [`CheckboxGroup`](../molecules/checkbox-group.md) — 그룹 합성

## See also

- [Accessibility foundation](../../foundations/accessibility.md) — 폼 입력 a11y
- [Shape foundation](../../foundations/shape.md) — atom intrinsic 사이즈 예외
