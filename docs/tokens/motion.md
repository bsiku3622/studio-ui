---
title: Tokens / Motion
section: Tokens
status: draft
---

# Tokens / Motion

모든 모션 값의 정본이다. 개념 · role 매핑은 [Foundations / Motion](../foundations/motion.md), 빌드 시 인라인 메커니즘은 [Developer Docs / Build System](/developer-docs/build-system) 가 맡는다.

Motion 은 다른 도메인과 다르다. CSS var 로 노출되지 않으므로 런타임 테마 전환의 대상이 아니다. 값은 정적 CSS 에 직접 들어간다.

토큰은 두 축 (`duration · easing`) 의 primitive 와 그 둘을 묶은 7 개의 semantic role, 그리고 무한 반복 전용 loop duration 2 종으로 구성된다.

## Duration primitive

5 단. 수치 자체보다 단계 간 비율이 중요하다. `instant → fast` 는 큰 도약, `fast → base` 는 2 배, `base → moderate` 는 1.5 배다.

| 이름 | 값 | 용도 |
|---|---|---|
| `instant` | `0ms` | 시각적 동시 (피드백 즉시) |
| `fast` | `80ms` | 짧은 micro (Surface hover overlay · press) |
| `base` | `160ms` | 일반 state 전환 (Accent slot-shift · border · color) |
| `moderate` | `240ms` | 진입 모션 (Modal · Drawer enter) |
| `slow` | `360ms` | 큰 면적 변화 (page transition · large overlay) |

TS 경로: `tokens.motion.{role}.duration` (role 매핑은 아래). primitive 직접 참조는 없다. 컴포넌트는 항상 role 로 접근한다.

## Easing primitive

3 종. Material Motion 표준 세트다.

| 이름 | 값 | 의도 |
|---|---|---|
| `standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | symmetric — state 변화 |
| `decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | 끝이 부드럽다 — enter |
| `accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | 시작이 부드럽다 — exit |

TS 경로: `tokens.motion.{role}.easing`.

## Loop duration

무한 반복 애니메이션의 1 주기. transition duration 과 별도 축이다. transition 은 상태 전이, loop 는 반복 주기다. 두 축을 합치면 360ms 의 상한이 루프를 막아버린다.

| 이름 | 값 | 용도 |
|---|---|---|
| `spin` | `900ms` | Spinner 회전 1 바퀴 |
| `pulse` | `1400ms` | Skeleton pulse 1 주기 |

TS 경로: `tokens.motion.loop.{spin|pulse}`.

## Semantic role

7 role × `{duration, easing}`. `enter` · `press` · `scroll` 은 transform 의 `offset` (와 `scale` · `stagger`) 도 함께 묶는다 (keyframe 이 직접 인라인된다).

| role | duration · easing | offset · scale | 컴포넌트 상황 |
|---|---|---|---|
| `motion.hover` | fast · standard (80ms) | — | Surface overlay 깔림 |
| `motion.focus` | fast · standard (80ms) | — | focus ring 등장 |
| `motion.press` | instant · standard (0ms) | offset `1px` | active transform |
| `motion.state` | base · standard (160ms) | — | Accent slot-shift · checked · selected · border / color |
| `motion.enter` | moderate · decelerate (240ms) | offset `0.5rem` · scale `0.98` | mount · 펼침 |
| `motion.exit` | moderate · accelerate (240ms) | — | unmount · 닫힘 |
| `motion.scroll` | `600ms` · decelerate | offset `0.75rem` · stagger `80ms` | scroll-timeline reveal (viewport 진입) |

`scroll.duration` 은 transition primitive (상한 360ms) 를 넘는 `600ms` literal 이다 — viewport reveal 은 별도 호흡이라 duration 축에 묶지 않는다. `scroll.stagger` 는 자식 사이 시작 시간 차 (numbered list 차례 등장 등).

`enter.offset` 의 방향 (부호) 은 keyframe 이 정한다. Toast 는 +Y, CommandPalette 는 −Y. `motion.hover` (80ms, Surface alpha) 와 `motion.state` (160ms, Accent slot-shift) 의 시간 차이가 cream 정체성의 부드러움이다.

TS 경로: `tokens.motion.{hover|focus|press|state|enter|exit|scroll}.{duration|easing|offset?|scale?|stagger?}`.

## How to use

```ts
tokens.motion.state.duration   // "160ms" — literal, var(...) 아님
tokens.motion.state.easing     // "cubic-bezier(0.4, 0, 0.2, 1)"
tokens.motion.enter.offset     // "0.5rem"
tokens.motion.loop.spin        // "900ms"
```

## Next

- [Foundations / Motion](../foundations/motion.md)
- [Developer Docs / Build System](/developer-docs/build-system)
