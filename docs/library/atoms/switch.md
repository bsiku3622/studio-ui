---
title: Switch
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Switch

단일 boolean 토글. atom intrinsic 32×18 track (`size` prop 없음 — ShapeSizes ladder 의 예외). 네이티브 `<input type="checkbox" role="switch">` 위에 시스템 시각을 입힌다.

```tsx
import { Switch } from "@studio-baeks/studio-ui";

<Switch defaultChecked>알림 받기</Switch>
```

---

## When to use

- *설정 on/off* — 즉시 적용되는 boolean 옵션 (다크 모드 · 알림 · 자동 저장 등).
- 폼 안의 boolean 값 중 *시각적으로 토글임을 강조* 하고 싶은 경우.

## When not to use

- *폼 제출* 의 boolean 값이고 토글 시각이 과한 경우라면 [`Checkbox`](./checkbox.md) (약관 동의 등).
- 여러 옵션 중 하나만 고른다면 [`Radio`](./radio.md) (혹은 molecule [`RadioGroup`](../molecules/radio-group.md)).
- 인라인 filter 토글이라면 [`Chip`](./chip.md) (`active` prop).
- 클릭 한 번에 *액션이 발생* 하는 경우라면 [`Button`](./button.md).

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
| `id` | `string` | auto | `useId()` fallback |
| `children` | `ReactNode` | — | 인라인 라벨 |
| `aria-label` · `aria-labelledby` · `aria-describedby` | `string` | — | 외부 라벨 연결 |
| `ref` | `Ref<HTMLInputElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

5축 prop 은 없다 — Switch 는 단일 정체성 (32×18 track · primary fill) 으로 고정된다.

---

## Examples

### Basic

```tsx
<Switch>알림 받기</Switch>
<Switch defaultChecked>다크 모드</Switch>
<Switch disabled>비활성</Switch>
```

### Controlled

```tsx
const [enabled, setEnabled] = useState(false);

<Switch checked={enabled} onChange={(e) => setEnabled(e.target.checked)}>
  자동 저장
</Switch>
```

### 외부 라벨

```tsx
<Stack direction="row" gap="sm" align="center">
  <Stack gap="3xs">
    <Label htmlFor="auto-save">자동 저장</Label>
    <HelperText id="auto-save-help">5초마다 저장됩니다</HelperText>
  </Stack>
  <Switch id="auto-save" aria-describedby="auto-save-help" />
</Stack>
```

---

## Composition rules

- **Raw HTML 1회** — Switch 는 자기 root `<label>` 만 직접 렌더한다 (label 안 input + track span + thumb span).
- **`role="switch"`** — 네이티브 input 에 자동 부여돼 스크린리더가 토글로 알린다.
- **5축 prop 없음** — 시스템에서 단일 자리.

---

## Accessibility

- 네이티브 `<input type="checkbox" role="switch">` — 키보드 포커스 · Space 토글 자동.
- `children` 라벨이 있으면 `<label>` wrapper 가 클릭 영역을 확장.
- 외부 라벨 사용 시 `aria-label` 또는 `aria-labelledby` 로 연결.

---

## Related

- [`Checkbox`](./checkbox.md) — 폼 boolean 값
- [`Chip`](./chip.md) — 인라인 filter 토글
- [`Radio`](./radio.md) — 다중 옵션 중 하나

## See also

- [Accessibility foundation](../../foundations/accessibility.md) — `role="switch"` 의 의미
- [Interaction foundation](../../foundations/interaction.md) — `is-interactive`
