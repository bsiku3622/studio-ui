---
title: Button
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# Button

주요 인터랙티브 atom. 사용자가 *액션을 트리거하는 모든 자리* 의 기본 단위다. Studio UI 의 5축 (Color · Shape · Motion · Interaction · Layout) 을 그대로 받는다.

```tsx
import { Button } from "@studio-baeks/studio-ui";

<Button color="primary" variant="solid">Save</Button>
```

---

## When to use

- **사용자가 클릭으로 *액션* 을 일으키는 자리** — 저장 · 삭제 · 전송 · 모달 열기 등 동사형 인터랙션.
- 라벨이 *텍스트* 인 경우. 아이콘만 있다면 [`IconButton`](./icon-button.md) 이 맞다.
- 페이지 이동(URL 변경) 이면 [`Link`](./link.md) 가 맞다. Button 은 *액션*, Link 는 *항해* 다.

## When not to use

- *상태 토글* 이라면 [`Switch`](./switch.md) (boolean), [`Chip`](./chip.md) (active 토글), [`Checkbox`](./checkbox.md) (다중 선택).
- *네비게이션 행* 이라면 [`NavItem`](./nav-item.md).
- *링크* (앵커 의미) 라면 [`Link`](./link.md).
- 면색 없는 *글자만의 보조 행위* 라면 Button `variant="ghost"` 도 가능하지만 보통 [`Link`](./link.md) 가 의도에 더 맞다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors \| SurfaceColors \| "primary"` | `"primary"` | 면색 소스. `"primary"` 는 Provider 의 primary accent (`terracotta` 기본) alias |
| `variant` | `"solid" \| "tonal" \| "plain" \| "outline" \| "ghost"` | `"solid"` | 강도 ladder 5단 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | status 적용 시 `color` 보다 우선 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. `IconButton · Avatar` 와 같은 `height.interaction` ladder 공유 |
| `loading` | `boolean` | `false` | spinner 표시 + `disabled` 처럼 동작. `leftIcon` 자리에 spinner 가 들어간다 |
| `disabled` | `boolean` | `false` | 비활성 상태 (네이티브 attribute 도 적용) |
| `leftIcon` | `ReactNode` | — | 라벨 왼쪽 아이콘. `<Icon>` 권장 |
| `rightIcon` | `ReactNode` | — | 라벨 오른쪽 아이콘. caret / chevron 자리 |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | 네이티브 button type. 폼 안에 있어도 *명시적으로 submit 이 아니면* 동작하지 않도록 기본은 `"button"` |
| `ref` | `Ref<HTMLButtonElement>` | — | 네이티브 element ref |

추가로 모든 [`LayoutableProps`](../../foundations/layout.md) (`width · grow · selfAlign · colSpan` 등) 와 native `ButtonHTMLAttributes` (`onClick · aria-* · data-*` 등, `color` 제외) 를 forward 한다.

---

## Examples

### Basic

```tsx
<Button>Default</Button>
<Button variant="tonal">Tonal</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
```

### Color

```tsx
<Button color="primary">Primary</Button>
<Button color="sage" variant="tonal">Sage tonal</Button>
<Button color="canvas" variant="outline">Surface outline</Button>
```

### Size

```tsx
<Button size="xs">XS</Button>
<Button size="sm">SM</Button>
<Button size="md">MD (default)</Button>
<Button size="lg">LG</Button>
<Button size="xl">XL</Button>
```

### Status

```tsx
<Button status="error">Delete</Button>
<Button status="success" variant="tonal">Confirm</Button>
```

### Loading + disabled

```tsx
<Button loading>Saving…</Button>
<Button disabled>Disabled</Button>
```

`loading` 은 시각적으로 spinner 를 leftIcon 자리에 끼우고, 의미적으로 `disabled` 와 동일하게 차단된다.

### Icons

```tsx
import { Icon } from "@studio-baeks/studio-ui";

<Button leftIcon={<Icon><path d="..." /></Icon>}>Save</Button>
<Button rightIcon={<Icon><polyline points="6 9 12 15 18 9" /></Icon>}>More</Button>
```

### Layout forward

```tsx
<Stack direction="row" gap="sm">
  <Button grow>Save</Button>
  <Button variant="outline">Cancel</Button>
</Stack>
```

`grow` · `width` · `selfAlign` 등 Layout prop 을 Button 이 그대로 받는다. flex item 자기 자리 결정.

---

## Composition rules

- **Raw HTML 1회** — Button atom 은 자기 root `<button>` 만 직접 렌더한다. 내부는 children · Spinner · Icon 합성.
- **Button 안에 Button 금지** — 네이티브 `<button>` 중첩 불가. Dropdown 같은 trigger 합성 컴포넌트의 `trigger` prop 에는 *텍스트 또는 Icon* 만 넘긴다.
- **Provider 필요** — `color="primary"` 의 실제 색은 [`StudioUIProvider`](../../get-started/provider-setup.md) 의 `primaryColor` 에서 결정된다. Provider 없으면 fallback 색.

---

## Accessibility

- 네이티브 `<button>` element 이므로 키보드 포커스 · Enter/Space 활성화가 자동.
- `loading` 상태는 `disabled` 와 동일하게 동작 — 추가 `aria-busy` 가 필요한 시나리오는 사용자가 명시.
- 아이콘만 있는 버튼이라면 [`IconButton`](./icon-button.md) 을 쓰고 `aria-label` 을 반드시 부여.

---

## Related

- [`IconButton`](./icon-button.md) — 아이콘 전용 정사각 버튼
- [`Link`](./link.md) — 항해 (URL 변경) 인 경우
- [`Chip`](./chip.md) — 토글 가능한 pill 형 액션
- [`NavItem`](./nav-item.md) — 네비게이션 행

## See also

- [Color foundation](../../foundations/color.md) — `variant` ladder 의 강도 정의
- [Shape foundation](../../foundations/shape.md) — `size` ladder · `height.interaction`
- [Interaction foundation](../../foundations/interaction.md) — `disabled · loading · is-interactive` 자리
