---
title: Avatar
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Avatar

사람·엔티티의 정체를 표시하는 둥근 사각 마커다. 이미지가 있으면 `src` 로 표시하고, 없으면 children (이니셜·이모지) 을 fallback 으로 렌더한다.

```tsx
import { Avatar } from "@studio-baeks/studio-ui";

<Avatar src="/me.png" alt="Jaewon Baek" />
<Avatar>SB</Avatar>
```

---

## When to use

- 사용자·계정·팀·조직 등 *정체성* 을 가진 엔티티의 표식.
- 댓글·헤더 account 슬롯·멤버 리스트처럼 *같은 줄에 텍스트가 있는* 컨텍스트.
- 이미지가 실패해도 의미가 유지되어야 하면 string children 으로 fallback 제공.

## When not to use

- 정사각 아이콘 컨테이너가 필요하면 [`IconBox`](./icon-box.md). Avatar 는 *둥근* 사각이고 의미가 *정체* 다.
- 단순 상태 표식 (online·읽음) 은 [`Dot`](./dot.md).
- 작은 카운트나 라벨이면 [`Badge`](./badge.md) · [`Tag`](./tag.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | `height.interaction` ladder 재사용 — `Button` · `Field` 와 같은 줄 정렬 |
| `src` | `string` | — | 이미지 URL. 있으면 `<img>` 로 렌더 |
| `alt` | `string` | — | 이미지 대체 텍스트. root `<span>` 의 `aria-label` 로도 사용 |
| `color` | `AccentColors` | `"primary"` | fallback 면색. `solid` variant 로 적용 |
| `children` | `ReactNode` | — | fallback 콘텐츠. string 이면 grapheme 2 개로 자동 truncate (영문 · 한글 · ZWJ emoji 안전) |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Avatar src="/me.png" alt="Jaewon" />
<Avatar>박재</Avatar>
<Avatar>SB</Avatar>
```

### Size

```tsx
<Avatar size="xs">A</Avatar>
<Avatar size="sm">B</Avatar>
<Avatar size="md">C</Avatar>
<Avatar size="lg">D</Avatar>
<Avatar size="xl">E</Avatar>
```

### Color (fallback)

```tsx
<Avatar color="sage">JB</Avatar>
<Avatar color="mauve">EK</Avatar>
```

`src` 가 있을 때 `color` 는 노출되지 않는다 (이미지가 면을 덮음). fallback 표시 시점에만 의미가 있다.

---

## Composition rules

- Raw HTML 1회 — root `<span>` 만 직접 렌더. 내부는 `<img>` 또는 children.
- string children 의 truncate 는 시스템이 결정 — 호출자가 미리 자르지 않아도 된다.

---

## Accessibility

- `alt` 가 있으면 root 의 `aria-label` 로 노출되어 스크린 리더가 정체를 읽는다.
- 순수 장식이면 `alt=""` 로 비활성화.

---

## Related

- [`IconBox`](./icon-box.md) — 정사각 아이콘 컨테이너 (사각 자매)
- [`Dot`](./dot.md) — 정체가 아닌 *상태* 표식
- [`Badge`](./badge.md) — 카운트·플래그

## See also

- [Shape foundation](../../foundations/shape.md) — `height.interaction` ladder
- [Color foundation](../../foundations/color.md) — fallback 면색
