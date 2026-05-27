---
title: Tokens
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/theory.md
  - archive/2026-05-19-01-49/docs/reference/spec.md
tag: paired
---

# Tokens (Architecture)

토큰 L0~L3 의 codegen·emit 아키텍처다. 값이 무엇·왜·어떻게 쓰나는 [Tokens](../docs/tokens/README.md), L0~L3 구조 정의는 [Theory § Token layers](../docs/overview/theory.md) 가 정본이다 — 여기는 그 구조의 codegen/emit 이다.

## L0~L3 in code

| Layer | 파일 | 무엇 |
|---|---|---|
| L0 | `tokens/palette.ts` | 8 색 union (type registry, emit 안 함) |
| L0 | `tokens/accent-slots.ts` | per-color × per-mode OKLCH 테이블 (codegen-only) |
| L1 | `colors-semantic.ts` · `system.ts` · `fonts.ts` | semantic · interaction · system · font (literal, mode-aware) |
| L2 | `colors-accent.ts` · `colors-semantic.ts` | accent slot · surface slot |
| L3 | `colors-accent.ts` | variant profile · `resolveColorClassnames` |

L0 의 값은 codegen 만 본다. L1~L3 는 PaletteColors *타입*만 본다.

## Palette isolation — enforced two ways

1. **패키지 인터페이스** — `studio-ui` 의 `index.ts` 가 `palette`·`accent-slots` 의 값을 export 하지 않는다. exports map 에 `./tokens/palette` subpath 도 없다.
2. **eslint** — `no-restricted-imports` 가 resolver·web·app 패턴에서 그 모듈의 값 import 를 차단한다.

이중 안전망이다 (절대 규칙 5). resolver·provider·컴포넌트가 토큰 모듈을 import 할 때는 `import type` 만 쓴다 — `verbatimModuleSyntax: true` 가 런타임 토큰 누출을 정적으로 잡는다. 예외는 motion(빌드 시 인라인 후 DCE)과 `tokens.*` var ref 문자열.

## emit passes

`vanilla-extract` 의 `globalStyle` 이 빌드 시 정적 CSS 로 추출된다. 패스 순서가 cascade 우위를 결정한다 (`!important`·nested selector 없이 emit 순서만으로 cascade 2 단계 구현).

- **core theme.css.ts (8 pass)** — semantic/interaction/system/font → accent OKLCH → surface → status defaults → accent·surface variant class → status modifier → interaction(disabled/loading) → body global + reduced-motion.
- **web theme.css.ts (5 pass)** — :root 에 shape·text var 일괄 → Shape override ladder class (Box prop backing) → shadow class → text variant class → width/height intent class.

base variant class(core Pass 5) → status modifier(Pass 6)가 같은 element 에 붙을 때 single-class specificity 동률이라 cascade 가 emit 순서를 따른다 — status 가 뒤라야 override 가 작동한다.

## path-to-var

```ts
pathToCssVar(["shape","height","md"])  // "--studio-ui-shape-height-md"
pathToVarRef(["accent","primary","500"]) // "var(--studio-ui-accent-primary-500)"
```

namespace 는 path 의 첫 토큰이다. light/dark 는 var 이름에 들어가지 않는다 — 같은 var 가 `:root` 와 `[data-theme=dark]` 에서 다른 값을 갖는다. `borderFocus` 같은 alias 는 path 배열로 정의되고 codegen 이 `var(...)` 로 푼다 (CSS var literal 을 값 파일에 두지 않는다).

## Extending

새 semantic 키·surface level·variant·status·atom intrinsic·size 단계·text variant 등은 해당 VALUES 파일에 추가하면 walker 가 자동 emit 한다. 변경 지점 표는 [Contributing](./contributing.md).

## Next

- [Styling](./styling.md)
