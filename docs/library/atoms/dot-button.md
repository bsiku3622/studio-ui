---
title: DotButton
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# DotButton

선택 가능한 원형 색 swatch. color picker · theme 선택 · accent 고르기 같은 *색 자체가 선택지인* 컨트롤의 단일 단위다. 색은 항상 `solid` (진짜 색을 보여줘야 의미가 있음), 선택 시에는 중립 ring 으로 표식한다 (색을 가리지 않음).

```tsx
import { DotButton } from "@studio-baeks/studio-ui";

<DotButton color="terracotta" selected />
<DotButton color="sage" onClick={() => pick("sage")} />
```

---

## When to use

- 색 자체가 선택지인 컨트롤 — primary accent picker, theme swatch, color filter.
- `selected` 상태가 *색을 변형하지 않고* 중립 ring 으로만 표현돼야 하는 경우.

## When not to use

- 정적 색 점이면 [`Dot`](./dot.md). DotButton 은 `<button>`, Dot 은 `<span>`.
- 일반 토글 액션이면 [`Chip`](./chip.md) 또는 [`Switch`](./switch.md).
- 아이콘이 들어가는 인터랙티브 단위면 [`IconButton`](./icon-button.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors \| "primary"` | `"primary"` | swatch 색 (`solid` 고정) |
| `selected` | `boolean` | `false` | 선택 상태. ring 표식 + `aria-pressed` |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | dot axis ladder |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | 네이티브 button type |
| `children` | `ReactNode` | — | 보통 비워둠 (점 자체가 표식) |
| `ref` | `Ref<HTMLButtonElement>` | — | 네이티브 ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `ButtonHTMLAttributes` (`onClick · aria-*` 등, `color` 제외) 를 forward.

---

## Examples

### Basic

```tsx
<DotButton color="terracotta" />
<DotButton color="sage" selected />
```

### Group

```tsx
<Inline gap="xs">
  {["terracotta", "sage", "mauve", "teal"].map(c => (
    <DotButton
      key={c}
      color={c}
      selected={selected === c}
      onClick={() => setSelected(c)}
      aria-label={c}
    />
  ))}
</Inline>
```

### Size

```tsx
<DotButton color="primary" size="sm" />
<DotButton color="primary" size="md" />
<DotButton color="primary" size="lg" />
```

---

## Composition rules

- Raw HTML 1회 — root `<button>` 만 직접 렌더.
- ring 은 시스템이 토큰으로 그린다 — hardcoded ring 색·두께 금지.
- `aria-pressed` 가 자동으로 `selected` 와 연결.

---

## Accessibility

- 색만으로 선택지를 구분할 수 없으니 `aria-label` 에 색 이름 등을 명시한다.
- 키보드 포커스 ring 은 시스템 기본 (focus-visible).

---

## Related

- [`Dot`](./dot.md) — 정적 짝
- [`Chip`](./chip.md) — 텍스트 토글
- [`IconButton`](./icon-button.md) — 아이콘 인터랙티브

## See also

- [Color foundation](../../foundations/color.md)
- [Interaction foundation](../../foundations/interaction.md) — `is-interactive` ring
