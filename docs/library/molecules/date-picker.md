---
title: DatePicker
section: Component Library / Molecules
layer: molecule
category: date
status: stable
---

# DatePicker

Field trigger + Popover + [`Calendar`](./calendar.md) 의 합성. [`Dropdown`](./dropdown.md) 의 date 버전 — `options` 대신 Calendar 가 popover content. 선택 시 자동으로 닫힌다.

```tsx
import { DatePicker } from "@studio-baeks/studio-ui";

<DatePicker value={date} onValueChange={setDate} />
```

---

## When to use

- 폼에서 *날짜 하나* 를 컴팩트하게 받는 경우.
- 다른 Field 들과 *외형 · 높이가 같아야* 하는 경우 (Field ladder 재사용).
- 평소엔 닫혀 있고 *클릭 시에만* Calendar 가 떠야 하는 경우.

## When not to use

- 날짜 UI 를 *항상 펼쳐* 두려면 [`Calendar`](./calendar.md) 직접.
- 날짜 *범위* 라면 현재 시스템 미제공.
- 시간(time-of-day) 이 필요하면 시스템이 별도로 제공하지 않는다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `Date \| null` | — | 선택된 날짜. |
| `onValueChange` | `(date: Date) => void` | — | 날짜 선택 콜백 (popover 자동 닫힘). |
| `placeholder` | `string` | `"Select date…"` | 값이 비었을 때 trigger 표시. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Field ladder. |
| `disabled` | `boolean` | `false` | 비활성. |
| `weekStartsOn` | `0 \| 1` | `0` | Calendar 의 주 시작 요일. |
| `formatDate` | `(date: Date) => string` | ISO `yyyy-mm-dd` | Date → trigger 표시 문자열. |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
const [date, setDate] = useState<Date | null>(null);

<DatePicker value={date} onValueChange={setDate} />
```

### Custom format

```tsx
<DatePicker
  value={date}
  onValueChange={setDate}
  formatDate={(d) =>
    d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  }
/>
```

### Size

```tsx
<DatePicker value={date} onValueChange={setDate} size="sm" />
```

### Week starts on Monday

```tsx
<DatePicker value={date} onValueChange={setDate} weekStartsOn={1} />
```

---

## Composition rules

- **Dropdown + Calendar 합성** — DatePicker 는 [`Dropdown`](./dropdown.md) 위에 [`Calendar`](./calendar.md) 를 얹은 합성이다. trigger 외형은 다른 Field-trigger 와 같다.
- **자동 닫힘** — 날짜를 선택하면 popover 가 즉시 닫힌다.
- **Controlled value** — `value` 는 부모 소유. uncontrolled 모드는 없다.

---

## Accessibility

- 내부 Dropdown 의 a11y 를 따른다 — trigger 는 `aria-haspopup="menu"` + `aria-expanded`.
- Calendar 셀의 키보드 동작은 [`Calendar`](./calendar.md) 와 동일.
- ESC + outside click 으로 popover 닫힘.
- 시각 라벨이 없는 경우 `aria-label` 을 외부에서 부여한다.

---

## Related

- [`Calendar`](./calendar.md) — 정적 날짜 그리드
- [`Dropdown`](./dropdown.md) — DatePicker 의 trigger 외형 backing
- [`Select`](./select.md) / [`MultiSelect`](./multi-select.md) — 같은 Field-trigger 패턴의 sibling

## See also

- [Shape foundation](../../foundations/shape.md) — `size` ladder · Field height
- [Interaction foundation](../../foundations/interaction.md) — focus · ESC · outside-click 정책
- [`TextField` molecule](./text-field.md) — 라벨 · helper 와 묶을 때 패턴 참조
