---
title: Runtime
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/theory.md
tag: eng-only
---

# Runtime

런타임에 무엇이 일어나는가. 값 계산은 빌드에서 끝났으므로 런타임은 거의 문자열 결정뿐이다.

## Mount sequence

```
Provider mount
  ├─ <html>.dataset.theme = isDark ? "dark" : "light"
  └─ <html>.style — primaryColor alias + statusColors override (cleanup 시 removeProperty)

Component render
  └─ resolveXxxClass(props) → className 문자열 → 부착
     → 브라우저가 이미 파싱한 CSS 룰이 적용된다 (var 해석 체인만, 값 계산 없음)
```

Provider 는 `useEffect` 두 개다 — `isDark` → attribute, `primaryColor`/`statusColors` → style. React context 를 쓰지 않으므로 컴포넌트 코드에 `useContext` 가 등장하지 않는다.

## resolveXxxClass → className only

resolver 5 종은 순수 함수다. props 를 받아 공백 구분 className 문자열을 반환하고, 외부 상태를 참조하지 않는다. 같은 입력에 같은 출력이라 SSR·정적 렌더·snapshot 에서 같은 결과를 얻는다.

## Bundle analysis

JS 번들에는 토큰 값이 거의 없다.

- 색·형태는 처음부터 CSS var 로만 존재한다 (resolver 는 `import type` 만).
- motion 은 빌드 시 정적 CSS 에 ms·cubic-bezier 로 인라인된 뒤 vanilla-extract 가 `motionTokens` 객체를 dead-code-eliminate 한다.
- 런타임 산출물은 사실상 className 문자열과 resolver 함수뿐이다.

## CSS var resolution chain

```
.studio-ui-accent-terracotta-solid
  → background: var(--studio-ui-accent-terracotta-500)
                → oklch(0.56 0.165 30) [light] / oklch(0.66 0.158 30) [dark]
.studio-ui-is-interactive.studio-ui-accent-terracotta-solid:hover
  → background: var(--studio-ui-accent-terracotta-600)  (slot-shift)
```

브라우저는 var 해석 체인만 따라간다. 모드 분기·palette 참조·색 계산이 컴포넌트 코드에 들어오지 않는다. Motion 은 var 체인조차 없다 — 정적 CSS 에 ms 가 박혀 있다.

## escape hatch

외부 라이브러리(차트·WebGL)에 색 string 을 넘겨야 하는 드문 경우는 `getComputedStyle(root).getPropertyValue("--studio-ui-accent-primary-500")` 으로 var 를 해석한다 (React context 추가 금지). 이 패턴이 여러 곳에 나오면 해당 케이스가 시스템에 없다는 신호 — 새 토큰·추상화로 흡수한다.

## Next

- [Build System](./build-system.md)
