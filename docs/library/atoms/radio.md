---
title: Radio
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Radio

여러 옵션 중 *하나* 만 선택하는 폼 입력. Checkbox 와 같은 16px intrinsic ladder 자리 (원형). [`RadioGroup`](../molecules/radio-group.md) context 안에서는 `checked · onChange · name · disabled` 가 context 로 덮인다. 단독 사용도 가능 — native `<input type="radio">` 의 `name` 그룹화가 그대로 작동.

```tsx
import { Radio, RadioGroup } from "@studio-baeks/studio-ui";

<RadioGroup value={plan} onChange={setPlan}>
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
</RadioGroup>
```

---

## When to use

- 여러 옵션 중 *정확히 하나* 만 골라야 하는 경우 (요금제 · 결제 방법 · 노출 범위 등).
- 보통 molecule [`RadioGroup`](../molecules/radio-group.md) 안에서 함께 쓴다 — context 가 상태 관리를 대신한다.

## When not to use

- 다중 선택이라면 [`Checkbox`](./checkbox.md).
- 단일 boolean 토글이라면 [`Switch`](./switch.md).
- 선택지가 많거나(7개 이상) 검색이 필요하면 molecule [`Select`](../molecules/select.md).
- 인라인 filter 토글이라면 [`Chip`](./chip.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | **필수.** 이 라디오의 값 |
| `checked` | `boolean` | — | controlled (단독 사용 시). RadioGroup 안에서는 무시됨 |
| `defaultChecked` | `boolean` | — | uncontrolled 초기값. RadioGroup 안에서는 무시됨 |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | — | 변경 이벤트. RadioGroup 안에서도 추가 실행됨 |
| `disabled` | `boolean` | — | 비활성. RadioGroup 의 `disabled` 와 OR 결합 |
| `name` | `string` | — | 폼 필드명. RadioGroup 안에서는 context name 으로 덮임 |
| `id` | `string` | auto | `useId()` fallback. 외부 Label `htmlFor` 연결용 |
| `children` | `ReactNode` | — | 인라인 라벨 |
| `aria-label` · `aria-labelledby` · `aria-describedby` | `string` | — | 외부 라벨 연결 |
| `ref` | `Ref<HTMLInputElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### RadioGroup 안에서 (권장)

```tsx
const [plan, setPlan] = useState("free");

<RadioGroup value={plan} onChange={setPlan} name="plan">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>
```

### 단독 사용 (legacy form)

```tsx
<form>
  <Radio name="plan" value="free" defaultChecked>Free</Radio>
  <Radio name="plan" value="pro">Pro</Radio>
</form>
```

### 외부 라벨

```tsx
<Stack direction="row" gap="xs">
  <Radio value="email" id="r-email" aria-describedby="r-email-help" />
  <Stack gap="3xs">
    <Label htmlFor="r-email">이메일</Label>
    <HelperText id="r-email-help">주중 응답이 빠릅니다</HelperText>
  </Stack>
</Stack>
```

---

## Composition rules

- **Raw HTML 1회** — Radio 는 자기 root `<label>` 만 직접 렌더한다 (label 안 input + 시각용 box span + dot span).
- **RadioGroup 우선** — 여러 옵션을 다룰 때는 molecule [`RadioGroup`](../molecules/radio-group.md) 의 `value · onChange` 로 단일 진실 소스를 둔다.
- **`value` 는 필수** — 그룹 안에서 식별 가능한 키 역할.

---

## Accessibility

- 네이티브 `<input type="radio">` — 같은 `name` 의 라디오 사이에서 화살표 키 이동이 자동.
- RadioGroup 안에서는 context 가 `name` 을 자동 부여한다.
- 외부 라벨 사용 시 `aria-label` 또는 `aria-labelledby` 로 연결.

---

## Related

- [`Checkbox`](./checkbox.md) — 다중 선택
- [`Switch`](./switch.md) — 단일 boolean 토글
- [`RadioGroup`](../molecules/radio-group.md) — 그룹 합성 (권장)
- [`Select`](../molecules/select.md) — 선택지가 많을 때

## See also

- [Accessibility foundation](../../foundations/accessibility.md) — 폼 입력 a11y
- [Shape foundation](../../foundations/shape.md) — atom intrinsic 사이즈 예외
