---
title: IconButton
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# IconButton

아이콘만 있는 정사각 버튼. 너비와 높이가 같은 `height.interaction` ladder 를 따른다. children 은 SVG geometry (`Icon` 과 같은 패턴) — `viewBox="0 0 24 24"` 내부에서 path · circle · line 으로 그린다.

```tsx
import { IconButton } from "@studio-baeks/studio-ui";

<IconButton aria-label="Close">
  <path d="M18 6L6 18M6 6l12 12" />
</IconButton>
```

---

## When to use

- *아이콘이 인터랙션의 전부* 인 경우. 닫기 · 메뉴 열기 · 더 보기 · toolbar 액션 등.
- 텍스트 라벨이 없으므로 반드시 `aria-label` 을 함께 부여한다.
- chrome (Navbar · Sidebar · Card header) 위 보조 액션 — 기본 `variant="ghost"` 가 그 자리에 맞춰져 있다.

## When not to use

- 라벨 텍스트가 있다면 [`Button`](./button.md) (`leftIcon` 또는 `rightIcon` prop 으로 아이콘 동반).
- 페이지 이동(URL 변경) 이면 [`Link`](./link.md).
- 토글 상태 시각화가 필요하면 [`Chip`](./chip.md) (`active` prop) 또는 [`Switch`](./switch.md).
- 네비게이션 행이면 [`NavItem`](./nav-item.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors` | `"stone"` | 면색 소스. chrome 위 보조 액션을 가정해 stone 기본 |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"ghost"` | 강도 ladder. chrome 자리를 가정해 ghost 기본 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | status 적용 시 `color` 보다 우선 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. `Button · Avatar` 와 같은 `height.interaction` ladder 공유 |
| `loading` | `boolean` | `false` | spinner 표시 + `disabled` 처럼 동작 |
| `disabled` | `boolean` | `false` | 비활성 상태 (네이티브 attribute 도 적용) |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | 네이티브 button type |
| `children` | `ReactNode` (SVG elements) | — | `viewBox="0 0 24 24"` 내부 geometry. `<path>` · `<circle>` 등 |
| `ref` | `Ref<HTMLButtonElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `ButtonHTMLAttributes` (`onClick · aria-* · data-*` 등, `color` · `children` 제외) 를 forward 한다.

---

## Examples

### Basic

```tsx
<IconButton aria-label="Settings">
  <circle cx="12" cy="12" r="3" />
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06..." />
</IconButton>
```

### Variant

```tsx
<IconButton variant="solid" color="primary" aria-label="Add">
  <path d="M12 5v14M5 12h14" />
</IconButton>

<IconButton variant="outline" aria-label="Edit">
  <path d="M11 4H4a2 2 0 0 0-2 2v14..." />
</IconButton>
```

### Size

```tsx
<IconButton size="xs" aria-label="x"><path d="M18 6L6 18M6 6l12 12" /></IconButton>
<IconButton size="sm" aria-label="x"><path d="M18 6L6 18M6 6l12 12" /></IconButton>
<IconButton size="md" aria-label="x"><path d="M18 6L6 18M6 6l12 12" /></IconButton>
<IconButton size="lg" aria-label="x"><path d="M18 6L6 18M6 6l12 12" /></IconButton>
<IconButton size="xl" aria-label="x"><path d="M18 6L6 18M6 6l12 12" /></IconButton>
```

### Loading + disabled

```tsx
<IconButton loading aria-label="Saving" />
<IconButton disabled aria-label="Locked"><path d="..." /></IconButton>
```

---

## Composition rules

- **Raw HTML 1회** — IconButton 은 자기 root `<button>` 만 직접 렌더한다. 내부 SVG 는 시스템이 소유 — 직접 `<svg>` 를 children 으로 넘기지 않는다 (geometry 만 넘긴다).
- **stroke / fill** — 내부 SVG 는 `stroke="currentColor"` · `fill="none"` 으로 고정. 색은 항상 `color` prop 으로 결정된다.
- **Provider 필요** — `color="primary"` 의 실제 색은 [`StudioUIProvider`](../../get-started/provider-setup.md) 의 `primaryColor` 에서 결정된다.

---

## Accessibility

- 네이티브 `<button>` element — 키보드 포커스 · Enter/Space 활성화 자동.
- **`aria-label` 필수** — 라벨 텍스트가 없으므로 스크린리더가 읽을 수 있는 이름을 반드시 부여한다.
- `loading` 상태는 `disabled` 와 동일하게 동작.

---

## Related

- [`Button`](./button.md) — 텍스트 라벨이 있는 버튼
- [`Icon`](./icon.md) — 인터랙션 없는 SVG 아이콘
- [`Avatar`](./avatar.md) — 같은 `height.interaction` ladder 사용하는 정체 마커

## See also

- [Color foundation](../../foundations/color.md) — `variant` ladder
- [Shape foundation](../../foundations/shape.md) — `size` ladder · `height.interaction`
- [Interaction foundation](../../foundations/interaction.md) — `disabled · loading · is-interactive`
