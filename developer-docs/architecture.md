---
title: Architecture
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/theory.md
  - archive/2026-05-19-01-49/docs/reference/spec.md
tag: paired
---

# Architecture

모델이 어떻게 구현되는가를 다룬다. 모델 정의(왜 5 시스템·6 레이어·합성식)는 [Theory](../docs/overview/theory.md) 가 정본이다 — Theory 는 모델 정본, 이 문서는 구현 정본이다.

## Build / runtime split

값 계산은 빌드에서 끝난다. palette OKLCH, shape rem, motion ms 가 모두 빌드 시 정적 CSS 에 박힌다. 런타임은 className 문자열만 결정한다.

```
[빌드]
  tokens/*.ts ─┬─→ vanilla-extract (theme.css.ts) → globals.css (color·motion·system·font / shape·text)
              ├─→ helpers (walkValues + buildVarTree) → tokens.X.Y 참조 객체
              └─→ atom/*.css.ts → motion 값 인라인
[런타임]
  Provider mount → <html data-theme> + <html>.style (primary alias · status override)
  Component render → resolveXxxClass(props) → className → 브라우저가 이미 파싱한 CSS 적용
```

## codegen — one VALUES, two outputs

`tokens/helpers.ts` 의 함수가 같은 VALUES 트리에서 globals.css 의 var 정의와 TS 의 var 참조 객체를 동시에 만든다. 이름 동기화 부담이 0 이다.

```ts
walkValues(SHAPE_VALUES.height, ["shape","height"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;       // "--studio-ui-shape-height-md": "2rem"
});
const tree = buildVarTree(SHAPE_VALUES.height, ["shape","height"]);
//   tree.md === "var(--studio-ui-shape-height-md)"
```

같은 path 배열이 한쪽에선 CSS var 이름, 다른쪽에선 그 var 를 참조하는 문자열이 된다. 이름이 어긋날 가능성 자체가 차단된다. L0~L3 토큰 레이어의 emit 상세는 [Tokens](./tokens.md).

## Resolvers — 5 pure functions

런타임에 컴포넌트가 호출하는 순수 함수 5 종 — `resolveColorClassnames` · `resolveShapeClass` · `resolveTextClass` · `resolveWidth/HeightClass` · `resolveInteractionClass`. 입력은 props, 출력은 공백 구분 className 문자열. 외부 상태(closure·global·DOM) 참조가 없어 같은 입력에 같은 출력이 보장된다 (SSR·snapshot 안전). 시그니처는 [Internal APIs](./internal-apis.md).

## Provider side-effect

Provider 는 값을 만들지 않는다. `documentElement` 의 attribute(`data-theme`)와 inline style(primary alias · status override)만 토글한다. DOM wrapper 도 React context 도 만들지 않는다 (`<>{children}</>` 만 반환). 메커니즘은 [Theming](./theming.md).

## Package boundary

import 방향은 `web → core` 일방향이다. core 는 web 을 모른다. 레이어(Tokens→…→Templates)는 의존축, 패키지는 sub-system 수직 자르기 — 두 축은 직교다. palette·accent-slots 의 값은 codegen 만 import 한다 (패키지 인터페이스 + eslint `no-restricted-imports` 이중 차단 — 절대 규칙 5).

## Rule enforcement

[Theory](../docs/overview/theory.md) 의 절대 규칙 5 가 코드 차원에서 어떻게 강제되는가다. 다섯 중 넷은 lint(`eslint.config.js`)가 빌드에서 막고, 하나(규칙 4)는 코드 리뷰가 잡는다.

| 규칙 | 강제 | 메커니즘 |
|---|---|---|
| 1·2 — TS 토큰만 · CSS 클래스만 | lint | `no-restricted-syntax` selector `JSXAttribute[name='style'] MemberExpression[object.name='tokens']` — `style={{ ...tokens... }}` 직접 주입을 core·web 에서 차단 |
| 3 — Primitive 이상 raw HTML 금지 | lint | `no-restricted-syntax` JSX 태그 selector — `molecules/`·`components/`·`templates/` 에서 `div·span·button·input` 등 raw HTML 차단 (zero-dep SVG 차트 태그는 예외) |
| 4 — 확장·우회 금지 | 리뷰 | 기계로 환원되지 않는 설계 규율. PR 리뷰가 판단한다 |
| 5 — Palette 격리 | lint | `no-restricted-imports` 로 `tokens/palette`·`accent-slots`·`oklch-curve` 를 codegen(`styles/theme.css.ts`) 밖에서 import 하면 차단 |

### `style` prop escape-hatch 의 한계

lint selector 는 `style` 안의 `tokens` member access 를 *직접* 볼 때만 잡는다. 토큰을 중간 변수에 담아 흘리는 경우(`const s = { fontWeight: tokens.text.weight.bold }; <Tag style={s}>`)는 정적으로 추적되지 않는다. 이 indirection 은 리뷰의 몫이며, 발견 즉시 className 경로로 옮긴다. 런타임 좌표·사용자 데이터 폭 같은 *구조적·동적* CSS 는 `style` 의 정당한 자리이고, 막히는 것은 토큰값 주입뿐이다.

## Next

- [Tokens](./tokens.md)
