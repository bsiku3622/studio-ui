---
title: Accessibility
section: Foundations
status: draft
---

# Accessibility

사용하는 사람 관점의 접근성 규범이다 — 키보드 · ARIA · screen reader · 색 · 순서. 구현·테스트 기준(자동화 검사·감사)은 paired 로 [Developer Docs / Accessibility](../overview/tour-guide.md) 가 맡는다.

## DOM order is logical order

DOM 순서가 곧 논리 순서다. `flex-direction: *-reverse` · CSS Grid `order` · `grid-template-areas` 같은 시각적 역순은 키보드·screen reader 사용자와 시각 사용자의 경험을 어긋나게 하므로 지원하지 않는다. 키보드 focus 도 DOM 순서대로 흐른다. 순서를 바꿔야 하면 마크업 자체의 순서를 바꾼다.

## Semantics via `as`

Primitive(`Box · Stack · Inline · Grid`)는 의미 태그가 아니다. 의미가 필요하면 `as` 로 준다 — 섹션 `as="section"`, 본문 `as="main"`, 사이드바 `as="aside"`, 헤더/푸터 `as="header"`/`as="footer"`. `Text` 는 `as` 가 읽기 단위를 정한다 — `as="p"`(블록), `as="span"`(인라인), `as="label"`+`htmlFor`(폼 연결). clickable 은 반드시 `as="button"` / `as="a"` 다.

## Color is not the only signal

색만으로 의미를 전달하지 않는다. `status="error"` 는 항상 텍스트나 아이콘을 동반한다. 색각 이상 사용자와 흑백 환경에서도 의미가 살아 있어야 한다.

## Keyboard and focus

모든 인터랙티브 컴포넌트는 키보드로 도달·조작된다. focus ring 은 시스템이 일관된 두께·위치로 제공한다 (variant 무관, layout shift 0 — [Foundations / Interaction](./interaction.md)). focus 를 `outline: none` 으로 끄지 않는다. icon-only 버튼은 `srOnly` 라벨로 이름을 준다.

## Reduced motion

`prefers-reduced-motion: reduce` 는 시스템이 빌드 시 전역으로 처리한다 — 전 transition·animation 이 0 에 가깝게 줄어든다. 컴포넌트마다 따로 대응할 필요가 없다.

## Per-component a11y

각 컴포넌트의 ARIA·키보드 동작은 해당 [Component Library](../library/overview.md) 문서에서 다룬다. 이 문서는 5 시스템 차원의 공통 규범이다.

## Next

- [Component Library / Primitives](../library/primitives.md)
- 구현·테스트 기준 → [Developer Docs / Accessibility](../overview/tour-guide.md)
