---
title: CheckboxGroup
section: Component Library / Molecules
layer: molecule
category: form
status: stable
---

# CheckboxGroup

[`Checkbox`](../atoms.md) atom 의 다중 선택 그룹. `RadioGroup` 의 multi 짝이고, **options 데이터 기반**이다 (children 합성이 아님). controlled / uncontrolled 둘 다.

```tsx
import { CheckboxGroup } from "@studio-baeks/studio-ui";

<CheckboxGroup
  label="알림"
  defaultValue={["digest"]}
  options={[
    { value: "digest", label: "주간 다이제스트" },
    { value: "mentions", label: "멘션" },
    { value: "comments", label: "댓글" },
  ]}
/>
```

---

## When to use

- **여러 옵션 중 *여러 개* 를 동시에 고를 수 있을 때** — 알림 설정, 필터 면, 권한 부여.
- 옵션이 데이터 (배열) 로 명확히 정의돼 있을 때 — children 합성이 필요 없는 일반적인 폼.
- 0개 선택도 valid 인 경우.

## When not to use

- ***하나만* 선택해야 하면** [`RadioGroup`](./radio-group.md).
- 옵션이 많거나 검색이 필요하면 [`MultiSelect`](../molecules.md).
- *boolean 단일 토글* 이면 [`Checkbox`](../atoms.md) atom 하나만.
- 옵션마다 복잡한 시각 (아이콘 · 부가 설명) 이 필요하면 `RadioGroup` 처럼 children 합성이 가능한 패턴이 더 맞을 수 있다 (현재 CheckboxGroup 은 data-only).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `ReadonlyArray<CheckboxGroupOption>` | — | 옵션 배열 (`{ value, label, disabled? }`) |
| `value` | `string[]` | — | controlled 현재 선택값들 |
| `defaultValue` | `string[]` | `[]` | uncontrolled 초기 선택값들 |
| `onValueChange` | `(value: string[]) => void` | — | 선택 변경 콜백 |
| `name` | `string` | — | 자식 Checkbox 의 name attribute |
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | 배치 방향 |
| `disabled` | `boolean` | `false` | 그룹 전체 disable |
| `required` | `boolean` | — | Label 에 required 표시 |
| `label` | `ReactNode` | — | 그룹 상단 라벨 |
| `id` | `string` | auto (`useId`) | 그룹 id |
| `className` | `string` | — | wrapper Stack 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (wrapper Stack 에 적용) 를 forward.

`CheckboxGroupOption = { value: string; label: ReactNode; disabled?: boolean }`.

---

## Examples

### Uncontrolled

```tsx
<CheckboxGroup
  label="알림"
  defaultValue={["digest"]}
  options={[
    { value: "digest", label: "주간 다이제스트" },
    { value: "mentions", label: "멘션" },
    { value: "comments", label: "댓글" },
  ]}
/>
```

### Controlled

```tsx
const [v, setV] = useState<string[]>([]);

<CheckboxGroup
  label="권한"
  value={v}
  onValueChange={setV}
  options={[
    { value: "read", label: "읽기" },
    { value: "write", label: "쓰기" },
    { value: "admin", label: "관리자" },
  ]}
/>;
```

### Horizontal

```tsx
<CheckboxGroup
  label="요일"
  orientation="horizontal"
  options={[
    { value: "mon", label: "월" },
    { value: "tue", label: "화" },
    { value: "wed", label: "수" },
    { value: "thu", label: "목" },
    { value: "fri", label: "금" },
  ]}
/>
```

### 항목별 disabled

```tsx
<CheckboxGroup
  label="옵션"
  options={[
    { value: "a", label: "A" },
    { value: "b", label: "B", disabled: true },
    { value: "c", label: "C" },
  ]}
/>
```

특정 옵션만 disable. 그룹 전체 disable 은 `disabled` prop.

---

## Composition rules

- **Raw HTML 금지** — wrapper `Stack`, 그룹 `Stack` 또는 `Inline`, 각 옵션은 `Checkbox` atom + `Label` atom (그룹 라벨용).
- **data-driven** — children 으로 Checkbox 를 직접 받지 않는다. 옵션은 항상 `options` 배열로 전달.
- **toggle 로직 내장** — value 배열의 add/remove 는 컴포넌트가 처리. 소비자는 `onValueChange` 만 받는다.

---

## Accessibility

- 그룹 컨테이너에 `role="group"` + `aria-labelledby` (label 이 있을 때) 부여.
- 각 Checkbox 는 atom 단위에서 네이티브 input + label 연결.
- 키보드: 각 항목에서 Space 로 토글. Tab 으로 항목 간 이동 (네이티브).

---

## Related

- [`RadioGroup`](./radio-group.md) — 단일 선택 짝
- [`MultiSelect`](../molecules.md) — 옵션이 많을 때
- [`Checkbox` atom](../atoms.md) — 단일 토글

## See also

- [Shape foundation](../../foundations/shape.md) — gap ladder
- [Interaction foundation](../../foundations/interaction.md) — focus · disabled
- [`Label` atom](../atoms.md)
