---
title: Library — Overview
section: Component Library
status: draft
---

# Library — Overview

Studio UI 의 모든 컴포넌트는 6 레이어 중 한 자리에 거주한다. 각 레이어는 위계가 있고, 위계는 의존 방향이다. 위 레이어는 아래 레이어를 합성해 만든다. 그 역은 없다.

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

레이어 모델의 정의와 *왜 6 단인가* 는 [Theory](../overview/theory.md) 가 정본이다. 이 섹션은 그 모델을 *카탈로그* 의 각도에서 다룬다. 어느 레이어에 무엇이 살고, 위 레이어가 아래를 어떻게 합성하는가.

> "Component" 는 이 docs 에서 두 의미로 쓰인다. 첫째, 6 레이어 중 네 번째 레이어 이름 (`Modal · Sidebar · Table` 등). 둘째, 일반어로 UI 조각 전체. 이 섹션 **Component Library** 는 둘째 의미다. 하위 [Components](./components.md) 문서는 첫째 의미다. 레이어를 가리킬 때는 항상 `Components 레이어` 로 쓴다.

## Inventory

레이어 5 종에 거주하는 컴포넌트는 총 72 개다. Provider 2 종은 레이어 바깥에 있다.

| 레이어 | 수 | 한 줄 정의 |
|---|---|---|
| [Primitives](./primitives.md) | 5 | raw HTML 을 렌더하는 유일 레이어 |
| [Atoms](./atoms.md) | 32 | 단일 인터랙션 · 표시 단위 (brand 워드마크 2 포함) |
| [Molecules](./molecules.md) | 22 | Primitive + Atom 합성 |
| [Components](./components.md) | 19 | 복잡한 상태를 소유 가능 |
| [Templates](./templates.md) | 4 | 레이아웃 전용 (Frame 3 + Section) |

Provider 2 종 (`StudioUIProvider` · `ToastProvider`) 은 레이어가 아니라 앱 단위 설정이다. 자리와 설치 절차는 [Get Started / Provider Setup](../get-started/provider-setup.md) 에서 다룬다.

## How to read this section

[Layers](./layers.md) 는 "내 UI 는 어느 레이어에 만드나" 를 결정하는 길잡이다. 그 다음 5 개 문서 ([Primitives](./primitives.md) · [Atoms](./atoms.md) · [Molecules](./molecules.md) · [Components](./components.md) · [Templates](./templates.md)) 는 각 레이어의 카탈로그다. 카탈로그는 정의 · 사용 시점 · 항목 목록 · 합성 예시 순서로 읽힌다.

prop 의 라이브 정본은 [Playground](./playground.md). 정적 문서는 개념과 경계를 맡고, 정확한 prop 시그니처는 Playground 가 맡는다.

## Next

- [Layers](./layers.md) — 레이어 선택 길잡이
- [Primitives](./primitives.md) — 5 개 Primitive 카탈로그
- [Playground](./playground.md) — 라이브 prop 탐색
