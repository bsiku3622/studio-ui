---
title: Layout
section: Foundations
status: draft
---

# Layout — System

> 거주 패키지 `@studio-ui/web` (medium-specific — 공간 결정은 viewport 에 종속. PPT slide 는 자기 layout 을 갖는다).

Layout 시스템이 답하는 질문은 하나다 — **이 컴포넌트가 공간 안에서 어디에, 얼마나, 어떻게 자리하는가.**

Shape 가 내 모양이면 Layout 은 내 위치다. 두 시스템은 값 어휘를 공유할 수 있어도(Shape ladder → Layout inset) prop 의 책임은 별개다 — `padding="md"` 는 Shape, `inset="md"` 는 Layout. 같은 단어라도 책임 시스템이 다르다.

**여기서 다루지 않는 것** — 모양(Shape: padding·radius)·색·시간. ladder 절대값·zIndex tier 수치 전수는 [Tokens / Shape](../tokens/shape.md). Responsive 를 쓰는 법은 [Responsive](./responsive.md). emit 구현은 [Developer Docs](../overview/tour-guide.md).

## Capabilities

Box-level layout prop (Templates 제외 모든 컴포넌트가 forward):

- **자기 크기** — `width·height·minWidth·maxWidth·minHeight`. intent(`full·auto·fit·min·max·screen`) 또는 ladder(`xs`~`xl`, width/height 각자 절대값).
- **자기 위치** — `position`(`relative·absolute·fixed·sticky`) · `inset`(+4 단변, ShapeSizes 재사용) · `zIndex` (tier 6 단 `base·raised·sticky·overlay·modal·toast` — literal number 노출 안 함).
- **자기 기울기** — `tilt`. 3 단 magnitude × 부호(1·2·3° ±). 모양이 아니라 배치(editorial 도판처럼 손으로 놓은 듯). 기능 회전이 아니다.
- **자기 흐름** — `grow·shrink`(boolean) · `selfAlign` · `colSpan`(1..12, 부모 Grid 한정).
- **자기 container** — `clip`(boolean) · `scroll`(`none·y·x·both`). scroll 켜진 축은 `overscroll-behavior: contain` 을 늘 동봉한다 (바운스 체이닝 전파 차단 — opt-out 없음, 시스템이 한 번 정한다).
- **자기 출현** — `srOnly`. 시각 0 점유 + a11y tree 존속. (`display:none` 은 React `{cond && …}`, `aria-hidden` 은 HTML attribute 로 free — 시스템 어휘는 sr-only 하나만 다룬다.)

display-mode 권한(Stack/Inline 의 `align·justify·wrap`, Grid 의 `columns·rows·rowGap·columnGap`)은 해당 Primitive 의 자기 정체성이다 — forward 되지 않는다. `<Avatar columns={3}>` 은 의미가 없다.

## Flex column width

squish 방지용 임의 `minWidth: "13rem"` 류는 쓰지 않는다. 가장 가까운 ladder 단(`minWidth="lg"`)으로 snap 한다 — 임의 px 컬럼 폭은 시스템 위반이고, 새 토큰을 만드는 게 아니라 ladder 로 흡수하는 것이 모델의 의도다 (한 호흡 절대값). ladder 사이에 끼는 값은 디자인을 ladder 쪽으로 당긴다.

## Responsive

모든 Box-level prop 이 `ResponsiveValue<T>` = `T | { mobile, tablet, desktop }` 를 받는다. cascading min-width 메커니즘(mobile=base, tablet/desktop override)이지만 **시스템 정체성은 viewport parity** — 어느 viewport 도 default 가 아니다. CSS 메커니즘이 cascading 일 뿐, 사용자는 어디서 시작해도 자기 값을 선언한다. "mobile 이 base"라고 시스템이 말하지 않는다. 쓰는 법은 [Responsive](./responsive.md).

## No margin — Spacer instead

이 시스템에는 `margin` prop 자체가 부재다. 모든 간격은 부모의 `gap` 또는 자기 `padding` 으로 표현한다. "마지막 자식만 끝으로 밀기" 같은 비대칭 push 는 **`Spacer`** atom 이다 — `grow` 한 빈 Box 의 정직한 명명이다. 간격을 두 가지 방식(margin·gap)으로 표현할 수 있게 두면 선택지가 늘어난다 (철학 ②에 역행).

## Chrome and section

`sidebarWidth`·`modalMaxWidth` 같은 layout chrome 과 96px Marketing 호흡(Section)은 해당 컴포넌트 내부 전용 상수다. width prop 어휘로 노출하면 "sidebar 와 modal 중 뭐가 큰가" 같은 컴포넌트 카탈로그 의존 명명이 prop 에 새어든다 — 의도적으로 닫는다. Section 의 96px 은 5 단 ladder 와 직교한다 (섞이면 ladder 정체성이 깨진다).

## Non-flex containers

`width`·`grow` 는 flex item 의 어휘다. `display: table-cell` 같은 곳에 같은 prop 을 빌려쓰면 겉만 같고 속은 다른 거짓말이 된다. 그래서 DataTable column 등은 값 어휘(`xs..xl`)만 재사용하고 의미는 자기 안에서 닫는다 — 같은 `width="md"` 가 Box 에선 flex item 폭, DataTable 에선 colgroup `<col>` 폭이다. 값은 일관, 구현은 별개다.

## One-way collaboration

Layout 은 Shape 의 값 어휘(`ShapeSizes`·gap·ladder 절대값)를 빌리기만 한다. Shape 가 Layout 의 prop 을 알 필요가 없고 역방향도 없다 — Layout → Shape 일방향 read-only.

## Next

- ladder 절대값 → [Tokens / Shape](../tokens/shape.md)
- viewport 쓰는 법 → [Responsive](./responsive.md)
- Shape ⟂ Layout · 모델 → [Theory](../overview/theory.md)
