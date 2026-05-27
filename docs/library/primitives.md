---
title: Library — Primitives
section: Component Library
status: stable
---

# Library — Primitives

Primitive 는 raw HTML 을 렌더하는 유일한 레이어다. 5 개로 고정한다: `Box · Stack · Inline · Grid · Text`. Atom 부터의 모든 컴포넌트는 이 5 개의 합성으로만 만들어진다.

`Box` 가 base 다. `Stack · Inline · Grid` 는 Box 의 color · shape · layout prop 을 모두 상속하고 자기 정체성 prop (배치 모드) 만 더한다. `Text` 도 Box 의 layout prop 을 forward 한다. 5 개는 평행한 5 개가 아니라 *Box 와 그 위의 4 표현* 이다.

> a11y 공통 원칙 (DOM = 논리 순서, 색만으로 의미 전달 금지 등) 은 [Foundations / Accessibility](../foundations/accessibility.md) 가 시스템 차원에서 다룬다. prop 의 라이브 정본은 [Playground](./playground.md).

## When to use which

| 상황 | 선택 |
|---|---|
| 의미 없는 컨테이너 · 특정 태그 (`as="section"`) · 토큰 직접 적용 | `Box` |
| 한 방향 세로 쌓기 (카드 항목 · 폼 필드) | `Stack` |
| 한 줄 가로 배치 (버튼 묶음 · 아이콘+라벨 · 헤더 좌우) | `Inline` |
| 2 차원 격자 · 동일 너비 N column · 비대칭 column | `Grid` |
| 글자 (본문 · 제목 · 캡션 · 라벨) | `Text` |

읽기 방향과 같은 축이면 `Inline`, 다른 축으로 쌓이면 `Stack`. 진짜 격자 (고정 column · 행렬 정렬) 가 필요하면 `Grid`.

## Catalog

| Component | One-liner |
|---|---|
| [`Box`](./primitives/box.md) | 모든 Primitive 의 base — Color · Shape · Layout 토큰을 한 곳에서 받아 raw HTML 로 렌더하는 유일한 통로 |
| [`Stack`](./primitives/stack.md) | 자식을 세로로 쌓는 flex 컨테이너 (`Box` prop 상속 + `align · justify · wrap`) |
| [`Inline`](./primitives/inline.md) | 자식을 가로로 배치하는 flex 컨테이너 (`Stack` 의 가로 짝) |
| [`Grid`](./primitives/grid.md) | CSS Grid 의 가벼운 wrapper (2 차원 정렬용) |
| [`Text`](./primitives/text.md) | 모든 typography 의 단일 컴포넌트 — `variant` 가 font-size · weight · line-height · tracking · 기본 color 를 한 번에 결정 |

## Next

- [Atoms](./atoms.md) — 단일 인터랙션 32 종
- [Foundations / Layout](../foundations/layout.md) — layout 어휘 정본
- [Foundations / Responsive](../foundations/responsive.md) — viewport 적응
