---
title: Chip
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# Chip

토글 가능한 pill 형 액션. `active` prop 으로 *선택됨* 상태를 표현하며, 활성 시 자동으로 `primary plain` 으로 전환된다. filter · category · selectable tag 등에 쓴다.

```tsx
import { Chip } from "@studio-baeks/studio-ui";

<Chip active>Selected</Chip>
<Chip>Inactive</Chip>
```

---

## When to use

- 다중 선택 가능한 filter (예: 카테고리 chip group).
- 인라인 토글 액션 — boolean 보다 *항목 자체* 가 의미인 경우.
- 검색 결과의 active filter 표시.

## When not to use

- 단일 boolean 토글이라면 [`Switch`](./switch.md) (on/off 시각이 명확).
- 폼 값으로 제출되는 다중 선택이라면 [`Checkbox`](./checkbox.md) (또는 molecule [`CheckboxGroup`](../molecules/checkbox-group.md)).
- 클릭 한 번에 *액션이 발생* 하는 (토글이 아닌) 경우라면 [`Button`](./button.md).
- 인터랙션 없는 *분류 라벨* 이라면 marker atom [`Tag`](./tag.md).
- 네비게이션 행이라면 [`NavItem`](./nav-item.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `active` | `boolean` | `false` | 선택 상태. `true` 면 `primary plain` 으로 자동 전환 |
| `color` | `AccentColors \| SurfaceColors` | `"canvas"` | 비활성 시 면색 소스. `active` 일 때는 무시 |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"outline"` | 비활성 시 강도. `active` 일 때는 무시 |
| `children` | `ReactNode` | — | 라벨 |
| `ref` | `Ref<HTMLButtonElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `ButtonHTMLAttributes` (`onClick · disabled · aria-* · data-*` 등, `color` · `children` 제외) 를 forward 한다.

`size` prop 은 없다 — Chip 은 단일 ladder 자리 (cream2 28px 자리) 에 고정된다.

---

## Examples

### Basic

```tsx
<Chip>Tag</Chip>
<Chip active>Selected</Chip>
```

### Filter group

```tsx
const [selected, setSelected] = useState<Set<string>>(new Set());
const toggle = (k: string) => {
  const next = new Set(selected);
  next.has(k) ? next.delete(k) : next.add(k);
  setSelected(next);
};

<Inline gap="xs">
  {["all", "active", "archived"].map((k) => (
    <Chip key={k} active={selected.has(k)} onClick={() => toggle(k)}>
      {k}
    </Chip>
  ))}
</Inline>
```

### Variant (inactive)

```tsx
<Chip variant="outline">Outline</Chip>
<Chip variant="ghost">Ghost</Chip>
<Chip color="sage" variant="tonal">Sage tonal</Chip>
```

---

## Composition rules

- **Raw HTML 1회** — Chip 은 자기 root `<button>` 만 직접 렌더한다.
- **active 색은 시스템 결정** — `active=true` 일 때 색 클래스는 항상 `primary plain` 으로 고정된다. 다른 색으로 active 를 표현하려면 시스템 차원의 확장이 필요하다 (절대 규칙 4).
- **`aria-pressed`** — 자동으로 부여된다. 추가 ARIA 는 native attribute 로 forward.

---

## Accessibility

- 네이티브 `<button>` element — 키보드 포커스 · Enter/Space 활성화 자동.
- `aria-pressed` 가 `active` 값과 동기된다.
- 라벨이 충분히 명확하지 않다면 `aria-label` 을 추가한다.

---

## Related

- [`Switch`](./switch.md) — boolean 토글
- [`Checkbox`](./checkbox.md) — 다중 선택 폼 값
- [`Tag`](./tag.md) — 인터랙션 없는 분류 라벨
- [`Button`](./button.md) — 토글이 아닌 액션

## See also

- [Color foundation](../../foundations/color.md) — `active` 의 색 결정 규칙
- [Shape foundation](../../foundations/shape.md) — chip 단일 자리
- [Interaction foundation](../../foundations/interaction.md) — `is-interactive`
