---
title: Responsive
section: Foundations
status: draft
---

# Responsive

Studio UI 는 mobile · tablet · desktop 을 한 시스템으로 다룬다. 모바일 전용 패키지나 별도 컴포넌트 카탈로그는 없다. `studio-ui` 한 묶음이 세 viewport 를 모두 맡는다.

## Viewport parity

흔한 디자인 시스템은 desktop-primary 또는 mobile-first 중 하나를 default 로 정한다. Studio UI 는 그 결정을 하지 않는다.

mobile · tablet · desktop 은 같은 1 급 시민이고, 어디서 시작하든 시스템은 자기 답을 갖는다. 학생용 모바일 앱과 SaaS 데스크탑 dashboard 가 같은 시스템 안에서 답을 찾아야 한다는 것이 동기다. CSS 메커니즘은 cascading min-width (작은 viewport = base, 큰 viewport = override) 이지만, 이는 구현일 뿐 정체성이 아니다.

## Breakpoints

| breakpoint | 범위 | 의미 |
|---|---|---|
| `mobile` | < 768px | 스마트폰 (base — `@media` 없음) |
| `tablet` | 768~1279px | iPad 등 태블릿 |
| `desktop` | ≥ 1280px | 노트북 · 데스크탑 (3-column dashboard) |

`768px` 는 iPad mini portrait 의 시작점, `1280px` 는 3-column dashboard 가 자연스러운 폭이다. 호스트 앱이 임의 breakpoint 를 추가하거나 변경하는 것은 막혀 있다. 더 미세한 분기가 필요하다면 보통 breakpoint 가 부족한 것이 아니라 컴포넌트의 자기 적응이 부족한 것이다.

## 4 가지 적응 메커니즘

viewport 별 동작은 네 자리에서 결정된다. 사용자가 결정하는 자리는 한 자리뿐이다.

| 메커니즘 | 책임 | 사용자 결정 |
|---|---|---|
| Heading-tier (display ~ h4) `clamp()` | 시스템 (Text) | 없음 — variant 만 고른다 |
| Viewport 별 chrome 컴포넌트 | 시스템 (Sidebar · Dock 등) | 없음 — 컴포넌트 선택만 |
| `useBreakpoint` 로 JS 분기 | 시스템 + 사용자 | 분기 자리만 |
| Layout prop 의 `ResponsiveValue<T>` | 사용자 | viewport 별 선언 |

heading-tier 는 `clamp(min, vw, max)` 로 단조 변이한다. 위계는 모든 viewport 에서 유지되고, `Text variant="h1"` 한 prop 이 mobile~desktop 의 크기를 동시에 결정한다. `Dock · Sidebar · Drawer` 같은 chrome 컴포넌트는 viewport 마다 자기 역할을 갖는다.

사용자가 viewport 별 값을 직접 선언하는 자리는 `ResponsiveValue` 한 자리다.

## ResponsiveValue

모든 Box-level layout prop 과 Stack · Inline · Grid 의 display-mode prop 이 이 타입을 받는다.

```ts
type ResponsiveValue<T> = T | Partial<Record<"mobile" | "tablet" | "desktop", T>>;
```

단일 값을 적으면 모든 viewport 에 적용된다. 객체로 적으면 명시된 viewport 만 emit 되고, 명시되지 않은 키는 작은 viewport 값을 cascading 으로 이어받는다.

```tsx
<Box width="full" />                              // 모든 viewport
<Box width={{ mobile: "full", desktop: "lg" }} /> // mobile · tablet = full, desktop = lg
<Box width={{ tablet: "lg" }} />                  // mobile = unset, tablet+ = lg
<Stack gap={{ mobile: "sm", tablet: "md", desktop: "lg" }} />
```

key 의 부재와 명시의 차이가 중요하다. `{ tablet: "lg" }` 만 적으면 mobile 은 unset 상태로 남는다. mobile base 가 필요하면 `{ mobile: ..., tablet: "lg" }` 로 명시한다. `width="lg"` 와 `width={{ mobile: "lg" }}` 는 같은 결과다. mobile 키는 base 라 `@media` 없이 emit 된다.

`size="md"` 는 컴포넌트 형태 위계라 viewport 와 직교한다. mobile 에서 자동으로 작아지지 않는다. App-level scale toggle 은 시스템에 없다. viewport 별로 다른 단계가 필요하면 `size` 로 직접 다른 단계를 고른다.

## Common patterns

mobile 1 column 에서 desktop grid 로 넓혀가는 패턴.

```tsx
<Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">…</Grid>
```

desktop 에서만 sticky 헤더가 되는 패턴.

```tsx
<Box
  position={{ desktop: "sticky" }}
  insetTop={{ desktop: "md" }}
  zIndex={{ desktop: "sticky" }}
>
  …
</Box>
```

mobile 은 가득, desktop 은 가독 폭 제한.

```tsx
<Box width="full" maxWidth={{ desktop: "lg" }}>…</Box>
```

mobile 에서만 시각적으로 숨기고 a11y tree 에는 남기는 패턴.

```tsx
<Text srOnly={{ mobile: true }}>현재 페이지: 대시보드</Text>
```

## JS 분기 — useBreakpoint

CSS 로 표현이 어려운 분기 (예: 다른 컴포넌트를 렌더) 가 필요할 때만 React 차원으로 내려간다.

```tsx
import { useBreakpoint } from "@studio-baeks/studio-ui";

const bp = useBreakpoint();           // "mobile" | "tablet" | "desktop"
return bp === "mobile" ? <Dock … /> : <Sidebar … />;
```

`readBreakpoint()` 는 hook 이 아닌 동기 read 다. SSR 에서는 `"desktop"` 을 반환한다.

JS 분기는 마지막 수단이다. 같은 결과를 `ResponsiveValue` 로 만들 수 있다면 그 쪽이 단순하다.

## Next

- [Layout](./layout.md)
- [Shape](./shape.md)
- [Theming](./theming.md)
