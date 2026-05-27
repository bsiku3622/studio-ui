---
title: Tokens / Motion
section: Tokens
status: draft
---

# Tokens / Motion

모든 모션 값의 정본이다. 개념·role 매핑은 [Foundations / Motion](../foundations/motion.md), 빌드 시 인라인 메커니즘은 [Developer Docs / Build System](../overview/tour-guide.md) 가 맡는다. 다른 도메인과 달리 Motion 은 CSS var 로 emit 되지 않고 빌드 시 정적 CSS 에 literal 로 인라인된다.

## Duration primitive

| 이름 | 값 | 용도 |
|---|---|---|
| `instant` | 0ms | 시각적 동시 (피드백 즉시) |
| `fast` | 80ms | 짧은 micro (Surface hover overlay · press) |
| `base` | 160ms | 일반 state 전환 (Accent slot-shift · border · color) |
| `moderate` | 240ms | 진입 모션 (modal · drawer enter) |
| `slow` | 360ms | 큰 면적 변화 (page transition · large overlay) |

수치 자체보다 수치 간 관계가 일관성이다 — instant→fast 큰 도약, fast→base 2×, base→moderate 1.5×.

## Easing primitive

| 이름 | 값 | 의도 |
|---|---|---|
| `standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | symmetric — state 변화 |
| `decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | 끝 부드러움 — enter |
| `accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | 시작 부드러움 — exit |

Material Motion 표준 셋이다.

## Loop duration

무한 반복 애니메이션의 1 주기. transition duration 과 별도 축이다 (transition 은 상태 전이, loop 는 반복 주기 — 합치면 360ms 상한이 루프를 막는다).

| 이름 | 값 | 용도 |
|---|---|---|
| `spin` | 900ms | Spinner 회전 1 바퀴 |
| `pulse` | 1400ms | Skeleton pulse 1 주기 |

## Semantic role

6 role × `{duration, easing}`. `enter`·`press` 는 transform offset·scale 도 갖는다 (keyframe 이 직접 인라인).

| role | duration · easing | offset · scale | 컴포넌트 상황 |
|---|---|---|---|
| `motion.hover` | fast · standard (80ms) | — | Surface overlay 깔림 |
| `motion.focus` | fast · standard (80ms) | — | focus ring 등장 |
| `motion.press` | instant · standard (0ms) | offset `1px` | active transform |
| `motion.state` | base · standard (160ms) | — | Accent slot-shift · checked · selected · border/color |
| `motion.enter` | moderate · decelerate (240ms) | offset `0.5rem` · scale `0.98` | mount · 펼침 |
| `motion.exit` | moderate · accelerate (240ms) | — | unmount · 닫힘 |

`enter.offset` 방향(부호)은 keyframe 이 정한다 (Toast +Y, CommandPalette −Y). `motion.hover`(80ms — Surface alpha)와 `motion.state`(160ms — Accent slot-shift)의 시간 차이가 cream 의 부드러움 정체성이다.

## How to use

```ts
tokens.motion.state.duration   // "160ms" — literal (CSS var 아님)
tokens.motion.state.easing     // "cubic-bezier(0.4, 0, 0.2, 1)"
tokens.motion.loop.spin        // "900ms"
```

`atoms/*.css.ts` 가 빌드 시 이 값을 정적 CSS 문자열로 인라인한다. JS 번들에 motion 객체가 남지 않는다.

## Next

- 개념·role 매핑 → [Foundations / Motion](../foundations/motion.md)
- 인라인 메커니즘 → [Developer Docs / Build System](../overview/tour-guide.md)
