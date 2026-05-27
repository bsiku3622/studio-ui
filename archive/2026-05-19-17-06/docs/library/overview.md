---
title: Library — Overview
section: Component Library
status: draft
---

# Library — Overview

Studio UI 는 컴포넌트를 6 레이어에 나누어 제공한다. 각 컴포넌트는 자기 위치가 분명히 정해져 있고, 그 위치에 맞는 책임만 갖는다.

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

각 레이어는 자기보다 아래만 사용한다. 레이어 모델의 정의는 [Theory](../overview/theory.md), 어느 레이어에서 만들지의 실전 길잡이는 [Layers](./layers.md), 라이브 prop 탐색은 [Playground](./playground.md).

> "Component" 는 이 docs 에서 **두 의미**다 — ① 6 레이어 중 4 번째 레이어 이름 (Modal·Sidebar·Table 등), ② 일반어로 "UI 조각" 전체. 이 섹션(**Component Library**)은 ②, 하위 [`Components`](./components.md) 문서는 ①. 레이어를 말할 땐 항상 "Components 레이어" 로 부른다.

## Inventory

Provider 2 + Primitive 5 + Atom 30 + Molecule 22 + Components 19 + Template 4.

| 레이어 | 수 | 한 줄 |
|---|---|---|
| [Primitives](./primitives.md) | 5 | raw HTML 을 렌더하는 유일 레이어 |
| [Atoms](./atoms.md) | 30 | 단일 인터랙션/표시 단위 |
| [Molecules](./molecules.md) | 22 | Primitive + Atom 합성 |
| [Components](./components.md) | 19 | 복잡한 상태 소유 가능 |
| [Templates](./templates.md) | 4 | 레이아웃 전용 (Frame + Section) |

Provider 2 종(`StudioUIProvider` · `ToastProvider`)은 레이어가 아니라 앱 단위 설정이다 — [Get Started / Provider Setup](../get-started/provider-setup.md).

## Next

- [Layers](./layers.md) · [Playground](./playground.md) · [Primitives](./primitives.md)
