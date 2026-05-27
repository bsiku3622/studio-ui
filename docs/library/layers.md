---
title: Library — Layers
section: Component Library
status: draft
---

# Library — Layers

새로 만들 UI 가 어느 레이어에 속하는지 정하는 자리다. 결정은 *무엇을 합성하는가* 와 *어떤 책임을 소유하는가* 두 축으로 끝난다.

> 6 레이어가 왜 이렇게 나뉘는지, 각 경계의 근거는 [Theory](../overview/theory.md) 가 정본이다. 이 문서는 결정 규칙만 다룬다.

## The six layers

레이어는 위에서 아래로 *더 큰 합성* 의 자리다. 각 레이어는 자신보다 아래만 참조한다.

- **Tokens** — 모든 색 · 크기 · 시간 값의 유일 정의 위치. 정본은 [Tokens](../tokens/README.md).
- **Primitives** — raw HTML 을 렌더하는 유일 레이어. 5 개 고정.
- **Atoms** — 단일 인터랙션 또는 표시 단위. root 태그에 한해 raw HTML 1 회 허용.
- **Molecules** — Primitive 와 Atom 의 합성. raw HTML 직접 렌더 금지.
- **Components** — Molecule · Atom 합성. 복잡한 상태 (open/close · focus trap · keyboard nav) 를 소유할 수 있다.
- **Templates** — 페이지 골격. 레이아웃 전용이며 컨텐츠를 직접 소유하지 않는다.

레이어 수는 의도적으로 고정되어 있다. 새 레이어를 추가하지 않는다.

## Choosing a layer

새 컴포넌트가 어느 레이어에 들어갈지는 한 가지 신호로 판별된다.

| 신호 | 레이어 |
|---|---|
| root 에 raw HTML 을 한 번 쓴다 (`<button>` · `<input>` · `<a>` · `<svg>`) | Atom |
| Primitive · Atom 의 합성으로만 만들어진다 | Molecule |
| 복잡한 상태 (open/close · focus trap · keyboard nav · 포털) 를 소유한다 | Component |
| 페이지 골격이 본업이고 자식이 컨텐츠다 | Template |

여러 신호가 동시에 보이면 *가장 위에 있는* 레이어를 고른다. 키보드 nav 를 소유하는 컴포넌트는 raw HTML 을 root 에 한 번 쓰더라도 Atom 이 아니라 Component 다. Atom 은 단일 단위라는 정의가 먼저 깨진다.

## Composition example

`SearchInput` 은 Molecule 이다. 내부에서 `Field` (Atom) 와 `Icon` (Atom), `IconButton` (Atom) 을 `Inline` (Primitive) 으로 묶는다. raw HTML 은 `Field` 의 root `<input>` 한 번뿐이다. 그 위는 전부 합성이다.

```tsx
// 개념적 구조 — 위로 갈수록 합성
<Inline>           {/* Primitive */}
  <Icon />         {/* Atom */}
  <Field />        {/* Atom — root <input> */}
  <IconButton />   {/* Atom — root <button> */}
</Inline>
```

같은 패턴이 모든 Molecule · Component · Template 에 적용된다. *위로 갈수록 합성* 이 6 레이어 모델의 한 줄 요약이다.

## Next

- [Theory](../overview/theory.md)
- [Primitives](./primitives.md)
- [Get Started / Use AppShell](../get-started/use-appshell.md)
