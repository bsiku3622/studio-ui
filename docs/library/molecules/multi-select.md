---
title: MultiSelect
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# MultiSelect

폼 값 *다중 선택* 콤보박스. [`Dropdown`](./dropdown.md) + [`Menu`](./menu.md) 합성 — Menu.Item 클릭으로 membership toggle. 선택된 값은 trigger 안에 [`Tag`](../atoms/tag.md) 로 표시되고, 임계치를 넘으면 "N selected" 로 fallback.

```tsx
import { MultiSelect } from "@studio-baeks/studio-ui";

<MultiSelect
  value={tags}
  onValueChange={setTags}
  options={[
    { value: "design", label: "Design" },
    { value: "code", label: "Code" },
    { value: "writing", label: "Writing" },
  ]}
/>
```

---

## When to use

- *옵션 중 여러 개* 를 선택하는 경우 (tag · category · permission).
- 선택 결과를 *trigger 안에 시각적으로 압축* 해서 보여줘야 하는 경우.
- 폼 다른 Field 와 같은 외형이 필요한 경우.

## When not to use

- 단일 선택이라면 [`Select`](./select.md).
- 옵션이 적어 *visible* 한 게 더 빠르면 [`CheckboxGroup`](./checkbox-group.md).
- *액션* 묶음이면 [`Menu`](./menu.md) + [`Dropdown`](./dropdown.md).
- 날짜라면 [`DatePicker`](./date-picker.md).

---

## Props

generic `<T extends string = string>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `ReadonlyArray<T>` | — | 선택된 값들 (controlled). 미지정 시 빈 배열. |
| `onValueChange` | `(value: T[]) => void` | — | 값 변경 콜백. |
| `options` | `ReadonlyArray<MultiSelectOption<T>>` | — | 옵션 배열. |
| `placeholder` | `ReactNode` | `"Select…"` | 값이 비었을 때 trigger 표시. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field ladder. |
| `disabled` | `boolean` | `false` | 비활성. |
| `maxTagsBeforeCount` | `number` | `3` | 선택이 이 수를 *초과* 하면 trigger 가 `"N selected"` 로 fallback. |

`MultiSelectOption<T>`: `SelectOption<T>` 와 동일 (`value` · `label` · `icon` · `disabled`).

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
const [tags, setTags] = useState<string[]>([]);

<MultiSelect
  value={tags}
  onValueChange={setTags}
  options={[
    { value: "design", label: "Design" },
    { value: "code", label: "Code" },
    { value: "writing", label: "Writing" },
    { value: "research", label: "Research" },
  ]}
/>
```

### Many selected → count fallback

```tsx
<MultiSelect
  value={selected}
  onValueChange={setSelected}
  options={options}
  maxTagsBeforeCount={3}
/>
```

선택이 4개를 넘는 순간 trigger 는 `"4 selected"` 로 표시된다.

### Strongly typed

```tsx
type Permission = "read" | "write" | "admin";

<MultiSelect<Permission>
  value={perms}
  onValueChange={setPerms}
  options={[
    { value: "read", label: "Read" },
    { value: "write", label: "Write" },
    { value: "admin", label: "Admin" },
  ]}
/>
```

---

## Composition rules

- **Dropdown + Menu 합성** — MultiSelect 는 [`Dropdown`](./dropdown.md) 위에 [`Menu`](./menu.md) 를 얹은 합성이다. trigger 의 시각 외형은 Dropdown 그대로.
- **Tag = non-interactive** — 선택된 값은 [`Tag`](../atoms/tag.md) `size="xs"` `variant="plain"` 으로 trigger 안에 렌더된다. `<button>` 안의 `<button>` 을 피하기 위해 Tag 는 인터랙티브하지 않다 (X 버튼 없음).
- **Raw HTML 직접 렌더 금지** — 모든 시각 요소는 Atom · Molecule.

---

## Accessibility

- 내부적으로 [`Dropdown`](./dropdown.md) 의 a11y 를 따른다 — trigger 는 `aria-haspopup="menu"` + `aria-expanded`.
- 선택된 옵션의 Menu.Item 에 trailing `"✓"` 가 표시되어 시각적으로 구분된다.
- 키보드 항해는 Menu 의 roving tabindex 패턴 (↑/↓/Home/End).
- *combobox 의미* 가 강하게 필요한 경우 (`aria-activedescendant`) 라면 [`Select`](./select.md) 패턴이 더 정확하다 — MultiSelect 는 menu 의미.

---

## Related

- [`Select`](./select.md) — 단일 선택
- [`Dropdown`](./dropdown.md) · [`Menu`](./menu.md) — MultiSelect 의 합성 구성요소
- [`CheckboxGroup`](./checkbox-group.md) — 옵션이 적어 visible 한 게 나은 경우

## See also

- [`Tag` atom](../atoms/tag.md) — 선택된 값의 시각 표현
- [Shape foundation](../../foundations/shape.md) — `size` ladder · Field height
- [Interaction foundation](../../foundations/interaction.md) — 키보드 항해
