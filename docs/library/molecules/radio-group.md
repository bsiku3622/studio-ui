---
title: RadioGroup
section: Component Library / Molecules
layer: molecule
category: form
status: stable
---

# RadioGroup

[`Radio`](../atoms.md) atom 들을 묶는 단일 선택 그룹. children 으로 `<Radio>` 를 넘기고, context 로 `name · checked · onChange · disabled` 가 자동 전파된다. controlled / uncontrolled 둘 다.

```tsx
import { RadioGroup, Radio } from "@studio-baeks/studio-ui";

<RadioGroup name="plan" label="플랜" defaultValue="pro">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>
```

---

## When to use

- **여러 선택지 중 *하나* 만 골라야 하는 경우** — 플랜 선택, 결제 방법, 정렬 기준.
- 옵션이 3~5개 정도로 *한눈에 보여야* 할 때. 더 많아지면 [`Select`](../molecules.md) 가 적합.
- Radio 자식을 직접 컴포지션하고 싶을 때 (라벨 안에 아이콘이나 부가 설명 추가 등).

## When not to use

- **여러 개 선택** 이면 [`CheckboxGroup`](./checkbox-group.md).
- 옵션이 많거나 검색이 필요하면 [`Select`](../molecules.md).
- *boolean 토글 하나* 이면 [`Switch`](../atoms.md) atom.
- 색이나 아이콘 스와치 선택이라면 [`DotButton`](../atoms.md) atom.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | auto (`useId`) | 네이티브 radio name. 같은 그룹의 단일 선택을 보장 |
| `value` | `string` | — | controlled 현재 값 |
| `defaultValue` | `string` | — | uncontrolled 초기 값 |
| `onValueChange` | `(value: string) => void` | — | 선택 변경 콜백 |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | 배치 방향. horizontal → `Inline`, vertical → `Stack` |
| `disabled` | `boolean` | `false` | 그룹 전체 disable |
| `required` | `boolean` | — | `aria-required` 부여 + Label 표시 |
| `label` | `ReactNode` | — | 그룹 상단 라벨 |
| `id` | `string` | auto (`useId`) | 그룹 id |
| `children` | `ReactNode` | — | `<Radio value="...">` 자식 |
| `className` | `string` | — | wrapper Stack 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (wrapper Stack 에 적용) 를 forward.

---

## Examples

### Uncontrolled

```tsx
<RadioGroup name="plan" defaultValue="pro" label="플랜">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>
```

### Controlled

```tsx
const [plan, setPlan] = useState("pro");

<RadioGroup name="plan" value={plan} onValueChange={setPlan} label="플랜">
  <Radio value="free">Free</Radio>
  <Radio value="pro">Pro</Radio>
  <Radio value="team">Team</Radio>
</RadioGroup>;
```

### Horizontal

```tsx
<RadioGroup name="sort" orientation="horizontal" label="정렬" defaultValue="recent">
  <Radio value="recent">최신순</Radio>
  <Radio value="popular">인기순</Radio>
  <Radio value="alpha">가나다순</Radio>
</RadioGroup>
```

### Disabled / required

```tsx
<RadioGroup name="x" disabled label="비활성">
  <Radio value="a">A</Radio>
  <Radio value="b">B</Radio>
</RadioGroup>

<RadioGroup name="y" required label="필수 선택">
  <Radio value="a">A</Radio>
  <Radio value="b">B</Radio>
</RadioGroup>
```

### Radio 합성

```tsx
<RadioGroup name="plan" label="플랜">
  <Radio value="pro">
    <Stack gap="xs">
      <Text weight="semibold">Pro</Text>
      <Text variant="caption" muted>월 ₩9,900</Text>
    </Stack>
  </Radio>
</RadioGroup>
```

children 자리에는 단순 텍스트뿐 아니라 임의의 노드를 넣을 수 있다.

---

## Composition rules

- **Raw HTML 금지** — wrapper 는 `Stack`, 그룹 자체는 `Stack` (vertical) 또는 `Inline` (horizontal), 자식은 `Radio` atom.
- **context 로 동기화** — `Radio` 자식은 `RadioGroupContext` 에서 `name · value · onChange · disabled` 를 받는다. 직접 prop 으로 넘길 필요 없음.
- **단일 선택 보장** — 네이티브 `name` 이 같은 그룹의 단일성을 OS 차원에서 보장.

---

## Accessibility

- 그룹 컨테이너에 `role="radiogroup"` + `aria-orientation` 부여.
- `label` 이 있으면 별도 `Label` atom 으로 렌더되고 `aria-labelledby` 로 연결됨.
- `required` → `aria-required="true"`.
- 키보드: 그룹 안에서 ↑/↓ (vertical) 또는 ←/→ (horizontal) 로 이동 (네이티브 radio 동작).

---

## Related

- [`CheckboxGroup`](./checkbox-group.md) — multi 짝
- [`Select`](../molecules.md) — 옵션이 많을 때
- [`Switch`](../atoms.md) — boolean 토글
- [`Radio` atom](../atoms.md) — 자식 단위

## See also

- [Shape foundation](../../foundations/shape.md) — gap ladder
- [Interaction foundation](../../foundations/interaction.md) — focus · disabled
- [`Label` atom](../atoms.md)
