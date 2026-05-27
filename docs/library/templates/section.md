---
title: Section
section: Component Library / Templates
layer: template
category: content
status: stable
---

# Section

[`PageFrame`](./page-frame.md) 안의 컨텐츠 한 호흡 단위다. Marketing / Landing 한 단락이 한 `Section` — Hero · Features · Pricing · CTA 처럼 *호흡으로 끊어가는 잡지형* 구성의 최소 단위. full-bleed 배경 + max-width container + section padding (64px) 어휘를 한 컴포넌트가 소유한다.

```tsx
<Section tall>
  <Hero />
</Section>

<Section color="subtle">
  <FeatureGrid />
</Section>
```

64px section padding 은 `tokens.layout.section` 만 직접 호출하는 *Marketing 전용 호흡* 이다. ShapeSizes ladder (xs..xl) 와 직교한다.

---

## When to use

- **`PageFrame` 의 직속 자식** — 마케팅 · 랜딩 · 도큐먼트 페이지의 한 호흡.
- **Hero 처럼 viewport 한 화면을 차지하는 경우** — `tall` 로 `min-height: 100vh` + 세로 가운데 정렬.
- **배경 색이 다른 컨텐츠 띠** — `color="subtle"` 등으로 full-bleed 배경 분리.

## When not to use

- [`AppFrame`](./app-frame.md) 본문에는 쓰지 않는다. AppFrame 본문은 자체 padding 을 가지며 dashboard 호흡이라 Marketing 의 64px 호흡과 무관하다.
- 일반 UI 의 그룹 박스라면 [`Card`](../molecules/card.md) 또는 [`Box`](../primitives.md).
- 컨텐츠 폭만 잡고 싶다면 `Box` 의 `maxWidth` prop.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `"canvas" \| "subtle" \| "elevated"` | `"canvas"` | full-bleed 배경 surface |
| `bg` | `"glass" \| "noise" \| "aurora"` | — | 배경 효과 (`BgEffect`. `color` surface 위에 얹힘) |
| `tall` | `boolean` | `false` | `true` 면 `min-height: 100vh` + 세로 가운데 정렬 + section padding/gap (64px) |
| `paddingY` | `"xl" \| "section"` | `tall ? "section" : "xl"` | 세로 padding 명시 override. `tall` 이 아니지만 큰 호흡이 필요할 때 (`"section"` 선택) |
| `children` | `ReactNode` | — | 본문 |
| `className` | `string` | — | root element class merge |
| `style` | `CSSProperties` | — | root element inline style |

### 호흡 ladder

| paddingY | padding | gap | 자리 |
|---|---|---|---|
| `"xl"` | 32px (`shapes.padding.xl.layout`) | 32px (`shapes.gap.xl`) | 일반 sub-section |
| `"section"` | 64px (`layout.section.padding`) | 64px (`layout.section.gap`) | Marketing 한 호흡 (Hero · 큰 단락) |

---

## Examples

### Hero — 한 화면 한 호흡

```tsx
<Section tall>
  <Stack gap="xl" align="center">
    <Heading variant="display">Studio UI</Heading>
    <Text variant="lead">디자인 시스템.</Text>
    <Button size="lg">Get started</Button>
  </Stack>
</Section>
```

`tall` 은 `min-height: 100vh` + 자식 세로 가운데 정렬을 한 번에 켠다.

### 배경 색 분리

```tsx
<Section tall><Hero /></Section>
<Section color="subtle"><Features /></Section>
<Section color="elevated"><Testimonials /></Section>
<Section><CTA /></Section>
```

배경은 full-bleed (viewport 끝까지), 컨텐츠는 container 폭으로 가운데 정렬된다.

### `tall` 없이 큰 호흡

```tsx
<Section paddingY="section">
  <FeatureGrid />
</Section>
```

화면 전부를 채우진 않지만 Marketing 호흡 (64px) 으로 padding/gap 을 키운다.

### PageFrame 안의 시퀀스

```tsx
<PageFrame brand={<Logo />} nav={nav}>
  <Section tall>
    <Hero />
  </Section>
  <Section color="subtle">
    <Features />
  </Section>
  <Section paddingY="section">
    <Pricing />
  </Section>
  <Section>
    <CTA />
  </Section>
</PageFrame>
```

---

## Composition rules

- **컨텐츠 소유 금지** — Section 은 layout shell. children 으로 컨텐츠를 받는다. raw HTML 직접 렌더는 절대 안 된다 (절대 규칙 3).
- **`PageFrame` 의 자식 자리** — `PageFrame` 본문은 padding 0 이고 Section 이 호흡을 소유한다. AppFrame 본문에 Section 을 넣지 않는다.
- **`tokens.layout.section` 직접 호출은 Section 만** — 64px 호흡은 Marketing 전용. 다른 컴포넌트가 이 토큰을 직접 호출하면 안 된다.
- **Container 폭은 시스템 소유** — `sectionContainerMaxWidth` (72rem = 1152px) 로 가운데 정렬. children 폭은 호출자가 따로 정하지 않는다.
- **Layout prop forward 안 됨** — Templates 는 자기 자리를 자기가 결정한다.

---

## Responsive behavior

전 사이즈 동일한 구조 — full-bleed 배경 + container 폭 + 좌우 거터 (`shapes.padding.lg.layout`) 로 viewport 끝과 container 사이 호흡 보존. mobile 에서도 같은 padding ladder 가 그대로 적용된다.

---

## Accessibility

- 의미적 landmark 는 부모 [`PageFrame`](./page-frame.md) 의 `<main>` 이 소유. Section 자체는 시각적 그룹 단위.
- 시각적으로 분리된 컨텐츠 그룹이지만 *의미적* 으로 별도 landmark 가 필요하면 children 에서 `Box as="section"` 으로 명시한다.

---

## Related

- [`PageFrame`](./page-frame.md) — Section 시퀀스의 부모. Section 은 PageFrame 안에서만 자연스럽다.
- [`AppFrame`](./app-frame.md) — Section 을 쓰지 않는 아키타입
- [`FocusFrame`](./focus-frame.md) — Section 을 쓰지 않는 아키타입

## See also

- [Layout foundation](../../foundations/layout.md) — `layout.section` 토큰 (64px) · `sectionContainerMaxWidth`
- [Shape foundation](../../foundations/shape.md) — `padding.xl.layout` (32px)
- [Tokens — Shape](../../tokens/shape.md) — section 호흡 정본
- [Editorial identity](../../foundations/editorial-identity.md) — Marketing 잡지 호흡 어휘
