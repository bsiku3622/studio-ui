---
title: Accessibility
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/components/primitives.md
tag: paired
---

# Accessibility (Implementation)

a11y 의 구현·테스트 기준이다. 쓰는 사람의 a11y 사용법은 [Foundations / Accessibility](../docs/foundations/accessibility.md) 가 맡는다 — 여기는 그 규범을 코드로 어떻게 보장하는가다.

## ARIA contract per layer

- **Primitives** — 의미 태그가 아니다. `as` 로 의미를 받고, DOM 순서 = 논리 순서를 강제한다 (`flex-direction: *-reverse`·grid `order` 미지원 — 시각 역순을 시스템이 제공하지 않는다).
- **Atoms** — root 가 적절한 native element 다 (`<button>`·`<input>`·`<a>`). `disabled` 는 HTML attribute + className 둘 다 적용해 키보드·screen reader 가 인지한다. icon-only 는 `srOnly` 라벨을 강제한다.
- **Molecules/Components** — focus trap·`inert`·return focus 는 `useDialogA11y` 가 module-level 스택으로 nested dialog 까지 처리한다. 폼 연결은 `htmlFor`/`id` 를 명시한다.

## Focus ring

variant 무관 같은 두께·위치다. inside(border 위 offset −1px)·outside(작은 chrome offset +2px) 두 컨벤션을 `recipes.ts` 의 `focusRingInside`/`focusRingOutside` 가 한 곳에서 정의하고 atom css.ts 가 spread 한다. status focus 는 `--studio-ui-system-border-focus` var override 로 색만 교체 — `outline:none` 으로 끄거나 border-width 로 두께를 바꾸지 않는다 (layout shift 0).

## reduced-motion

컴포넌트 개별 대응이 없다. core theme.css.ts Pass 8 이 `@media (prefers-reduced-motion: reduce)` 한 블록을 빌드 시 globals.css 에 박아 전 transition·animation duration 을 0.01ms 로 만든다. OS 설정 변경에 즉시 반응한다.

## Automated checks

| 검증 | 도구 |
|---|---|
| DOM=논리 순서 회귀 | snapshot + lab/a11y 시각 검사 |
| focus ring 일관 (두께·위치) | 시각 회귀 |
| 색만으로 의미 전달 금지 | 컴포넌트 리뷰 체크 + lab/a11y |
| 키보드 도달성 | lab/a11y 의 tab-order 검사 |

`app` 의 `/lab/a11y` 가 시각·키보드 검사 자리다. 회귀 게이트는 PR 의 lint·typecheck·snapshot 통과를 포함한다 (상세 [Testing](./testing.md)).

## Next

- [Testing](./testing.md)
