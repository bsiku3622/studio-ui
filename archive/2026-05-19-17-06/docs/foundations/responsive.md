---
title: Responsive
section: Foundations
status: draft
---

# Responsive

Studio UI 는 모바일 · 태블릿 · 데스크탑을 한 시스템으로 다룬다. 모바일 전용 패키지나 별도 컴포넌트 카탈로그가 없다 — `@studio-ui/web` 한 묶음이 세 viewport 를 모두 책임진다. clamp · breakpoint 의 emit 구현은 [Developer Docs](../overview/tour-guide.md), Layout 시스템의 책임은 [Layout System](./layout.md) 이 맡는다.

## Viewport parity

흔한 디자인 시스템은 desktop-primary 또는 mobile-first 중 하나를 default 로 정한다. Studio UI 는 그 결정을 하지 않는다. mobile · tablet · desktop 은 같은 1급 시민이고, 어디서 시작하든 시스템은 자기 답을 갖는다 — 학생용 모바일 앱과 SaaS 데스크탑 dashboard 가 같은 시스템으로 답해야 한다는 것이 동기다. CSS 메커니즘은 cascading min-width(작은 viewport=base, 큰 viewport=override)지만, 이는 구현일 뿐 정체성이 아니다.

## Breakpoints

| breakpoint | 범위 | 의미 |
|---|---|---|
| `mobile` | < 768px | 스마트폰 (base — `@media` 없음) |
| `tablet` | 768~1279px | iPad 등 |
| `desktop` | ≥ 1280px | 노트북·데스크탑 (3-column dashboard) |

`768px` = iPad mini portrait 시작점, `1280px` = 3-column dashboard 가 자연스러운 폭. 호스트 앱이 임의 breakpoint 를 추가·변경하는 것은 막혀 있다 — 더 미세한 분기가 필요하면 보통 컴포넌트의 자기 적응이 부족한 것이지 breakpoint 가 부족한 것이 아니다.

## Four adaptation mechanisms

| 메커니즘 | 누가 책임 | 사용자 결정 |
|---|---|---|
| Heading-tier(display~h4) `clamp()` | 시스템 (Text) | 없음 — variant 만 |
| Text `body` viewport bump | 시스템 (Text) | 없음 — variant 만 |
| Viewport-agnostic 어휘 컴포넌트 | 시스템 (컴포넌트) | 없음 |
| Layout prop 의 `ResponsiveValue<T>` | 사용자 | viewport 별 선언 |

앞의 셋은 자동 적응이다. heading-tier 는 `clamp(min, vw, max)` 로 단조 변이하고(위계는 모든 viewport 에서 유지), `body` 는 mobile 14px / tablet+ 13px(mobile 가독성 ↔ 작업 도구 호흡), `Dock`·`Sidebar` 같은 컴포넌트는 viewport 마다 자기 역할을 갖는다. 사용자가 viewport 별 결정을 내리는 것은 네 번째 하나뿐이다.

## ResponsiveValue

```ts
type ResponsiveValue<T> = T | Partial<Record<"mobile" | "tablet" | "desktop", T>>;
```

`Box` 가 forward 하는 모든 layout prop 과 Stack/Inline/Grid 의 배치 prop 이 이를 받는다.

```tsx
<Box width="full" />                              // 모든 viewport
<Box width={{ mobile: "full", desktop: "lg" }} /> // mobile·tablet=full, desktop=lg (cascading)
<Box width={{ tablet: "lg" }} />                  // mobile=unset, tablet+=lg
<Stack gap={{ mobile: "sm", tablet: "md", desktop: "lg" }} />
```

key 의 부재와 명시의 차이가 중요하다 — 명시되지 않은 key 는 작은 viewport 값을 cascading 으로 이어받는다.

## Common patterns

```tsx
// 모바일 1 column → 데스크탑 grid
<Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">…</Grid>

// 데스크탑 sticky 헤더
<Box position={{ desktop: "sticky" }} insetTop={{ desktop: "md" }} zIndex={{ desktop: "sticky" }}>…</Box>

// 모바일 가득 → 데스크탑 가독 폭 제한
<Box width="full" maxWidth={{ desktop: "lg" }}>…</Box>

// 모바일에서만 시각 숨김 (a11y tree 존속)
<Text srOnly={{ mobile: true }}>현재 페이지: 대시보드</Text>
```

## Pitfalls

- `width="lg"` 와 `width={{ mobile: "lg" }}` 는 같은 결과다 (mobile 키는 base, `@media` 없이 emit).
- `{ tablet: "lg" }` 만 적으면 mobile 은 unset 이다. mobile base 가 필요하면 `{ mobile: …, tablet: "lg" }`.
- `size="md"` 는 컴포넌트 형태 위계라 viewport 와 직교한다 — mobile 에서 자동으로 작아지지 않는다. App-level scale toggle 은 의도적으로 없다. 필요하면 `size` 로 직접 다른 단계를 고른다.
- `Text` 는 `size` prop 이 없다 — variant 가 size 역할을 하고 clamp 가 viewport 를 자동으로 다룬다.

## Next

- Layout prop 전반 → [Layout System](./layout.md)
- 글자의 viewport 적응 → [Shape System](./shape.md)
