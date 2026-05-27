---
title: StudioUILogo
section: Component Library / Atoms
layer: atom
category: brand
status: stable
---

# StudioUILogo

Studio UI 디자인 시스템 워드마크. 3 가지 type 으로 컨텍스트 (default · npm 2줄 · npm 1줄) 를 가른다. 마침표는 항상 terracotta 정원 (브랜드 고정 — Provider primary 와 무관).

```tsx
import { StudioUILogo } from "@studio-baeks/studio-ui";

<StudioUILogo />                              {/* Studio UI. */}
<StudioUILogo type="npm" />                   {/* @studio-baeks/ ↵ studio-ui. */}
<StudioUILogo type="npm-inline" />            {/* @studio-baeks/studio-ui. */}
```

---

## When to use

- Studio UI 패키지·디자인 시스템 자체의 마크 — 사이트 chrome, docs 헤더, README, npm 페이지.
- 같은 줄에 chrome 섹션 라벨이 동반될 때 — `section` slot.

## When not to use

- 부모 브랜드 마크면 [`StudioBaeksLogo`](./studio-baeks-logo.md).
- 일반 텍스트면 `Text`.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `TextVariants` | `"h4"` | Text 와 같은 어휘 — 크기만 결정 |
| `type` | `"default" \| "npm" \| "npm-inline"` | `"default"` | 마크 형태 (아래) |
| `section` | `ReactNode` | — | 마크 뒤 muted 라벨 (`Docs` · `Demo` 등). 같은 Bricolage · tracking · weight 450 |
| `as` | `"span" \| "a" \| "div"` | `"span"` | 렌더 태그 |
| `ref` | `Ref<HTMLElement>` | — | element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native HTML attribute 를 forward.

### type 변형

- `default` — `Studio UI●` ("Studio" weight 450, "UI" 800). 사이트 chrome 기본.
- `npm` — `@studio-baeks/` ↵ `studio-ui●` (slash 뒤 줄바꿈, 2줄). README hero · npm 페이지 hero.
- `npm-inline` — `@studio-baeks/studio-ui●` (한 줄). 좁고 긴 곳, 코드 인접.

---

## Examples

### Default

```tsx
<StudioUILogo />
<StudioUILogo variant="display" />
```

### npm 2줄

```tsx
<StudioUILogo type="npm" variant="h1" />
```

### npm 1줄

```tsx
<StudioUILogo type="npm-inline" variant="caption" />
```

### Section label

```tsx
<StudioUILogo section="Docs" />
<StudioUILogo section="Playground" />
```

### As link

```tsx
<StudioUILogo as="a" href="/" />
```

---

## Composition rules

- Raw HTML 1회 — root 태그만 직접 렌더.
- terracotta 정원은 시스템이 그린다 — `@studio-baeks` · `/` 의 faint 톤도 시스템 결정.
- `section` 의 tracking 은 외부 합성 불가 — 반드시 이 prop 으로 넘긴다.
- 마크 색은 `StudioUIProvider.primaryColor` 와 *무관* — terracotta 고정 (브랜드 자산).

---

## Related

- [`StudioBaeksLogo`](./studio-baeks-logo.md) — umbrella 부모 브랜드

## See also

- [Foundations / Editorial Identity / Brand marks](../../foundations/editorial-identity.md) — 마크 정책 · 자산 동기화
- [Shape foundation](../../foundations/shape.md) — Text variant 어휘
