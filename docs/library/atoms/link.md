---
title: Link
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# Link

시맨틱 anchor atom. 네이티브 `<a>` element 위에 시스템 색 · 인터랙션을 입힌다. text variant 는 주변 컨텍스트가 결정한다 (inline 자리 — 부모 `Text` 의 사이즈를 상속).

```tsx
import { Link } from "@studio-baeks/studio-ui";

<Link href="/docs">문서 보기</Link>
```

---

## When to use

- *URL 변경* 이 일어나는 항해. 같은 도메인이든 외부든.
- 본문 안에 인라인으로 등장하는 텍스트 링크.
- 면색 없는 *글자만의 보조 행위* (Button `ghost` 대신 의도를 명확히 하고 싶을 때).

## When not to use

- *액션* 을 트리거하는 (URL 이 안 바뀌는) 경우라면 [`Button`](./button.md). Button = 액션, Link = 항해.
- 아이콘만 있는 항해 trigger 라면 [`IconButton`](./icon-button.md) + 라우터 prop.
- 네비게이션 chrome 안의 행이라면 [`NavItem`](./nav-item.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors` | `"primary"` | 글자 색. SurfaceColors 는 받지 않는다 (Link 는 항상 accent 색) |
| `underline` | `"hover" \| "always"` | `"hover"` | hover 시 밑줄 또는 항상 밑줄 |
| `children` | `ReactNode` | — | 링크 텍스트 |
| `ref` | `Ref<HTMLAnchorElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `AnchorHTMLAttributes` (`href · target · rel · onClick · aria-* · data-*` 등, `color` · `children` 제외) 를 forward 한다.

`size` 는 없다 — text variant 가 부모 컨텍스트에서 상속되므로 atom 차원의 size 결정이 필요 없다.

---

## Examples

### Basic

```tsx
<Link href="/docs">문서 보기</Link>
<Text>본문 안에 <Link href="/about">소개</Link> 가 인라인으로.</Text>
```

### Color

```tsx
<Link color="primary" href="/">Primary</Link>
<Link color="sage" href="/">Sage</Link>
<Link color="rust" href="/">Rust</Link>
```

### Underline

```tsx
<Link underline="hover" href="/">Hover (default)</Link>
<Link underline="always" href="/">Always</Link>
```

### External

```tsx
<Link href="https://example.com" target="_blank" rel="noopener noreferrer">
  External ↗
</Link>
```

---

## Composition rules

- **Raw HTML 1회** — Link 는 자기 root `<a>` 만 직접 렌더한다.
- **router 통합** — 라우터의 client navigation 이 필요하면 `onClick` 으로 `preventDefault + router.push` 또는 라우터의 `<Link>` 컴포넌트를 wrapper 로 사용한다.
- **text variant 는 부모 결정** — `Text variant="caption"` 안의 Link 는 caption 크기, `Text variant="body"` 안이면 body 크기를 자동 상속.

---

## Accessibility

- 네이티브 `<a>` element — 키보드 포커스 · Enter 활성화 자동.
- 외부 링크는 `target="_blank"` + `rel="noopener noreferrer"` 권장.
- `aria-label` 은 텍스트만으로 의도가 불명확할 때 부여 ("자세히" 같은 비특정 라벨).

---

## Related

- [`Button`](./button.md) — 액션 (URL 변경 없는 경우)
- [`NavItem`](./nav-item.md) — 네비게이션 chrome 의 행
- [`Text`](../primitives/text.md) — 부모 컨텍스트의 text variant

## See also

- [Color foundation](../../foundations/color.md) — accent 색 정의
- [Shape foundation](../../foundations/shape.md) — text variant ladder
