---
title: Divider
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Divider

구분선. `semantic.border` 색의 1px 라인이다.

```tsx
import { Divider } from "@studio-baeks/studio-ui";

<Divider />
<Divider orientation="vertical" />
```

---

## When to use

- 리스트 행 사이·섹션 사이의 시각적 분리.
- 메뉴·툴바 안에서 그룹 구분.

## When not to use

- 의미적 그룹화가 필요하면 `<section>` · `<nav>` 같은 의미 태그 + 충분한 gap.
- 더 굵은 영역 구분이 필요하면 Box 의 `borderBottom` 토큰 또는 별도 surface 색.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | 가로/세로 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Stack gap="md">
  <Text>First</Text>
  <Divider />
  <Text>Second</Text>
</Stack>
```

### Vertical

```tsx
<Inline gap="md" align="center">
  <Text>Left</Text>
  <Divider orientation="vertical" />
  <Text>Right</Text>
</Inline>
```

vertical 은 부모 컨테이너에서 높이를 받아야 보인다 (`align="stretch"` 또는 명시적 height).

---

## Composition rules

- Raw HTML 1회 — root `<div role="separator">` 만 직접 렌더.
- 색·두께는 시스템 소유 — override 금지.

---

## Accessibility

- `role="separator"` + `aria-orientation` 자동.

---

## Related

- [`Spacer`](./spacer.md) — 빈 공간 채우기 (선 없음)

## See also

- [Color foundation](../../foundations/color.md) — `semantic.border`
