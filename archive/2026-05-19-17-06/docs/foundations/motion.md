---
title: Motion
section: Foundations
status: draft
---

# Motion — System

> 거주 패키지 `@studio-ui/core` (medium-agnostic — 인터랙션 시간 감각은 medium 영향이 적다).

Motion 시스템은 컴포넌트가 변화할 때의 **모든 시간**을 단독으로 책임진다 — transition 의 길이, easing 곡선, 어떤 인터랙션이 어떤 시간 패턴을 갖는지의 의미 매핑(role).

**여기서 다루지 않는 것** — hover 의 색(Color)·형태(Shape)·무엇을 transition 할지(컴포넌트 정적 CSS 의 `transition-property`). 발동 조건은 [Interaction](./interaction.md). ms·cubic-bezier 값 전수는 [Tokens / Motion](../tokens/motion.md). 빌드 시 인라인 메커니즘은 [Developer Docs / Build System · Runtime](../overview/tour-guide.md). 5 시스템 중 가장 작고, 의도적으로 가장 단순하다.

## Two layers

- **Primitive** — duration 5 종(`instant·fast·base·moderate·slow`) + easing 3 종(`standard·decelerate·accelerate`) + loop duration 2 종(`spin·pulse`). 수치 자체보다 수치 간 관계(fast→base 2×, base→moderate 1.5×)가 일관성이다. easing 은 Material Motion 표준이다.
- **Semantic Token** — `hover·focus·press·state·enter·exit` 6 종. Primitive 둘을 묶은 `{ duration, easing }` (+ `enter·press` 는 transform offset·scale).

컴포넌트는 **반드시 Semantic Token 만** 참조한다. Primitive 직접 사용은 금지다 — 허용하면 컴포넌트마다 "hover 에 fast 인가 instant 인가"를 매번 정하게 되어 일관성이 시스템 밖(작성자 머리)으로 옮겨간다. Semantic 한 층이 그 결정을 시스템 안에서 한 번에 끝낸다.

## Why six

UI 인터랙션의 정준 분류다 — hover·focus·press 는 입력 상태의 세 모드, `state` 는 prop 변화 전환, `enter·exit` 는 element 의 생사다. 일곱 번째가 필요해 보이면 새 카테고리를 발견했거나(대개) 기존 여섯 중 하나에 매핑될 케이스다.

`enter`(decelerate, 끝 부드러움)와 `exit`(accelerate, 시작 부드러움)는 같은 시간이지만 곡선이 반대다 — 시야로 들어오는 건 천천히 안착해야 자연스럽고, 빠져나가는 건 빠르게 떠나야 흐름을 막지 않는다.

## Two kinds of hover

같은 `:hover` 라도 어떤 면 위인가에 따라 시간이 다르다.

- **Surface 위** — 무채면에 warm overlay layer 가 깔린다. 짧고 표층적 → `fast`.
- **Accent slot-shift** — 채도 있는 색이 한 단계 깊어진다. 깊은 변화 → `state`(느림).

이 시간차가 cream 의 부드러움 정체성이다. 색은 var 로 살아 모드 전환 시 자동 반전되고, 시간은 빌드 시 박혀 변하지 않는다 — 컴포넌트는 두 토큰을 한 줄에 합치기만 한다.

## No CSS var emit

Color/Shape 는 Provider 가 런타임에 var 포인터를 다시 가리켜야 해서 CSS var 로 산다. Motion 은 그런 런타임 override 가 없다 — `motion.hover` 의 시간은 어느 컴포넌트에서도 같고 앱 전역에서 한 번도 안 바뀐다. 그래서 빌드 시 TS 상수가 정적 CSS 에 ms·cubic-bezier 문자열로 인라인된다 (`transition: … 160ms cubic-bezier(...)`). JS 번들에 motion 객체가 안 남는다.

단 하나의 예외는 `prefers-reduced-motion: reduce` 다 — OS 설정 변경에 즉시 반응해야 해서 CSS 차원이어야 한다. 전 transition·animation duration 을 0 에 가깝게 만드는 미디어 쿼리 한 블록이 빌드 시 globals.css 에 박힌다. 컴포넌트 개별 대응은 불필요하다.

이 단순함은 의도된 결정이다. "이 앱은 모든 모션 1.5x" 같은 요구가 생기면, 그건 Motion 이 Provider prop 을 받는 시스템으로 승격되어야 한다는 신호다. 그 전까지 외부에서 시간을 건드릴 경로를 의도적으로 닫는다.

## Next

- 값 전수 → [Tokens / Motion](../tokens/motion.md)
- 발동 조건 → [Interaction](./interaction.md) · hover 색 → [Color](./color.md)
- 모델 → [Theory](../overview/theory.md)
