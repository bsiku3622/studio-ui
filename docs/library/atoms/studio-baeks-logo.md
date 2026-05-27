---
title: StudioBaeksLogo
section: Component Library / Atoms
layer: atom
category: brand
status: stable
---

# StudioBaeksLogo

Studio Baeks 부모 브랜드 워드마크. 단일 형태 — 전체 weight 800 + terracotta 정원 마침표. type 분기 없음.

```tsx
import { StudioBaeksLogo } from "@studio-baeks/studio-ui";

<StudioBaeksLogo />
<StudioBaeksLogo variant="display" />
<StudioBaeksLogo section="Docs" />
```

---

## When to use

- Studio Baeks 의 *부모 브랜드* 마크가 필요한 곳 — 사이트 헤더, 푸터, OG 카드, README hero.
- 마크 뒤에 chrome 섹션 라벨 (`Docs` · `Lab` 등) 을 함께 보여야 할 때 — `section` slot 사용.

## When not to use

- Studio UI 디자인 시스템의 워드마크가 필요하면 [`StudioUILogo`](./studio-ui-logo.md). 둘은 *umbrella ↔ child* 브랜드 짝이다.
- 일반 텍스트면 `Text`.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `TextVariants` | `"h4"` | Text 와 같은 어휘 (display · h1 ~ h6 · body · caption · overline 등) — 크기만 결정. 나머지 스펙 (Bricolage · weight · tracking · dot) 은 브랜드 고정 |
| `section` | `ReactNode` | — | 마크 뒤 muted 라벨 슬롯. 같은 Bricolage · tracking · weight 450 으로 렌더 |
| `as` | `"span" \| "a" \| "div"` | `"span"` | 렌더 태그 |
| `ref` | `Ref<HTMLElement>` | — | element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native HTML attribute 를 forward.

---

## Examples

### Basic

```tsx
<StudioBaeksLogo />
```

### Variant (크기)

```tsx
<StudioBaeksLogo variant="display" />
<StudioBaeksLogo variant="h1" />
<StudioBaeksLogo variant="h4" />  {/* default */}
<StudioBaeksLogo variant="body" />
```

### Section label (chrome)

```tsx
<StudioBaeksLogo section="Docs" />
<StudioBaeksLogo section="Lab" />
```

### As link

```tsx
<StudioBaeksLogo as="a" href="/" />
```

---

## Composition rules

- Raw HTML 1회 — root 태그 (`<span>` · `<a>` · `<div>`) 만 직접 렌더.
- 마침표는 시스템이 그린다 — Bricolage 의 `.` 글리프가 squircle 이라 CSS 원으로 직접 그린 terracotta 정원이다. *호출자가 합성 금지*.
- `section` 슬롯의 tracking · weight 는 외부에서 같은 모양으로 합성 불가 — 반드시 이 prop 으로 넘긴다.

---

## Related

- [`StudioUILogo`](./studio-ui-logo.md) — 디자인 시스템 child 브랜드

## See also

- [Foundations / Editorial Identity / Brand marks](../../foundations/editorial-identity.md) — 마크 정책 · 자산 동기화
- [Shape foundation](../../foundations/shape.md) — Text variant 어휘
