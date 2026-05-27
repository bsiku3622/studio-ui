---
title: Motion
section: Foundations
status: draft
---

# Motion

Motion 시스템은 컴포넌트가 변화할 때의 시간을 다룬다. transition 길이, easing 곡선, 어떤 인터랙션이 어떤 시간 패턴을 갖는지의 의미 매핑이 그 자리다. 시간에 관한 결정만 여기서 닫힌다. 5 시스템 중 가장 작고, 의도적으로 가장 단순하다.

패키지는 `studio-ui` 에 있다. 시간 감각은 medium 의 영향을 적게 받는다.

## Mental model

Motion 은 두 층으로 나뉜다. 컴포넌트는 의미 층만 본다.

| 층 | 어휘 | 누가 본다 |
|---|---|---|
| **Primitive** | duration 5 단 · easing 3 단 · loop 2 단 | 시스템 내부만 |
| **Semantic role** | `hover · focus · press · state · enter · exit` 6 종 | 컴포넌트 |

컴포넌트는 반드시 semantic role 만 참조한다. Primitive duration 을 직접 골라 쓰지 않는다. Primitive 직접 사용을 열어두면 컴포넌트마다 "hover 는 fast 인가 instant 인가" 를 다시 정하게 되고, 일관성이 시스템 밖으로 새어 나간다. semantic 한 층이 그 결정을 시스템 안에서 한 번에 끝낸다.

수치 정본은 [Tokens / Motion](../tokens/motion.md) 에 있다. 여기서는 7 role 의 의미와 작동 방식을 다룬다.

## Primitive 어휘

Duration 5 단은 `instant (0ms) · fast (80ms) · base (160ms) · moderate (240ms) · slow (360ms)` 다. 수치 자체보다 수치 간 관계 (fast → base 2×, base → moderate 1.5×) 가 일관성의 근거다.

Easing 3 단은 Material Motion 표준을 따른다.

- `standard` — 양 끝 모두 부드러움. 가장 보편적인 곡선.
- `decelerate` — 끝 부드러움. 들어오는 element 용.
- `accelerate` — 시작 부드러움. 나가는 element 용.

Loop duration 2 종 (`spin: 900ms · pulse: 1400ms`) 은 Spinner · Skeleton 같은 반복 애니메이션의 한 주기다.

## 7 role

앞의 6 은 포인터·상태·생사로 나뉘는 *인터랙션* role 이고, `scroll` 하나만 트리거 축이 다르다 — 입력이 아니라 viewport 진입이 발동시키는 reveal 이다. 여덟 번째가 필요해 보이면 새 카테고리를 발견했거나, 기존 role 중 하나에 매핑될 케이스일 가능성이 크다.

| role | duration | easing | 자리 |
|---|---|---|---|
| `hover` | fast | standard | 입력 hover 상태 |
| `focus` | fast | standard | focus ring 등장 |
| `press` | instant | standard | active 순간 (1px transform offset) |
| `state` | base | standard | prop 변화 전환 (slot-shift 등) |
| `enter` | moderate | decelerate | element 등장 |
| `exit` | moderate | accelerate | element 소멸 |
| `scroll` | `600ms` | decelerate | scroll-timeline reveal (viewport 진입, 0.75rem offset · 80ms stagger) |

`hover · focus · press` 는 입력 상태의 세 모드, `state` 는 prop 변화 전환, `enter · exit` 는 element 의 생사, `scroll` 은 스크롤로 차례차례 드러나는 editorial reveal 이다.

`enter` 와 `exit` 는 같은 시간 (240ms) 이지만 곡선이 반대다. 시야로 들어오는 건 천천히 안착해야 자연스럽고, 빠져나가는 건 빠르게 떠나야 흐름을 막지 않는다. `enter` 에는 0.5rem 의 transform offset 과 0.98 scale 이 함께 묶여 있어 modal · drawer · popover 가 같은 호흡으로 등장한다.

## Two kinds of hover

같은 `:hover` 라도 어떤 면 위인가에 따라 시간이 다르다.

- **Surface 위** — warm overlay layer 가 깔린다. 짧고 표층적인 변화 → `hover` (80ms).
- **Accent slot-shift** — 채도 있는 색이 한 단계 깊어진다. 깊은 변화 → `state` (160ms).

이 시간 차가 cream 의 부드러움 정체성이다. 색 메커니즘은 [Color](./color.md), 발동 조건은 [Interaction](./interaction.md) 이 답한다.

## 런타임 override 가 없다

Color 와 Shape 는 Provider 가 런타임에 테마를 다시 가리킨다. Motion 에는 그런 런타임 override 가 없다. `motion.hover` 의 시간은 어느 컴포넌트에서도 같고, 앱 전역에서 바뀌지 않는다. 시간 값은 정적 CSS 에 ms · cubic-bezier 문자열로 들어간다 (`transition: opacity 160ms cubic-bezier(0.4, 0, 0.2, 1)`). 외부에서 시간을 건드릴 경로는 의도적으로 닫혀 있다.

단 하나의 예외는 `prefers-reduced-motion: reduce` 다. OS 설정 변경에 즉시 반응해야 해서 CSS 차원이어야 한다. 모든 transition · animation duration 을 0 에 가깝게 만드는 미디어 쿼리가 전역에 한 번 적용된다. 컴포넌트 개별 대응은 불필요하다.

이 단순함은 의도된 결정이다. "이 앱은 모든 모션 1.5x" 같은 요구가 생기면, 그건 Motion 이 Provider prop 을 받는 시스템으로 승격되어야 한다는 신호다.

## Next

- [Tokens / Motion](../tokens/motion.md)
- [Interaction](./interaction.md)
- [Color](./color.md)
