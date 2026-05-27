---
title: TableOfContents
section: Component Library / Components
layer: component
category: layout-chrome
status: stable
---

# TableOfContents

현재 문서 안의 heading 목록을 보여주는 sticky TOC. `IntersectionObserver` 기반 scroll spy 로 현재 보이는 heading 을 active 로 갱신하며 active 항목이 목록 안에 보이도록 자동 스크롤됩니다.

```tsx
import { TableOfContents } from "@studio-baeks/studio-ui";

<TableOfContents
  items={[
    { id: "intro", label: "Intro", level: 2 },
    { id: "install", label: "Install", level: 2 },
    { id: "options", label: "Options", level: 3 },
  ]}
/>
```

---

## When to use

- 긴 문서의 우측 sticky TOC. docs · article · long-form 페이지에서 현재 위치를 보여주고 빠르게 이동.
- heading 에 미리 `id` 가 부여되어 있고 (또는 docs 빌드가 자동 부여) 사용자가 그 id 를 `items` 로 넘길 수 있을 때.
- [`PageFrame`](../templates/page-frame.md) 또는 docs 사이트 layout 의 우측 aside 영역에 배치.

## When not to use

- 앱 전체 nav 라면 [`Sidebar`](./sidebar.md). TOC 는 *현재 페이지 내부* nav.
- 계층 경로 (Home > Library > Components) 라면 [`Breadcrumb`](../molecules/breadcrumb.md). TOC 는 *flat anchor 목록*.
- 페이지 사이 이동이라면 [`Navbar`](./navbar.md) · [`Sidebar`](./sidebar.md) · [`Dock`](./dock.md).
- heading id 가 없거나 동적으로 바뀐다면 TOC 가 적절히 동기화되지 못합니다 — id 안정성을 먼저 확보하세요.

---

## Props

### `TableOfContents`

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `ReadonlyArray<TableOfContentsItem>` | — | TOC 항목 배열 |
| `title` | `ReactNode` | `"On this page"` | TOC 제목 |
| `spy` | `boolean` | `true` | scroll spy 활성화. false 면 자동 active 추적 안 함 |
| `className` | `string` | — | className 추가 |
| `style` | `CSSProperties` | — | style 추가 |
| `...LayoutableProps` | — | — | `width · grow · padding · gap` 등 Layout prop 전부 forward |

### `TableOfContentsItem`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | 해당 heading element 의 DOM `id` |
| `label` | `ReactNode` | 표시 라벨 |
| `level` | `2 \| 3 \| 4` | 들여쓰기 단계. default `2` |

---

## Examples

### Docs page

```tsx
<TableOfContents
  items={[
    { id: "intro", label: "Intro", level: 2 },
    { id: "install", label: "Install", level: 2 },
    { id: "config", label: "Configuration", level: 2 },
    { id: "options", label: "Options", level: 3 },
    { id: "advanced", label: "Advanced", level: 3 },
    { id: "faq", label: "FAQ", level: 2 },
  ]}
/>
```

heading element 에 같은 id 가 있어야 합니다 — `<h2 id="intro">Intro</h2>`.

### Without spy

```tsx
<TableOfContents
  items={items}
  spy={false}
/>
```

`spy={false}` 는 scroll spy 를 끕니다. active 표시가 필요 없거나 직접 관리하고 싶을 때.

### Inside PageFrame aside

```tsx
<PageFrame
  aside={<TableOfContents items={tocItems} />}
>
  <Section id="intro">
    <h2 id="intro">Intro</h2>
    …
  </Section>
</PageFrame>
```

`PageFrame` 의 `aside` 영역에 두면 sticky 가 자연스럽게 맞물립니다.

---

## Composition rules

- **`<nav aria-label="Table of contents">`** — root 는 `Box as="nav"` 로 렌더되며 `aria-label` 이 자동 부여됩니다.
- **Raw HTML 금지** — 내부는 Box · Link 합성. 항목은 [`Link`](../atoms/link.md) atom 으로 렌더 — `href="#id"` 의 네이티브 앵커 점프가 작동.
- **heading id 의존** — `items[].id` 가 실제 DOM heading 의 `id` 와 일치해야 scroll spy 가 작동합니다. docs 빌더에서 id 부여가 안정적이어야 합니다.
- **Reduced motion 존중** — active 항목이 목록 안에서 보이게 자동 스크롤될 때 `prefers-reduced-motion: reduce` 를 감지하여 instant 스크롤로 폴백.

---

## Accessibility

- root 는 `<nav>` + `aria-label="Table of contents"` — landmark 자동.
- 항목은 [`Link`](../atoms/link.md) — 네이티브 앵커 점프, 키보드 포커스, focus ring 모두 자동.
- active 항목은 `data-active="true"` 속성으로 노출 — 시각 강조는 CSS 가 처리.
- 목록이 잘려 스크롤되면 `data-overflow="top | bottom | both"` 로 mask 페이드를 가장자리에만 적용 — 시각만 가리고 키보드 도달은 보존.

---

## Related

- [`Sidebar`](./sidebar.md) — 앱 전체 nav 패널
- [`Navbar`](./navbar.md) — 가로 nav 바
- [`Breadcrumb`](../molecules/breadcrumb.md) — 계층 경로
- [`Dock`](./dock.md) — 모바일 하단 탭바

## See also

- [Layout foundation — sticky · chrome](../../foundations/layout.md)
- [`Link`](../atoms/link.md) — 항목이 사용
- [`PageFrame`](../templates/page-frame.md) — aside 영역에 배치되는 Template
