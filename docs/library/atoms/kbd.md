---
title: Kbd
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Kbd

키보드 키 표기. 네이티브 `<kbd>` element 를 렌더한다. 18px 고정 height + 5px paddingX 의 atom intrinsic.

```tsx
import { Kbd } from "@studio-baeks/studio-ui";

<Kbd>⌘</Kbd>
<Kbd>K</Kbd>
```

---

## When to use

- 단축키 표기 — 도움말, 메뉴 trailing, 도구 팁.
- 키 이름·조합 (`⌘` · `K` · `Enter` 같은) 을 *시각적으로 구분된 키캡* 으로 보여줄 때.

## When not to use

- 코드 토큰 (변수명·함수명 인용) 이면 [`Code`](./code.md). Code 는 border 없는 인라인, Kbd 는 키캡.
- 카테고리 라벨이면 [`Tag`](./tag.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 키 라벨 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

크기·색은 시스템 고정 — `size` · `color` prop 없음.

---

## Examples

### Basic

```tsx
<Kbd>⌘</Kbd>
<Kbd>K</Kbd>
<Kbd>Enter</Kbd>
```

### Combination

```tsx
<Inline gap="xs" align="center">
  <Kbd>⌘</Kbd>
  <Text variant="caption">+</Text>
  <Kbd>K</Kbd>
</Inline>
```

조합은 외부에서 `Inline` 으로 합성한다 — Kbd 자체는 한 키만 표기.

---

## Composition rules

- Raw HTML 1회 — root `<kbd>` 만 직접 렌더.

---

## Related

- [`Code`](./code.md) — 인라인 코드 토큰
- [`Tag`](./tag.md) — 카테고리 라벨

## See also

- [Shape foundation](../../foundations/shape.md) — atom intrinsic height
