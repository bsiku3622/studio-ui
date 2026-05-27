---
title: Calendar
section: Component Library / Molecules
layer: molecule
category: date
status: stable
---

# Calendar

월 단위 *날짜 그리드*. 단일 month + prev/next 항해. `value` 는 `Date | null`, `onValueChange(Date)` 로 선택을 전달한다. 떠 있지 않은 *정적* 컴포넌트 — Field 와 묶이려면 [`DatePicker`](./date-picker.md).

```tsx
import { Calendar } from "@studio-baeks/studio-ui";

<Calendar value={date} onValueChange={setDate} />
```

---

## When to use

- 날짜를 *항상 visible* 하게 펼쳐 두는 경우 — 일정 sidebar · widget · 페이지의 anchor.
- 사용자가 *여러 월을 빠르게 훑는* 경우 — prev/next 만 누르면 된다.
- 떠 있는 picker 대신 *큰 면* 으로 날짜 UI 가 필요한 경우.

## When not to use

- 폼 입력으로 *컴팩트* 한 날짜 선택이 필요하면 [`DatePicker`](./date-picker.md) (Field + Calendar popover).
- 날짜 *범위* 선택이라면 현재 시스템은 단일 날짜만 — 범위는 미제공.
- 시간(time-of-day) 선택은 시스템이 별도로 제공하지 않는다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `Date \| null` | — | 선택된 날짜. `null` 이면 없음. |
| `onValueChange` | `(date: Date) => void` | — | 날짜 선택 콜백. |
| `month` | `Date` | — | 표시 month (controlled). 미지정 시 `value` 의 month 또는 today. |
| `onMonthChange` | `(month: Date) => void` | — | month 변경 콜백 (controlled 일 때). |
| `weekStartsOn` | `0 \| 1` | `0` | 0 = Sunday, 1 = Monday. |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
const [date, setDate] = useState<Date | null>(null);

<Calendar value={date} onValueChange={setDate} />
```

### Week starts on Monday

```tsx
<Calendar value={date} onValueChange={setDate} weekStartsOn={1} />
```

### Controlled month

```tsx
const [month, setMonth] = useState(new Date(2026, 0, 1));

<Calendar
  value={date}
  onValueChange={setDate}
  month={month}
  onMonthChange={setMonth}
/>
```

부모가 month 항해를 owner 로 가진다 (예: 좌우 패널의 다른 위젯과 month 를 동기화).

---

## Composition rules

- **Atom 합성** — prev/next 는 [`IconButton`](../atoms/icon-button.md), 셀은 `Box as="button"` (primitive), header 는 [`Text`](../primitives/text.md) `variant="h3"`.
- **Raw HTML 직접 렌더 금지** — 모든 시각 요소는 Primitive 또는 Atom.
- **6×7 그리드** — 항상 6행 × 7열 (42 셀). 부족한 자리는 placeholder.
- **표시 언어** — 월 이름과 요일은 영어 고정 (`January…December` · `Sun…Sat`). 다국어는 향후 작업.

---

## Accessibility

- 셀은 `<button>` element 이므로 키보드 포커스 · Enter/Space 자동 활성화.
- 선택된 셀에 `aria-pressed="true"`.
- prev/next 는 `aria-label="Previous month"` · `"Next month"`.
- 오늘 날짜는 시각적으로 강조되지만 별도 ARIA 처리는 없다 — 시각 강조용.

---

## Related

- [`DatePicker`](./date-picker.md) — Calendar + Field trigger 의 합성

## See also

- [`IconButton` atom](../atoms/icon-button.md) — 월 항해 버튼
- [`Text` primitive](../primitives/text.md) — header 라벨
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
