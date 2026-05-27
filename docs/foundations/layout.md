---
title: Layout
section: Foundations
status: draft
---

# Layout

Layout 시스템이 답하는 질문은 하나다. 이 컴포넌트가 공간 안에서 어디에, 얼마나, 어떻게 자리하는가.

Shape 가 "내 모양" 이면 Layout 은 "내 위치" 다. 두 시스템은 값 어휘를 공유할 수 있지만 (Shape ladder 가 Layout inset 으로 들어온다) prop 의 책임은 별개다. `padding="md"` 는 Shape, `inset="md"` 는 Layout 이다. 같은 단어라도 책임 시스템이 다르다.

패키지는 `studio-ui` 에 있다. 공간 결정은 viewport 에 종속되고, PPT slide 는 자기 layout 을 갖는다.

## Mental model

Layout 은 Box 가 forward 하는 prop 집합이다. Templates 를 제외한 모든 컴포넌트가 받는다. 한 컴포넌트는 다음 6 가지 자리를 자기 자신에 대해 결정한다.

| 자리 | 무엇을 정하나 |
|---|---|
| 자기 크기 | width · height · minWidth · maxWidth · minHeight |
| 자기 위치 | position · inset (+ 4 단변) · zIndex |
| 자기 기울기 | tilt |
| 자기 흐름 | grow · shrink · selfAlign · colSpan |
| 자기 container | clip · scroll |
| 자기 출현 | srOnly |

display-mode 권한 (Stack/Inline 의 `align · justify · wrap`, Grid 의 `columns · rows · rowGap · columnGap`) 은 해당 Primitive 의 자기 정체성이다. forward 되지 않는다. `<Avatar columns={3}>` 은 의미가 없다.

수치 정본은 [Tokens / Shape](../tokens/shape.md) 의 layout 절에 있다. 여기서는 prop 의 의미와 그들이 한 시스템으로 묶인 이유를 다룬다.

## 자기 크기

`width · height` 는 두 어휘를 받는다.

- **intent** — `full · auto · fit · min · max · screen`. CSS 의 의미를 시스템 어휘로 끌어올린 자리.
- **ladder** — `xs · sm · md · lg · xl`. width 와 height 는 절대값이 다르지만 같은 5 단 이름을 공유한다.

`minWidth · maxWidth · minHeight` 도 같은 어휘를 받는다. `"0"` 은 flex item 의 min-width 안전판이다. squish 방지가 필요한 자리에서 쓴다.

squish 방지용 임의 `minWidth: "13rem"` 류는 쓰지 않는다. 가장 가까운 ladder 단 (`minWidth="lg"`) 으로 snap 한다. 임의 px 컬럼 폭은 시스템 위반이고, 새 토큰을 만드는 것이 아니라 ladder 로 흡수하는 것이 모델의 의도다. ladder 사이에 끼는 값은 디자인을 ladder 쪽으로 당긴다.

## 자기 위치

`position` 은 4 키 (`relative · absolute · fixed · sticky`) 를 받는다. `inset` 은 ShapeSizes ladder 를 재사용하고 `"0"` 을 추가로 받는다. `insetTop · insetRight · insetBottom · insetLeft` 4 단변도 같은 어휘를 받는다.

`zIndex` 는 literal number 를 받지 않는다. 6 단 tier 어휘만 받는다.

```
base (0) · raised (10) · sticky (20) · overlay (30) · modal (40) · toast (50)
```

literal 을 막은 이유는 zIndex 가 컴포넌트 사이의 *전역 순서* 이기 때문이다. 한 자리에서 999 를 적으면 다른 자리에서 1000 을 적게 되고, 결국 어디가 위인지 시스템 밖으로 새어 나간다.

## 자기 기울기

`tilt` 는 회전 transform 이다. 3 단 magnitude × 부호 (`xs · sm · md · -xs · -sm · -md` = 1 · 2 · 3deg ±). editorial 도판처럼 손으로 놓은 듯한 배치를 위한 자리다. 기능 회전이 아니다. position · inset 가족이고, Shape facet 도 아니다.

## 자기 흐름

`grow · shrink` 는 boolean. `selfAlign` 은 `start · center · end · stretch · baseline` 5 키. `colSpan` 은 1~12 범위의 number 로, 부모 Grid 의 column 수만큼 차지한다.

## 자기 container

`clip` 은 boolean. `scroll` 은 `none · y · x · both`. scroll 이 켜진 축은 `overscroll-behavior: contain` 을 늘 동봉한다. 바운스 체이닝 전파 차단이 시스템 기본이다.

## 자기 출현

`srOnly` 는 boolean. 시각 0 점유 + a11y tree 존속. `display: none` 은 React 의 `{cond && ...}`, `aria-hidden` 은 HTML attribute 로 free 다. 시스템 어휘는 sr-only 한 자리만 다룬다.

## Responsive

모든 Box-level layout prop 은 `ResponsiveValue<T>` 를 받는다.

```ts
type ResponsiveValue<T> = T | Partial<Record<"mobile" | "tablet" | "desktop", T>>;
```

cascading min-width 메커니즘 (mobile 이 base, tablet/desktop 이 override) 이지만 **시스템 정체성은 viewport parity** 다. 어느 viewport 도 default 가 아니다. 사용자는 어디서 시작해도 자기 값을 선언한다. 자세한 패턴은 [Responsive](./responsive.md).

## margin 이 없다

이 시스템에는 `margin` prop 이 없다. 모든 간격은 부모의 `gap` 또는 자기 `padding` 으로 표현한다.

"마지막 자식만 끝으로 밀기" 같은 비대칭 push 는 `Spacer` atom 이 맡는다. `grow` 한 빈 Box 에 이름을 붙인 것이다. 간격을 두 가지 방식 (margin · gap) 으로 표현할 수 있게 두면 선택지가 두 배가 된다. 최소 선택 원칙의 반대 방향이다.

## chrome 과 section 은 prop 이 아니다

`sidebarWidth · modalMaxWidth · tooltipMaxWidth · docsContentMaxWidth · sectionContainerMaxWidth · appShellHeaderHeight` 같은 layout chrome 토큰은 해당 컴포넌트 내부 전용 상수다. width prop 어휘로 노출하지 않는다. 노출하면 "sidebar 와 modal 중 뭐가 큰가" 같은 컴포넌트 카탈로그 의존 명명이 prop 에 새어든다.

Section 의 64px 호흡 (Marketing breath) 도 layout prop 으로 노출되지 않는다. 5 단 ladder 와 직교하는 자리이고, `Section` 템플릿만 이 값을 직접 호출한다.

## non-flex container

`width · grow` 는 flex item 의 어휘다. `display: table-cell` 같은 곳에 같은 prop 을 빌려 쓰면 겉만 같고 속은 다른 거짓말이 된다. `DataTable` column 등은 값 어휘 (`xs..xl`) 만 재사용하고 의미는 자기 안에서 닫는다. 같은 `width="md"` 가 Box 에서는 flex item 폭, DataTable 에서는 colgroup `<col>` 폭이다. 값은 일관, 구현은 별개다.

## Next

- [Tokens / Shape](../tokens/shape.md)
- [Responsive](./responsive.md)
- [Shape](./shape.md)
