---
title: Select
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# Select

폼 값 *단일 선택* 콤보박스. ARIA 1.2 combobox + listbox 패턴 (button 형 trigger + popup listbox + active-descendant). 키보드: ↑/↓ 이동 · Enter/Space 선택 · Home/End 양끝 · ESC 닫기 · Tab 닫고 다음 focus.

```tsx
import { Select } from "@studio-baeks/studio-ui";

<Select
  value={role}
  onValueChange={setRole}
  options={[
    { value: "admin", label: "Admin" },
    { value: "editor", label: "Editor" },
    { value: "viewer", label: "Viewer" },
  ]}
  placeholder="Select role…"
/>
```

---

## When to use

- 폼에서 *옵션 중 하나* 를 고르는 경우 + 옵션이 한 행에 펴기엔 많은 경우 (보통 5개 이상).
- 옵션 라벨이 길거나 아이콘이 붙거나, 시각적으로 압축이 필요한 경우.
- 폼 다른 Field 들과 *외형이 같아야* 하는 경우 (height · padding · radius 가 Field ladder 그대로).

## When not to use

- 옵션이 2~4개로 *visible* 한 게 더 빠른 경우 → [`RadioGroup`](./radio-group.md).
- *다중* 선택이면 [`MultiSelect`](./multi-select.md).
- *액션* 리스트 (Edit · Delete) 라면 [`Menu`](./menu.md) + [`Dropdown`](./dropdown.md) — Select 는 *value* 가 의미.
- 검색 가능한 큰 옵션 셋 (autocomplete) 이라면 시스템이 별도 제공하지 않는다 — 현재는 Select 의 옵션 범위로 한정.
- 날짜라면 [`DatePicker`](./date-picker.md).

---

## Props

generic `<T extends string = string>` — `value` · `options` 가 같은 타입 T 를 공유.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `T` | — | 선택된 값 (controlled). 미지정 시 placeholder 표시. |
| `onValueChange` | `(value: T) => void` | — | 값 변경 콜백. |
| `options` | `ReadonlyArray<SelectOption<T>>` | — | 옵션 배열. |
| `placeholder` | `ReactNode` | `"Select…"` | 값이 비었을 때 trigger 표시. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field ladder. |
| `disabled` | `boolean` | `false` | 비활성. |
| `aria-label` | `string` | — | 시각 라벨이 없는 경우. |
| `aria-labelledby` | `string` | — | 외부 visible label 의 id. |

`SelectOption<T>`:

| Field | Type | Description |
|---|---|---|
| `value` | `T` | 옵션 값. |
| `label` | `ReactNode` | 옵션 라벨. |
| `icon` | `ReactNode` | 옵션 왼쪽 아이콘. |
| `disabled` | `boolean` | 비활성 옵션 (키보드 항해에서도 건너뛴다). |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
const [value, setValue] = useState<string | undefined>();

<Select
  value={value}
  onValueChange={setValue}
  options={[
    { value: "asc", label: "Ascending" },
    { value: "desc", label: "Descending" },
  ]}
/>
```

### With icons + disabled option

```tsx
<Select
  value={env}
  onValueChange={setEnv}
  options={[
    { value: "dev", label: "Development", icon: <Icon>…</Icon> },
    { value: "staging", label: "Staging", icon: <Icon>…</Icon> },
    { value: "prod", label: "Production", icon: <Icon>…</Icon>, disabled: true },
  ]}
/>
```

### Strongly typed

```tsx
type Sort = "asc" | "desc";

<Select<Sort>
  value={sort}
  onValueChange={setSort}
  options={[
    { value: "asc", label: "Ascending" },
    { value: "desc", label: "Descending" },
  ]}
/>
```

### With external label

```tsx
<Label id="role-label">Role</Label>
<Select aria-labelledby="role-label" value={role} onValueChange={setRole} options={…} />
```

---

## Composition rules

- **Data-driven** — children 으로 옵션을 받지 않는다. `options` 배열만이 source of truth.
- **Trigger 외형 = Dropdown** — `dropdownTrigger` 스타일을 재사용해 [`Dropdown`](./dropdown.md) · [`DatePicker`](./date-picker.md) 와 외형이 같다.
- **Listbox 의미론** — popover content 의 role 이 `"listbox"`, 옵션은 `role="option"` + `aria-selected`. Menu 의미와 분리된다.
- **mousedown preventDefault** — 옵션을 mousedown 으로 잡아 trigger 가 blur 되지 않게 한다 (active-descendant 패턴 유지).

---

## Accessibility

- trigger 가 `role="combobox"` + `aria-haspopup="listbox"` + `aria-controls=listboxId` + `aria-activedescendant=optionId(active)` 을 자동 부여.
- listbox 가 `role="listbox"` + `id=listboxId`.
- 옵션이 `role="option"` + `aria-selected` + `aria-disabled`.
- 키보드: ↑/↓ 이동 (wrap 없음 — APG 권장), Enter/Space 선택, Home/End 양끝, ESC 닫기, Tab 으로 닫고 다음 focus.
- 시각 라벨이 따로 없으면 `aria-label`, 있으면 `aria-labelledby` 로 연결한다.

---

## Related

- [`MultiSelect`](./multi-select.md) — 다중 선택
- [`Dropdown`](./dropdown.md) — generic Field-trigger popover
- [`DatePicker`](./date-picker.md) — 날짜 전용 자매
- [`RadioGroup`](./radio-group.md) — 옵션이 적어 visible 한 게 나은 경우
- [`Menu`](./menu.md) — action 의미 (value 가 아닌)

## See also

- [Shape foundation](../../foundations/shape.md) — `size` ladder · Field height
- [Interaction foundation](../../foundations/interaction.md) — 키보드 항해 · active-descendant
- [Accessibility foundation](../../foundations/accessibility.md) — combobox 의미론
