---
title: Library — Playground
section: Component Library
status: draft
---

# Library — Playground

`/playground` 는 컴포넌트와 토큰을 전수로 보여주는 라이브 storybook 이다. 모든 prop · variant · size 의 정본은 여기다. 정적 docs 가 prop 표를 빠짐없이 복제하는 대신, 실제로 만져 보는 자리를 한 곳에 둔다.

## Why Playground is the source of truth

prop 시그니처는 코드에서 직접 생성된다. 새 컴포넌트 · 새 prop · prop 의 이름 변경은 Playground 에 곧바로 반영된다. 문서가 *놓치고 옛 prop 을 적어두는* 자리가 생기지 않는다.

정적 문서의 자리는 다르다. 문서는 *개념* · *경계* · *합성 패턴* 을 맡는다. 왜 이 자리에 이 prop 이 있는지, 어떤 자리에서 어떤 컴포넌트를 고르는지가 자리다. 정확한 prop 의 형태는 Playground 가 맡는다.

## Deep links from layer docs

각 레이어 카탈로그 ([Primitives](./primitives.md) · [Atoms](./atoms.md) · [Molecules](./molecules.md) · [Components](./components.md) · [Templates](./templates.md)) 의 항목은 Playground 의 해당 컴포넌트로 딥링크된다. 카탈로그에서 개념을 잡고 Playground 로 넘어가 prop 을 만진다.

## Entry

→ [/playground](/playground) (사이트 GNB 의 Playground 메뉴)

## Next

- [Overview](./overview.md) — Library 전체 지도
- [Tokens](../tokens/README.md) — 수치 정본
