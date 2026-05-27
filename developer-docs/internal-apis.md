---
title: Internal APIs
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/reference/spec.md
  - archive/2026-05-19-01-49/docs/reference/overlay-positioning.md
tag: eng-only
---

# Internal APIs

내부 모듈 구조와 시그니처다. overlay 의 *쓰는 사람 한계*는 [Library / Molecules](../docs/library/molecules.md) 가 맡는다 — 여기는 구현이다.

## Module map

- **core** — `tokens/{palette,accent-slots,colors-*,system,fonts,motions,helpers,color-refs}` · `styles/theme.css.ts`(8 pass) · `resolvers/{color,interaction}`. React 의존 없음.
- **web** — `tokens/{shapes-values,text-values,tokens}` · `styles/theme.css.ts`(5 pass) · `internal/{recipes,joinClass,flex-maps}` · `resolvers/{shape,text,width,height}` · `provider` · `primitives/atoms/molecules/components/templates`.

각 단계의 입출력 모양이 핵심 규칙이다 — VALUES 는 외부 입력 없이 자기 값을 정의, theme.css.ts 는 walk 해 정적 CSS, tokens.ts 는 같은 VALUES 를 walk 해 var ref tree, resolver 는 props→문자열. 어느 단계에서도 값 계산이 없다.

## helpers

```ts
kebab(s)                    // camelCase → kebab
pathToCssVar(path)          // ["shape","height","md"] → "--studio-ui-shape-height-md"
pathToVarRef(path)          // → "var(--studio-ui-shape-height-md)"
walkValues(values, prefix, visit)   // string leaf 마다 visit(path, value)
buildVarTree(values, prefix)        // 같은 모양, leaf 를 var() 문자열로
```

## resolver signatures (5)

```ts
resolveColorClassnames(color, variant, status="default") → string  // base [+ status modifier]
resolveShapeClass(overrides?: Partial<Record<ShapeOverrideKeys, ShapeSizes>>) → string
resolveTextClass(variant) → string
resolveWidthClass(intent?) → string ; resolveHeightClass(intent?) → string  // height 만 screen 보유
resolveInteractionClass({ disabled?, loading? }) → string  // 0~2 className
```

`resolveColorClassnames` 는 status≠default 면 color 무시하고 `studio-ui-color-status-{status}-{variant} studio-ui-status-{status}` 를 낸다. `blend` 인자는 폐기됐다.

## overlay backing (Popover)

`Popover`·`Tooltip`·`Menu`·`Dropdown`·`Select`·`MultiSelect`·`DatePicker` 가 한 backing 을 공유한다 (`Modal`·`Drawer`·`CommandPalette`·`ToastProvider` 는 자기 portal — 미해당). 3 동작:

1. **Scroll-context portal** — trigger 의 closest scroll parent 로 portal (`position: absolute`, 그 기준 좌표). 같은 compositor 프레임에서 이동(JS scroll 추적 없이 lag 0) + 중간 `overflow:hidden` 부모 escape. scroll parent 없으면 `document.body` fallback.
2. **Auto-flip** — 지정 `side`/`align` 이 viewport edge 에 잘리면 반대편으로. 양쪽 부족이면 preferred 유지. 적용 자리는 `data-side`/`data-align` 으로 노출. `center` 는 flip 대상 아님.
3. **2-pass measure** — 첫 mount 는 body 에 `visibility:hidden` 임시 portal(size 측정) → `useLayoutEffect` 가 scroll parent·좌표·flip 판정 → 진짜 scroll parent 로 재portal + visible. open 시 1 회, 시각상 0.

알려진 한계(의식적 수용): popup 폭 > scroll parent 가용폭(드묾), scroll parent 에 `position:relative` 강제(static 일 때 — host 가 명시 positioned 부여 시 미덮어씀), nested scroll parent 미검증, 첫 2-pass 의 fadeIn 두 번 발화. CSS Anchor Positioning 도입 시 일부 해소 가능하나 현재 브라우저 지원 부족으로 미적용. 결정의 why·history 는 `reports/2026-05-14-13-54-popover-scroll-clip.md`.

## Next

- [Docs Guide](./docs-guide.md)
