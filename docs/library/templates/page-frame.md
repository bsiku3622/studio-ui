---
title: PageFrame
section: Component Library / Templates
layer: template
category: frame
status: stable
---

# PageFrame

marketing topbar 위로 문서가 스크롤되는 페이지 골격이다. 랜딩 · 마케팅 · 도큐먼트 페이지에 쓴다. 본문에 padding 을 두지 않는다 — 컨텐츠 호흡은 자식 [`Section`](./section.md) 들이 그린다.

```tsx
import { PageFrame, Section } from "@studio-baeks/studio-ui";

<PageFrame brand={<Brand />} nav={navItems} activeNav={current} onNavChange={setCurrent}>
  <Section tall>
    <Hero />
  </Section>
  <Section color="subtle">
    <Features />
  </Section>
</PageFrame>
```

---

## When to use

- **랜딩 · 마케팅 페이지** — Hero · Features · CTA 처럼 한 호흡씩 끊어가는 잡지형 구성.
- **도큐먼트 · 가이드 페이지** — 위→아래 문서 스크롤, sticky topbar.
- **brand + CTA 만 있는 페이지** — `nav` 는 optional. 한 줄짜리 topbar 도 Page 다.

## When not to use

- 지속 sidebar / dock 이 필요하면 [`AppFrame`](./app-frame.md). PageFrame 은 topbar 만 가진다.
- 로그인 · 404 · paywall 처럼 nav 가 없어야 하면 [`FocusFrame`](./focus-frame.md).
- 한 Section 만 그리고 싶다면 `<PageFrame>` 안에 `<Section>` 하나만 두면 된다 — 직접 [`Section`](./section.md) 만 쓰는 건 PageFrame 컨텍스트가 없어 권장하지 않는다.
- 단일 컨텐츠 블록만 필요하다면 Frame 이 아니라 [`Box`](../primitives.md) · [`Stack`](../primitives.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `ReactNode` | — | topbar 좌측 brand 슬롯 (로고 등) |
| `nav` | `ReadonlyArray<FrameNavItem>` | — | 1 tier IA. ≥768px 은 topbar 가로줄, <768px 은 햄버거 → drawer 로 *자동* 전환 |
| `activeNav` | `string` | — | 현재 활성 nav id |
| `onNavChange` | `(id: string) => void` | — | nav 항목 클릭 핸들러 |
| `header` | `ReactNode` | — | topbar 우측 free-form (CTA · sign-in 등) |
| `headerBg` | `"glass" \| "noise" \| "aurora"` | — | topbar 배경 효과 (`BgEffect`) |
| `sticky` | `boolean` | `true` | 스크롤 중 topbar 고정 여부 |
| `footer` | `ReactNode` | — | 페이지 하단 footer band (Section 과 같은 container 폭) |
| `children` | `ReactNode` | — | `<Section>` 시퀀스 |
| `className` | `string` | — | root element class merge |
| `style` | `CSSProperties` | — | root element inline style |

`PageFrame` 의 topbar 와 `AppFrame` 의 `desktopHeaderNav` 는 같은 [`Navbar`](../components/navbar.md) (`HeaderNavBar`) 컴포넌트를 공유한다 — `items / active / onActiveChange` 데이터 API 가 동일하다.

### Shared types

```ts
type FrameNavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  group?: string;
  disabled?: boolean;
  trailing?: string;
};
```

---

## Examples

### Basic — brand + nav + CTA

```tsx
const nav: FrameNavItem[] = [
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "docs", label: "Docs" },
];

<PageFrame
  brand={<Logo />}
  nav={nav}
  activeNav={current}
  onNavChange={setCurrent}
  header={<Button>Get started</Button>}
>
  <Section tall>
    <Hero />
  </Section>
  <Section color="subtle">
    <Features />
  </Section>
  <Section>
    <CTA />
  </Section>
</PageFrame>
```

### Minimal — brand + CTA 만

```tsx
<PageFrame brand={<Logo />} header={<Button>Sign in</Button>}>
  <Section tall>
    <Hero />
  </Section>
</PageFrame>
```

`nav` 가 없어도 topbar 는 그려진다.

### Footer band

```tsx
<PageFrame
  brand={<Logo />}
  nav={nav}
  footer={
    <Inline justify="between">
      <Text muted>© 2026 Studio Baeks</Text>
      <Inline gap="lg">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </Inline>
    </Inline>
  }
>
  <Section tall><Hero /></Section>
</PageFrame>
```

footer band 는 full-bleed bg + 본문과 동일 container 폭으로 정렬된다.

### Non-sticky topbar

```tsx
<PageFrame brand={<Logo />} sticky={false}>
  <Section tall><Hero /></Section>
</PageFrame>
```

---

## Composition rules

- **컨텐츠 소유 금지** — `PageFrame` 은 layout shell. 컨텐츠는 `<Section>` 시퀀스로만 받는다. 본문 자체에는 padding 이 0 — 호흡은 [`Section`](./section.md) 이 소유한다.
- **본문 직접 컨텐츠 지양** — `<Section>` 없이 raw 컴포넌트를 children 으로 넣으면 폭과 거터가 잡히지 않는다. 모든 컨텐츠는 `<Section>` 으로 감싸는 것이 원칙.
- **Nav 는 자동 전환** — desktop topbar ↔ mobile drawer 가 자동이다. 명시적 toggle prop 없음 (최소 선택).
- **Dock 없음** — Marketing 페이지 하단 탭바는 의미 없는 자리. `AppFrame` 에만 dock 어휘가 있다.
- **Layout prop forward 안 됨** — Templates 는 자기 자리를 자기가 결정한다.

---

## Responsive behavior

| Viewport | Topbar | Drawer |
|---|---|---|
| `< 768px` (mobile) | 햄버거 + brand + 우측 header | 햄버거 클릭 → 좌측 슬라이드. nav 항목 세로 목록 |
| `≥ 768px` (tablet/desktop) | brand + nav 가로줄 + 우측 header | — |

`nav` 가 비어 있거나 없으면 mobile 에서도 햄버거가 표시되지 않는다 (topbar 만).

Topbar 와 footer 는 full-bleed bg, 그 안의 content row 는 container 폭 (`sectionContainerMaxWidth` + 좌우 거터) 으로 가운데 정렬. 본문 `<Section>` 들도 같은 container 에 정렬된다.

---

## Accessibility

- Topbar 는 `<header>`, 본문은 `<main>`, footer 는 `<footer>` landmark.
- 햄버거 IconButton 에 `aria-label="Open navigation"`, drawer 닫기에 `aria-label="Close navigation"` 자동.
- active nav 항목은 NavItem 의 `aria-current="page"` 어휘.

---

## Related

- [`AppFrame`](./app-frame.md) — 지속 nav chrome (sidebar/dock) 이 있는 앱 골격
- [`FocusFrame`](./focus-frame.md) — nav 없는 단일 작업
- [`Section`](./section.md) — `PageFrame` 의 컨텐츠 한 호흡 단위 (자식으로 시퀀스)

## See also

- [Get Started / Use AppShell](../../get-started/use-appshell.md) — Frame 선택 처방
- [Layout foundation](../../foundations/layout.md) — section container 폭 · header 토큰
- [Responsive foundation](../../foundations/responsive.md) — 768px 컷오프
- [`Navbar`](../components/navbar.md) — `HeaderNavBar` 데이터 API (AppFrame `desktopHeaderNav` 와 공유)
- [`Drawer`](../components/drawer.md) — mobile drawer 의 렌더 컴포넌트
