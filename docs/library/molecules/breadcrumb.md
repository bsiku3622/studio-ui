---
title: Breadcrumb
section: Component Library / Molecules
layer: molecule
category: navigation
status: stable
---

# Breadcrumb

*계층 경로* 를 한 줄로 펼쳐 현재 위치를 보여준다. 마지막 항목은 현재 페이지로 표시(link 미적용), 나머지는 `href` 가 있으면 [`Link`](../atoms/link.md) 로 렌더된다.

```tsx
import { Breadcrumb } from "@studio-baeks/studio-ui";

<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Library", href: "/library" },
    { label: "Molecules" },
  ]}
/>
```

---

## When to use

- 사이트의 *계층 구조* 안에서 현재 페이지의 위치를 보여주는 경우.
- 상위 페이지로 *한 단계씩 거슬러* 올라가는 경로가 필요한 경우.
- 문서·docs·파일 탐색기처럼 트리형 IA 인 경우.

## When not to use

- *나란한 섹션 토글* 이라면 [`Tabs`](./tabs.md).
- *접고 펴는 목록* 이라면 [`Accordion`](./accordion.md).
- 페이지 간 평면 항해라면 [`Sidebar`](../components/sidebar.md) · [`Navbar`](../components/navbar.md).
- 한 단계 깊이밖에 없거나 평면 구조라면 굳이 쓰지 않는다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `ReadonlyArray<BreadcrumbItem>` | — | 경로 항목. 마지막이 자동으로 current. |
| `separator` | `ReactNode` | `"/"` | 항목 사이 구분자. 문자열 또는 노드. |

`BreadcrumbItem`:

| Field | Type | Description |
|---|---|---|
| `label` | `ReactNode` | 항목 라벨. |
| `href` | `string` | 링크 대상. 없으면 plain span. |
| `current` | `boolean` | 명시적으로 현재 항목 지정 (기본은 마지막 항목 자동). |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다 (root `<nav>` 의 자기 자리 결정).

---

## Examples

### Basic

```tsx
<Breadcrumb
  items={[
    { label: "Docs", href: "/docs" },
    { label: "Foundations", href: "/docs/foundations" },
    { label: "Color" },
  ]}
/>
```

### Custom separator

```tsx
<Breadcrumb
  separator="›"
  items={[
    { label: "Projects", href: "/projects" },
    { label: "studio-ui", href: "/projects/studio-ui" },
    { label: "Issue #42" },
  ]}
/>
```

### Icon separator

```tsx
import { Icon } from "@studio-baeks/studio-ui";

<Breadcrumb
  separator={<Icon size="xs"><polyline points="9 18 15 12 9 6" /></Icon>}
  items={[…]}
/>
```

---

## Composition rules

- **Atom 합성만** — Breadcrumb 의 link 항목은 [`Link`](../atoms/link.md) 로 렌더된다. 직접 `<a>` 를 만들지 않는다.
- **Raw HTML 직접 렌더 금지** — root 는 `<nav aria-label="Breadcrumb">` 가 `Box as="nav"` 로 합성된다.
- **마지막 항목은 link 미적용** — `current` 가 명시되지 않아도 자동으로 마지막이 current 가 된다.

---

## Accessibility

- root 에 `aria-label="Breadcrumb"` 가 자동 부여된다 (`<nav>` 의 의미 보강).
- 현재 항목에 `aria-current="page"` 가 자동 부여된다.
- separator 는 `aria-hidden="true"` 처리되어 스크린리더가 읽지 않는다.

---

## Related

- [`Tabs`](./tabs.md) — 나란한 섹션 토글
- [`Accordion`](./accordion.md) — 접고 펴는 목록
- [`Pagination`](./pagination.md) — 페이지 번호 항해

## See also

- [`Link` atom](../atoms/link.md) — link 항목의 실제 렌더 매체
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
- [Accessibility foundation](../../foundations/accessibility.md) — `aria-current` · `aria-label` 정책
