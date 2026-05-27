---
title: Performance
section: Developer Docs
status: draft
absorbs:
  - "—"
tag: eng-only
---

# Performance

빌드 타임에 값이 확정되는 구조가 성능에 무엇을 의미하는지다.

## Build-time values → near-zero runtime cost

palette OKLCH·shape rem·motion ms 가 모두 빌드 시 정적 CSS 에 박힌다. 런타임은 className 문자열 결정과 브라우저의 CSS var 해석뿐이다 — JS 의 스타일 계산이 없다. resolver 는 순수 함수라 memoize 안전하고, Provider 는 effect 두 개(attribute·style)뿐이다.

## Bundle size

- 색·형태는 처음부터 CSS var 로만 존재한다 — resolver 가 `import type` 만 쓰므로 JS 번들에 토큰 객체가 안 들어간다.
- motion 은 정적 CSS 에 인라인된 뒤 `motionTokens` 가 dead-code-eliminate 된다.
- `sideEffects` 선언으로 안 쓴 컴포넌트가 tree-shake 된다.

결과적으로 JS 번들에 남는 토큰 관련 코드는 var ref 문자열과 resolver 함수뿐이다.

## CSS size

토큰이 CSS var 로 한 번 정의되고 variant class 가 그것을 참조하므로, 색·형태 조합이 늘어도 CSS 가 곱으로 폭증하지 않는다 (var 참조이지 값 전개가 아님). light/dark 는 같은 var 의 두 값이라 모드별 CSS 가 중복되지 않는다.

## Measuring

- **codegen 결정성** — `theme.css.ts` 출력 snapshot 을 잠가 의도치 않은 CSS 증가를 잡는다.
- **번들** — `vite build` 의 chunk 리포트로 패키지별 크기를 추적한다.
- **런타임** — Provider mount·resolver 호출은 측정 가능한 비용이 거의 없다. 회귀가 의심되면 React Profiler 로 resolver memoize 누락을 본다.

상세 테스트는 [Testing](./testing.md).

## Next

- [Accessibility](./accessibility.md)
