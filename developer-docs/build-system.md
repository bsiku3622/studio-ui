---
title: Build System
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/reference/stacks.md
  - archive/2026-05-19-01-49/docs/theory.md
tag: eng-only
---

# Build System

도구 stack 의 결정과 그것이 강제하는 시스템 약속이다.

## What the system demands of tools

여섯 요구가 stack 을 결정한다.

1. **Motion 토큰의 빌드 타임 인라인** — atom 정적 CSS 의 `motionTokens.{role}` 이 빌드 시 ms·cubic-bezier 로 박혀야 한다 (런타임 JS 에 motion 객체 없음).
2. **TS 단일 출처** — 모든 값이 TS 상수로만 정의된다 (절대 규칙 1·2).
3. **순수 resolver** — props → className 순수 함수.
4. **codegen 단계 분리** — theme.css.ts + atom css.ts 가 빌드 시 정적 CSS 추출.
5. **palette 격리** — codegen 만 import. 린터의 일.
6. **medium-agnostic vs medium-specific 분리** — 모노레포(pnpm workspace)가 표현.

## vanilla-extract

핵심 결정이다. 컴포넌트 정적 CSS 를 만드는 세 길 중 — (A) 진짜 .css 파일은 SSOT 가 깨지고, (B) 런타임 CSS-in-JS(Emotion 등)는 motion 객체가 번들에 들어가 인라인 약속이 깨진다. (C) **빌드 타임 CSS-in-TS = vanilla-extract** 만 세 조건(빌드 타임 평가 + TS 타입안전 + 정적 CSS 출력)을 만족한다.

```ts
// Button.css.ts
export const buttonRoot = style({
  transition: `background-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
});
// 빌드 산출: .button-root_abc { transition: background-color 160ms cubic-bezier(0.4,0,0.2,1); }
// 런타임 JS: "button-root_abc" 문자열 한 개. motionTokens 는 DCE.
```

Tailwind(유틸리티지 결정적 토큰 시스템 아님), Stylex(ecosystem 작음), Panda(atomic 자동 추출이 emit 순서를 흐림 — 우리는 명시적 emit 순서가 cascade 기반이라 위험)는 탈락.

## Vite · vitest · ESLint · pnpm · TS

vanilla-extract 가 정해지면 거의 자동이다.

- **Vite** — dev(ESM HMR) + lib build(Rollup, vanilla-extract plugin 이 .css.ts → .css + DCE). 두 패키지 dual build.
- **vitest** — Vite 의 transform 체인 재사용. snapshot(codegen 결정성)·property test(resolver 순수성).
- **ESLint + typescript-eslint** — `no-restricted-imports` 로 palette·accent-slots 격리 강제.
- **pnpm 11** — workspace 안정성. `core → web` 순차 빌드(web 이 core dist import). `onlyBuiltDependencies` 로 esbuild approve.
- **TypeScript** — `strict` + `noUncheckedIndexedAccess` + `verbatimModuleSyntax`(런타임 토큰 누출 정적 차단). 이론 전체가 type-driven 이라 strict 가 꺼지면 절반의 약속이 silently 깨진다.

## Pipeline

```
1. vanilla-extract 가 .css.ts 평가 → core/web dist/style.css + atom css 합산
2. tokens/*.ts 컴파일 (타입 체크)
3. resolver·provider·primitives~templates 번들 (토큰 값 거의 미포함)
4. dist/index.js + dist/style.css (per package)
```

`pnpm build` 는 vite 만(빠름, `.d.ts` 미생성). `pnpm build:publish` 는 + `tsc --emitDeclarationOnly`(npm publish 시점만 — dts emit 이 서너 배 느려 dev iteration 에서 분리).

stack 변경은 작아 보여도 시스템 약속과 직결된다 — 변경 시 [Tokens](./tokens.md)·[Styling](./styling.md)·atom css.ts 를 같은 PR 에 함께 갱신한다.

## Next

- [Framework Integration](./framework-integration.md)
