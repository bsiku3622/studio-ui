---
title: FocusFrame
section: Component Library / Templates
layer: template
category: frame
status: stable
---

# FocusFrame

nav 가 없는 단일 작업 한 칸이다. 로그인 · 가입 · 비밀번호 복구 · onboarding 한 단계 · paywall · 404 · 전체화면 empty/error 처럼 다른 곳으로의 길찾기를 차단하고 한 가지 일에 집중하게 하는 페이지에 쓴다.

```tsx
import { FocusFrame, Card } from "@studio-baeks/studio-ui";

<FocusFrame header={<Logo />} footer={<TermsLink />} width="md">
  <Card padding="xl">
    <SignInForm />
  </Card>
</FocusFrame>
```

children 은 `Card` 로 자동 감싸이지 않는다. 카드 모양이 필요한지는 호출자가 결정한다 (404 는 카드가 아니다).

---

## When to use

- **인증 페이지** — login · signup · password recover · 2FA.
- **Onboarding 단일 단계** — 다른 곳으로 새지 않게 한 단계만 보이는 화면.
- **Paywall · gate** — 결제·권한 가드.
- **404 · 전체화면 empty/error** — 길을 잃었을 때 한 화면.

## When not to use

- 지속 nav 가 필요한 앱 화면이면 [`AppFrame`](./app-frame.md).
- topbar + 스크롤 컨텐츠가 있는 마케팅 페이지라면 [`PageFrame`](./page-frame.md).
- 모달이 더 맞는 경우 (다른 화면 위에 띄우는 일회성 작업) 라면 [`Modal`](../components/modal.md) — FocusFrame 은 *페이지 자체* 가 단일 작업일 때.
- 컨텐츠 블록 배치만 필요하다면 Frame 이 아니라 [`Box`](../primitives.md) · [`Stack`](../primitives.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `header` | `ReactNode` | — | 본문 위 헤더 슬롯 (logo · title). 가운데 정렬 |
| `footer` | `ReactNode` | — | 본문 아래 footer 슬롯 (legal · credit). 가운데 정렬, caption 사이즈 muted |
| `width` | `"sm" \| "md" \| "lg" \| "xl"` | `"xl"` | 중앙 칸 max-width. width ladder 재사용 |
| `children` | `ReactNode` | — | 본문 |
| `className` | `string` | — | root element class merge |
| `style` | `CSSProperties` | — | root element inline style |

```ts
type FocusFrameWidth = "sm" | "md" | "lg" | "xl";
```

---

## Examples

### Sign-in

```tsx
<FocusFrame
  header={<Logo />}
  footer={<Text variant="caption" muted>© 2026 Studio Baeks</Text>}
  width="md"
>
  <Card padding="xl">
    <Stack gap="lg">
      <Heading>Sign in</Heading>
      <Form>...</Form>
    </Stack>
  </Card>
</FocusFrame>
```

### 404 — 카드 없이

```tsx
<FocusFrame width="lg">
  <Stack gap="lg" align="center">
    <Heading variant="display">404</Heading>
    <Text>찾을 수 없는 페이지입니다.</Text>
    <Button>홈으로</Button>
  </Stack>
</FocusFrame>
```

children 은 카드로 강제 wrap 되지 않으므로 404 처럼 *카드가 아닌* 자리도 자연스럽다.

### Paywall — 좁은 폭

```tsx
<FocusFrame header={<Logo />} width="sm">
  <Card padding="xl">
    <PaywallContent />
  </Card>
</FocusFrame>
```

### Onboarding 단계

```tsx
<FocusFrame
  header={<ProgressBar value={2} max={4} />}
  footer={<Inline gap="md"><Button variant="ghost">Back</Button><Button>Next</Button></Inline>}
  width="md"
>
  <OnboardingStep />
</FocusFrame>
```

---

## Composition rules

- **컨텐츠 소유 금지** — `FocusFrame` 은 layout shell. children 을 `Card` 로 자동 감싸지 않는다 — 카드가 필요하면 호출자가 명시한다.
- **Nav 어휘 없음** — sidebar · drawer · dock · topbar nav 어휘가 일절 없다. 다른 곳으로의 길찾기를 차단하는 것이 정체성.
- **가운데 정렬 1 칸** — root 는 viewport 기준 가운데 정렬 (가로/세로 모두). header · children · footer 가 세로 stack.
- **Layout prop forward 안 됨** — Templates 는 자기 자리를 자기가 결정한다.

---

## Responsive behavior

전 사이즈 동일 — viewport 가운데 정렬, `width` ladder 로 max-width 만 잡는다. mobile 에서도 nav 어휘가 따로 추가되지 않는다.

root 는 `min-height: 100dvh` + flex center 라 viewport 만큼의 높이를 항상 채운다.

---

## Accessibility

- Header / footer / children 은 자연스러운 reading order 로 세로 배치.
- nav landmark 없음 — 다른 화면으로의 link 가 없는 것이 정체성. 빠져나갈 link 가 있다면 footer 슬롯에 명시 (예: "Cancel" · "Back to home").

---

## Related

- [`AppFrame`](./app-frame.md) — 지속 nav chrome (sidebar/dock) 이 있는 앱 골격
- [`PageFrame`](./page-frame.md) — marketing topbar + scroll content

## See also

- [Get Started / Use AppShell](../../get-started/use-appshell.md) — Frame 선택 처방
- [Layout foundation](../../foundations/layout.md) — width ladder
- [`Card`](../molecules/card.md) — 카드 모양이 필요할 때 children 으로 wrap
- [`Modal`](../components/modal.md) — 다른 화면 위에 띄우는 일회성 작업
