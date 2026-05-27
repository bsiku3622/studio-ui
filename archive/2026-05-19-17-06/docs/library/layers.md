---
title: Library — Layers
section: Component Library
status: draft
---

# Library — Layers

"내 UI 는 어느 레이어에서 만드나"의 실전 길잡이다.

> 6 레이어가 왜 이렇게 갈리는지, 각 레이어의 책임 경계의 모델 정의는 [Theory](../overview/theory.md) 가 정본이다.

## The six layers

- **Tokens** — 모든 값의 정의 위치 (→ [Tokens](../tokens/README.md))
- **Primitives** — raw HTML 을 렌더하는 유일 레이어. 5 개 고정.
- **Atoms** — 단일 인터랙션/표시 단위. root 에 raw 1 회 허용.
- **Molecules** — Primitive + Atom 합성. raw HTML 금지.
- **Components** — Molecule + Atom 합성. 복잡한 상태 소유 가능.
- **Templates** — 레이아웃 전용. 컨텐츠 직접 소유 금지.

## Choosing a layer

| 신호 | 레이어 |
|---|---|
| root 에 raw HTML 을 한 번 쓴다 (`<button>`·`<input>`·`<a>`) | Atom |
| Primitive·Atom 의 조합으로만 만들어진다 | Molecule |
| 복잡한 상태(open/close·focus trap·keyboard nav)가 있다 | Components |
| 레이아웃 전용 (자식이 컨텐츠) | Template |

확신이 안 서면 issue 로 합의를 만든다. 새 레이어 추가는 권장되지 않는다 — 레이어 수는 의도적으로 굳혀져 있다 (Theory).

## Composition example

`SearchInput`(Molecule)은 `Field`(Atom) + `Icon`(Atom)을 `Inline`(Primitive)으로 묶는다. raw HTML 은 Field 의 root `<input>` 한 번뿐이고, 그 위는 전부 합성이다. 이 "위로 갈수록 합성"이 6 레이어의 핵심이다.

## Next

- 모델 정본 → [Theory](../overview/theory.md)
- 합성 처방 → [Get Started / Use AppShell](../get-started/use-appshell.md)
