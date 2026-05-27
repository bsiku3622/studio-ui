# Implementation Spec

이 문서는 시스템의 **구현 청사진** 이다. [Theory](../theory.md) 가 왜 이렇게 잘랐나, 5 system 문서가 각 시스템이 무엇을 약속하나 를 다룬다면, 이 문서는 그 약속을 어떤 코드로 지키는가 를 다룬다.

네 가지 질문에 결정적으로 답한다. 토큰 VALUES가 어떤 CSS 문자열과 TS 참조 객체로 바뀌는가, 컴포넌트는 어떤 함수를 어떻게 호출하는가, Provider는 mount 시 무슨 일을 하는가, 패키지 경계가 어떻게 강제되는가. 답은 모두 기계적 규칙 이다. 사람이 매번 판단할 여지가 없도록 정해져 있다.

---

## 1. 모듈 구조

### 1.1 디렉토리 트리 (모노레포)

`@studio-ui/core` (medium-agnostic) + `@studio-ui/web` (medium-specific = screen) 두 패키지와 `app` consumer(사이트)로 구성된다.

```
studio-ui/                              # repo 최상위
├── docs/                               # 시스템 문서 (이 문서 포함)
└── workspace/                          # pnpm workspace 루트
    ├── package.json                    # workspace meta + scripts dispatch
    ├── pnpm-workspace.yaml             # packages/* + app
    ├── tsconfig.base.json              # 공통 strict TS config
    ├── eslint.config.js                # 공통 lint + Palette 격리
    │
    ├── packages/
    │   ├── core/                       # @studio-ui/core — medium-agnostic. React 의존 없음.
    │   │   ├── package.json            # exports: ".", "./styles.css"
    │   │   └── src/
    │   │       ├── tokens/
    │   │       │   ├── palette.ts             # L0 — 8 색 union (type registry)
    │   │       │   ├── accent-slots.ts        # L0 — slot OKLCH literal table (codegen-only)
    │   │       │   ├── colors.ts              # barrel — colors-semantic + colors-accent re-export
    │   │       │   ├── colors-semantic.ts     # L1a/L1b/L2b — Semantic · Interaction · Surface
    │   │       │   ├── colors-accent.ts       # L2a/L3 — Accent slot · Variant profile · Status
    │   │       │   ├── color-refs.ts          # tokens.color.X.Y 참조 객체 (color-refs)
    │   │       │   ├── system.ts              # System tokens (disabledOpacity + borderFocus alias)
    │   │       │   ├── fonts.ts               # Font (sans · mono)
    │   │       │   ├── motions.ts             # Motion primitive + semantic
    │   │       │   ├── helpers.ts             # walkValues · buildVarTree · pathToCssVar · kebab
    │   │       │   └── index.ts               # public — 타입 + 안전한 const + 헬퍼
    │   │       │
    │   │       ├── styles/theme.css.ts        # Pass 1-8 (core: color · interaction · body · reduced-motion)
    │   │       │
    │   │       ├── resolvers/
    │   │       │   ├── color.ts · interaction.ts · index.ts
    │   │       │
    │   │       └── index.ts                   # public — resolver + tokens
    │   │
    │   └── web/                        # @studio-ui/web — medium-specific (screen). React.
    │       ├── package.json            # deps: @studio-ui/core (workspace:*) · peerDeps: react ≥18
    │       └── src/
    │           ├── tokens/
    │           │   ├── shapes-values.ts       # SHAPE_VALUES · SHADOW_VALUES · CONSTANTS · ATOM_INTRINSIC · AVATAR · LAYOUT · WIDTH/HEIGHT INTENT
    │           │   ├── text-values.ts         # TEXT_VALUES · TEXT_TRANSFORM · TEXT_DEFAULT_FG
    │           │   ├── tokens.ts              # 종합 tokens 객체 — color · font · shapes · text · width · height · motion
    │           │   └── index.ts
    │           │
    │           ├── styles/theme.css.ts        # Pass 1-5 (web: shape · text · width/height intent)
    │           │
    │           ├── internal/
    │           │   ├── recipes.ts             # sizeLadderRules · focusRingInside · focusRingOutside · markerEllipsis · interactiveBase · stateTransition()
    │           │   ├── joinClass.ts           # className join util
    │           │   └── flex-maps.ts           # Stack/Inline align/justify map
    │           │
    │           ├── resolvers/                 # shape · text · width · height
    │           │   └── shape.ts · text.ts · width.ts · height.ts · index.ts
    │           │
    │           ├── provider/StudioUIProvider.tsx  # isDark · primaryColor · statusColors (3 prop)
    │           │
    │           ├── primitives/                # 5 — raw HTML을 렌더하는 유일한 layer
    │           │   └── Box · Stack · Inline · Grid · Text · index.ts
    │           │
    │           ├── atoms/                     # 18 — 단일 인터랙션 / 표시 단위 (root tag 1 회 raw 허용)
    │           │   └── Button · Field · Checkbox · Icon · Spinner · Avatar · Badge · Chip · Dot
    │           │     · Divider · HelperText · IconButton · Kbd · Label · NavItem · ProgressBar
    │           │     · StatusIcon · Switch · index.ts
    │           │
    │           ├── molecules/                 # 5 — Primitive + Atom 합성
    │           │   └── Card · StatCard · AlertBanner · TextField · Tabs · index.ts
    │           │
    │           ├── components/                # 3 — Molecule + Atom 합성. 복잡한 상태 소유.
    │           │   └── Modal · Sidebar · Table · index.ts
    │           │
    │           ├── templates/                 # 4 — 레이아웃 전용
    │           │   └── AppFrame · PageFrame · FocusFrame · Section · frame.ts · index.ts
    │           │
    │           └── index.ts                   # public — Provider + 전 레이어 + resolver + tokens
    │
    └── app/                            # @studio-ui/app (private) — 사이트 vite dev server
        └── src/{main, App, components/, utils/, pages/{home,demo,docs,explorer,lab}/}
```

### 1.2 모듈 별 책임

| 모듈 | 패키지 | 입력 | 출력 | 의존 |
|---|---|---|---|---|
| `core/tokens/*` | core | (없음) | TS const · type | (없음) |
| `core/tokens/helpers.ts` | core | values 트리 | CSS var record · var ref tree | (없음) |
| `core/styles/theme.css.ts` | core | core tokens 전부 | globals.css의 color · motion · system · font · body | core tokens |
| `core/resolvers/{color, interaction}` | core | 컴포넌트 props | className 문자열 | core tokens (타입만) |
| `web/tokens/shapes-values · text-values` | web | (없음) | shape / text VALUES | (없음) |
| `web/tokens/tokens.ts` | web | VALUES + core의 colorTokens / fontTokensRef | 종합 `tokens` 객체 (var ref tree) | core (`buildVarTree`, `colorTokens`, `fontTokensRef`, `motionTokens`) + 자기 VALUES |
| `web/styles/theme.css.ts` | web | web VALUES | globals.css의 shape · text · width / height intent | web tokens |
| `web/resolvers/{shape, text, width, height}` | web | 컴포넌트 props | className 문자열 | web tokens (타입만) |
| `web/internal/recipes.ts` | web | `tokens` 객체 | atom .css.ts가 spread할 StyleRule 객체 + transition 조각 builder. *의미 단위 클러스터만* — 미세 반복 비추출 | web tokens (`tokens` 값) |
| `web/provider/StudioUIProvider.tsx` | web | Provider props | `documentElement` attr · style side-effect | core 색 타입 + `pathToCssVar`, `ACCENT_SLOTS` |
| `web/primitives/*.tsx` | web | Primitive props | React element | core color resolver + web shape resolvers |
| `web/atoms/*.tsx + *.css.ts` | web | Atom props | React element + 정적 CSS (motion 인라인) | core/web resolvers + Primitive 조합 + `tokens` |

핵심 규칙은 입출력의 모양 이다. tokens VALUES는 외부 입력 없이 자기 값을 정의하고, theme.css.ts는 VALUES를 walk해 정적 CSS를 만들고, tokens.ts는 같은 VALUES를 walk해 var ref tree를 만들고, resolvers는 props를 받아 문자열을 만들고, primitives와 atoms는 그 문자열을 className으로 부착한다. 각 단계에서 값 계산 은 일어나지 않는다.

---

## 2. 네이밍 변환 규칙

TS 어휘 → CSS 어휘는 **결정적 변환** 이다. 사람의 판단이 들어가지 않으므로 codegen이 자동으로 펼치고, 컴포넌트가 자동으로 합칠 수 있다.

### 2.1 CSS Var 이름

```
--studio-ui-{namespace}-{path-as-kebab}
```

namespace 9 종이다 (현재 코드 기준).

| namespace | 의미 | 예 |
|---|---|---|
| `semantic` | L1a의 6 키 | `--studio-ui-semantic-bg`, `--studio-ui-semantic-fg-muted`, `--studio-ui-semantic-border-strong` |
| `interaction` | L1b의 4 overlay | `--studio-ui-interaction-overlay-hover` |
| `system` | L1c의 disabledOpacity + borderFocus alias | `--studio-ui-system-border-focus`, `--studio-ui-system-disabled-opacity` |
| `font` | L1d의 sans · mono | `--studio-ui-font-sans`, `--studio-ui-font-mono` |
| `accent` | L2a slot var (8 + primary alias) | `--studio-ui-accent-terracotta-500`, `--studio-ui-accent-primary-canvas` |
| `surface` | L2b 4 levels | `--studio-ui-surface-canvas` |
| `status` | status default alias (4 status × 6 slot) | `--studio-ui-status-error-400` |
| `shape` | 5 단 ladder per key + constants + shadow | `--studio-ui-shape-height-md`, `--studio-ui-shape-radius-md`, `--studio-ui-shape-shadow-sm`, `--studio-ui-shape-border-width` |
| `text` | typography per-variant | `--studio-ui-text-body-size`, `--studio-ui-text-overline-tracking` |

추가 namespace인 `atom` (atom intrinsic), `avatar`, `layout`, `width`, `height` 도 모두 `--studio-ui-{namespace}-{path}` 패턴을 따른다.

light / dark는 var 이름에 들어가지 않는다. 같은 var가 `:root` 와 `[data-theme=dark]` 블록에서 다른 값을 가지도록 emit된다.

### 2.2 CSS Class 이름

```
studio-ui-{scope}-{identifier}[-{modifier}]
```

| 패턴 | scope | 의미 |
|---|---|---|
| `.studio-ui-shape-padding-{size}` | shape | `padding` ladder override (블록 단위) |
| `.studio-ui-shape-padding-x-{size}` · `-padding-y-{size}` | shape | Box `paddingX` / `paddingY` prop backing. 내부 var = `--studio-ui-shape-padding-inline-{size}` (X/Y 통합 ladder) |
| `.studio-ui-shape-radius-{size}` | shape | Box `radius` prop backing. 내부 var = `--studio-ui-shape-radius-layout-{size}` (Box 는 layout primitive). interaction radius 는 컴포넌트 css.ts 가 직접 `tokens.shapes.radius.interaction` 참조 |
| `.studio-ui-shape-gap-{size}` | shape | gap override |
| `.studio-ui-shape-shadow-{level}` | shape | shadow ladder (sm/md/lg) |
| `.studio-ui-width-{intent}` · `.studio-ui-height-{intent}` | layout | width / height intent |
| `.studio-ui-text-{variant}` | text | typography variant 적용 (size + style + 옵션 textTransform + default fg) |
| `.studio-ui-text-muted` | text | default fg → fgMuted override |
| `.studio-ui-accent-{color}-{variant}` | accent | AccentColors × variant |
| `.studio-ui-surface-{level}-{variant}` | surface | SurfaceColors × variant (tonal 제외) |
| `.studio-ui-status-{status}` | status | modifier — border / fg 교체 + focus 시 border-focus var override |
| `.studio-ui-interaction-disabled` · `-loading` | interaction | boolean modifier |
| `.studio-ui-is-interactive` | interaction | hover / active 게이트 (opt-in) |

(`.studio-ui-scale-{scale}` 클래스는 없다. 이전 설계의 `appScale` 메커니즘은 폐기됐다.)

class 이름은 서로 합쳐졌을 때 의미가 명확 하도록 설계됐다.
`.studio-ui-shape-gap-sm .studio-ui-text-body .studio-ui-accent-terracotta-solid .studio-ui-is-interactive` 한 줄을 봐도 클래스 이름만으로 무엇을 담당하는지 알 수 있다.

### 2.3 kebab 변환

```ts
// helpers.ts
export const kebab = (s: string): string =>
  s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace(/^-/, "");

// kebab("overlayHover")  → "overlay-hover"
// kebab("borderFocus")   → "border-focus"
// kebab("paddingX")      → "padding-x"
```

emit 함수가 도처에서 같은 함수를 쓴다. 변환의 일관성이 시스템 약속의 핵심이다.

---

## 3. Path-to-Var Helper 패턴 — 한 곳의 VALUES → 두 산출물

cream-faithful refactor 이후 추가된 핵심 메커니즘 이다. `tokens/helpers.ts` 의 4 함수가 같은 VALUES 트리 에서 globals.css의 var 정의와 TS의 var 참조 객체를 동시에 만든다. 이름 동기화 부담이 0이다.

### 3.1 4 함수

```ts
// 1. camelCase → kebab-case
export const kebab = (s: string): string => ...;

// 2. path 배열 → CSS var 이름
export const pathToCssVar = (path: readonly string[]): string =>
  `--studio-ui-${path.map(kebab).join("-")}`;

// 3. path 배열 → var() 참조 문자열
export const pathToVarRef = (path: readonly string[]): string =>
  `var(${pathToCssVar(path)})`;

// 4. VALUES 트리 walk — 각 string leaf에서 visit(path, value) 호출
export const walkValues = (
  values: Record<string, unknown>,
  prefix: readonly string[],
  visit: (path: readonly string[], value: string) => void,
): void => { /* 재귀 */ };

// 5. VALUES 트리 → var() 참조 트리 — 같은 모양, leaf만 var() 문자열로 치환
export const buildVarTree = <T extends Record<string, unknown>>(
  values: T,
  prefix: readonly string[],
): T => { /* 재귀 */ };
```

### 3.2 같은 VALUES가 두 곳에서 어떻게 쓰이는가

```ts
// VALUES — 단일 출처
export const SHAPE_VALUES = {
  height: { xs: "1.375rem", sm: "1.75rem", md: "2rem", lg: "2.5rem", xl: "3rem" },
  padding: { xs: "0.375rem", sm: "0.625rem", md: "1rem", lg: "1.5rem", xl: "2rem" },
  // ...
};

// (1) theme.css.ts — globals.css의 var 정의
walkValues(SHAPE_VALUES.height, ["shape", "height"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
  // path ["shape","height","md"] · value "2rem"
  // → "--studio-ui-shape-height-md": "2rem"
});

// (2) tokens.ts — TS의 var 참조 객체
const heightTree = buildVarTree(SHAPE_VALUES.height, ["shape", "height"]);
// heightTree.md === "var(--studio-ui-shape-height-md)"
```

같은 path 배열 (`["shape", "height", "md"]`) 이 한 쪽에선 CSS var 이름이 되고, 다른 쪽에선 그 var를 참조하는 `var(...)` 문자열이 된다. 이름이 어긋날 가능성 자체가 차단된다.

### 3.3 컴포넌트 사용

```ts
// 절대 금지 — raw "var(...)" 문자열
const wrong = style({ height: "var(--studio-ui-shape-height-md)" });

// 정상 — tokens 객체 참조
import { tokens } from "@studio-ui/web";
const right = style({ height: tokens.shapes.height.md });
//                            └ "var(--studio-ui-shape-height-md)" — 같지만 typo 불가
```

`tokens.X.Y.Z` 의 트리 모양이 TypeScript autocomplete로 노출된다. raw `var()` 작성 여지 자체가 없어진다.

---

## 4. 종합 `tokens` 객체

`web/tokens/tokens.ts` 가 컴포넌트가 import하는 유일한 모듈 이다. 5 시스템 토큰을 한 트리로 묶는다.

```ts
import { tokens } from "@studio-ui/web";

tokens.color.semantic.fg           // "var(--studio-ui-semantic-fg)"
tokens.color.accent.primary.s500   // "var(--studio-ui-accent-primary-500)"
tokens.color.surface.elevated      // "var(--studio-ui-surface-elevated)"
tokens.color.status.error.s400     // "var(--studio-ui-status-error-400)"
tokens.color.system.borderFocus    // "var(--studio-ui-system-border-focus)"
tokens.font.sans                   // "var(--studio-ui-font-sans)"
tokens.shapes.height.md.interaction// "var(--studio-ui-shape-height-md-interaction)"
tokens.shapes.padding.lg.layout    // "var(--studio-ui-shape-padding-lg-layout)"
tokens.shapes.radius.interaction   // "var(--studio-ui-shape-radius-interaction)"      — 단일
tokens.shapes.radius.layout.md     // "var(--studio-ui-shape-radius-layout-md)"        — 3 단
tokens.shapes.fontSize.md          // "var(--studio-ui-shape-font-size-md)"
tokens.shapes.dot.md               // "var(--studio-ui-shape-dot-md)"
tokens.shapes.shadow.sm            // "var(--studio-ui-shape-shadow-sm)"
tokens.shapes.constants.borderWidth// "var(--studio-ui-shape-border-width)"
tokens.shapes.atom.checkbox        // "var(--studio-ui-atom-checkbox)"
tokens.text.variant.body.size      // "var(--studio-ui-text-variant-body-size)"
tokens.width.full                  // "var(--studio-ui-width-full)"
tokens.height.screen               // "var(--studio-ui-height-screen)"
tokens.motion.state.duration       // "160ms" — motion만 literal (CSS var emit 안 함)
```

### 4.1 도출 흐름

| 카테고리 | 도출 방식 | 비고 |
|---|---|---|
| `tokens.color` | `core/tokens/color-refs.ts` 가 손으로 wrapping (core가 web의 helper를 모름) | accent / status는 color × slot loop |
| `tokens.font` | `buildVarTree(fontTokens, ["font"])` | |
| `tokens.shapes.*` | `buildVarTree(VALUES, ["shape", key])` × per key | walker 자동 derive |
| `tokens.shapes.atom` | `buildVarTree(ATOM_INTRINSIC, ["atom"])` | namespace `atom-` |
| `tokens.shapes.radius` | `buildVarTree(SHAPE_RADIUS, ["shape","radius"])` | mixed tree — `interaction` string leaf + `layout` nested |
| `tokens.text.variant` | `buildVarTree(TEXT_VARIANT_BASE, ["text","variant"])` | walker 자동 |
| `tokens.text.{weight,tracking}` | `buildVarTree(TEXT_WEIGHT/TEXT_TRACKING, …)` | 직교 축 |
| `tokens.width` · `tokens.height` | `buildVarTree(WIDTH_INTENT_VALUES, ["width"])`, `(HEIGHT_INTENT_VALUES, ["height"])` | namespace `width-`, `height-` |
| `tokens.motion` | core의 `motionTokens` 그대로 (literal ms · cubic-bezier) | CSS var emit 안 됨 — atom .css.ts가 빌드 시 인라인 |

### 4.2 Accent / Status 슬롯 키의 `s` 접두

```ts
tokens.color.accent.terracotta.s500  // "var(--studio-ui-accent-terracotta-500)"
```

TS 객체 키가 숫자-only보다 identifier-shape가 자연스러워서 `s` 접두를 둔다. CSS var 이름은 그대로 숫자 (`-500`) 다. codegen 시 `slotSuffix("s500") → "500"` 으로 strip된다.

```ts
const ACCENT_SLOTS_REF = ["s100", "s200", "s400", "s500", "s600", "s700", "canvas"] as const;
const STATUS_SLOTS_REF = ["s100", "s200", "s400", "s500", "s600", "s700"] as const; // status는 canvas 없음
```

---

## 5. theme.css.ts의 emit 패스

`vanilla-extract` 의 `globalStyle` 호출이 빌드 시 정적 CSS로 추출된다. 패스 순서가 cascade 우위를 결정한다. core와 web 두 패키지가 각자 자기 theme.css.ts를 가진다.

### 5.1 core/styles/theme.css.ts — 8 patches

```ts
// Pass 1 — semantic · interaction · system · font (light + dark)
//   :root { --studio-ui-semantic-* + --studio-ui-interaction-* + --studio-ui-system-* + --studio-ui-font-* }
//   [data-theme=dark] { semantic + interaction만 다른 값. system / font는 그대로 }
//
//   * walkValues + pathToCssVar가 emit의 80%를 자동 처리한다.
//   * systemColorAliases는 path 배열을 "var(...)" 로 풀어낸다 (literal var()를 VALUES에 두지 않는다).

// Pass 2 — accent slot OKLCH literal (light + dark)
//   :root { --studio-ui-accent-{color}-{slot}: oklch(...) for 8 colors × 6 slots }
//   :root { --studio-ui-accent-{color}-canvas: var(--studio-ui-semantic-bg) }  /* solid fg */
//   :root { --studio-ui-accent-primary-{slot}: var(--studio-ui-accent-terracotta-{slot}) }  /* default alias */
//   [data-theme=dark] { 같은 var, 다른 OKLCH literal }

// Pass 3 — surface slot (light + dark)
//   walkValues(surfaceColorSlots[mode], ["surface"], ...) — 4 var × 2 mode

// Pass 4 — status defaults (:root only)
//   :root { --studio-ui-status-{status}-{slot}: var(--studio-ui-accent-{StatusColorMap[status]}-{slot}) }
//          × 4 status × 6 slot = 24 var

// Pass 5 — accent · surface variant classes
//   .studio-ui-accent-{color}-{variant} { background, color, border-color, border-width, border-style }
//   .studio-ui-is-interactive.studio-ui-accent-{color}-{variant}:hover  { background-color override }
//   .studio-ui-is-interactive.studio-ui-accent-{color}-{variant}:active { background-color override }
//
//   .studio-ui-surface-{level}-{variant} { background-color · color · border-color · border-width · border-style }
//   .studio-ui-is-interactive.studio-ui-surface-{level}-{variant}:hover  { background-image: linear-gradient(overlay, overlay) }
//   .studio-ui-is-interactive.studio-ui-surface-{level}-{variant}:active { background-image: linear-gradient(overlay, overlay) }
//
//   * Surface hover가 background-image linear-gradient인 이유:
//     box-shadow inset 999px 같은 magic 대신 painting order가 자연스러운 layer 합성.
//   * accentColorProfile의 bg는 "var(--studio-ui-accent-{color}-500)" 같은 template — fillAccent가 {color} 치환.

// Pass 6 — status modifier
//   .studio-ui-status-{status} { border-color: status-400, color: status-700 }
//   .studio-ui-status-{status}:focus-visible {
//     --studio-ui-system-border-focus: var(--studio-ui-status-{status}-500);  /* var override — outline 메커니즘 동일 */
//   }
//
//   * 이전 설계의 outline:none, border-width:2px는 폐기됐다.
//     status focus는 base focus ring의 색만 status 색으로 교체한다. width / outline 메커니즘은 그대로다.

// Pass 7 — interaction (disabled · loading)
//   .studio-ui-interaction-disabled, .studio-ui-interaction-loading
//     { opacity: var(--studio-ui-system-disabled-opacity), pointer-events: none }

// Pass 8 — body global + reset + reduced motion
//   html, body { margin 0, font-family: sans, line-height: 1.5,
//                background: semantic-bg, color: semantic-fg, font-smoothing }
//   h1-h6 { margin 0, font-size: inherit, font-weight: inherit }  /* text variant 클래스가 책임 */
//   p { margin 0 }
//   *, *::before, *::after { box-sizing: border-box }
//   @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition/animation-duration: 0.01ms !important } }
//
//   * html font-size를 강제하지 않는다 — browser default 16px 유지. rem 토큰이 자동으로 OS / browser font 크기 키울 때 비례 확대.
```

### 5.2 web/styles/theme.css.ts — 5 passes

```ts
// Pass 1 — :root에 모든 shape · text CSS var 일괄 emit
//   walkValues가 shape 축 (height/width/padding intent split {size}.{interaction|layout}
//                + gap/fontSize/dot flat {size} + radius 비대칭 {interaction 단일, layout.{sm,md,lg}})
//                + shadow 3 levels + constants 6 + atom intrinsic + layout + width/height intent
//                + text variant 8 × 4 속성 + weight + tracking
//   를 모두 `--studio-ui-{namespace}-{path}` 로 emit한다. namespace가 path 첫 토큰이다.
//   radius 는 mixed tree — `--studio-ui-shape-radius-interaction` (단일) /
//                          `--studio-ui-shape-radius-layout-{sm,md,lg}` 로 emit.

// Pass 2 — Shape override ladder classes (Box prop API backing)
//   for size of SHAPE_SIZES:
//     .studio-ui-shape-padding-{size}    { padding: var(--...-padding-{size}-layout) }
//     .studio-ui-shape-padding-x-{size}  { padding-left/right: var(--...-padding-{size}-interaction) }
//     .studio-ui-shape-padding-y-{size}  { padding-top/bottom: var(--...-padding-{size}-interaction) }
//     .studio-ui-shape-gap-{size}        { gap: var(--...-gap-{size}) }
//   for size of RADIUS_LAYOUT_SIZES (sm/md/lg):
//     .studio-ui-shape-radius-{size}     { border-radius: var(--...-radius-layout-{size}) }
//   클래스명은 Box prop name 과 1:1. 내부 var 가 intent 결정 (Box 는 layout primitive).

// Pass 3 — Shadow classes
//   for level of SHADOW_LEVELS:
//     .studio-ui-shape-shadow-{level}    { box-shadow: var(...) }

// Pass 4 — Text variant classes (default color 포함)
//   for variant of TEXT_VARIANTS (8):
//     .studio-ui-text-{variant} { font-size · weight · lineHeight · letterSpacing · color (fg or fgMuted)
//                                 [+ textTransform: uppercase for overline]
//                                 [+ @media: TEXT_VARIANT_RESPONSIVE override — body tablet+ 13px] }
//   .studio-ui-text-muted { color: var(--studio-ui-semantic-fg-muted) }   /* color modifier */

// Pass 5 — Width / Height intent classes
//   .studio-ui-width-{intent}  { width: var(--studio-ui-width-{intent}) }
//   .studio-ui-height-{intent} { height: var(--studio-ui-height-{intent}) }
```

### 5.3 emit 순서가 cascade 우위인 경우

core Pass 5의 base variant class → Pass 6의 status modifier — 같은 element에 두 클래스가 모두 부착될 때 single-class specificity가 동률이므로 cascade가 emit 순서를 따른다. status가 뒤 라야 border / fg override가 작동한다.

web Pass 1의 `:root` var 정의 → Pass 2의 override class — 같은 이유다. override class가 뒤라야 `.studio-ui-shape-padding-md` 가 작동한다.

`!important` 도, nested selector도 사용하지 않는다. emit 순서만으로 cascade 두 단계를 구현한다.

---

## 6. Resolver 함수

런타임에 컴포넌트가 호출하는 **5 종** 순수 함수다. 모두 입력 props를 받아 className 문자열을 반환한다.

### 6.1 resolveColorClassnames (core)

```ts
const StatusColorMap: Record<Exclude<StatusTypes, "default">, AccentColors> = {
  error: "rust", warning: "mustard", success: "sage", info: "sky",
};

export const resolveColorClassnames = (
  color: AccentColors | SurfaceColors,
  variant: ColorVariants,
  status: StatusTypes = "default",
): string => {
  const effectiveColor = status === "default" ? color : StatusColorMap[status];
  const scope = isSurfaceColor(effectiveColor) ? "surface" : "accent";
  const base = `studio-ui-${scope}-${effectiveColor}-${variant}`;
  const statusPart = status === "default" ? "" : ` studio-ui-status-${status}`;
  return `${base}${statusPart}`;
};
```

`blend` 인자는 폐기됐다. gradient end color 메커니즘은 현재 코드에 없다.

### 6.2 resolveShapeClass (web)

```ts
export const resolveShapeClass = (
  overrides?: Partial<Record<ShapeOverrideKeys, ShapeSizes>>,
): string => {
  if (!overrides) return "";
  return Object.entries(overrides)
    .filter(([, size]) => size !== undefined)
    .map(([key, size]) => `studio-ui-shape-${kebab(key)}-${size}`)
    .join(" ");
};
```

ShapeOverrideKeys 5 종은 `padding`, `paddingX`, `paddingY`, `radius`, `gap` 이다. 컴포넌트는 결과를 다른 className과 합치기만 한다.

### 6.3 resolveTextClass (web)

```ts
export const resolveTextClass = (variant: TextVariants): string =>
  `studio-ui-text-${variant}`;
```

가장 단순하다. 1D 단일 축이다.

### 6.4 resolveWidthClass · resolveHeightClass (web)

```ts
export const resolveWidthClass = (intent?: WidthIntents): string =>
  intent ? `studio-ui-width-${intent}` : "";

export const resolveHeightClass = (intent?: HeightIntents): string =>
  intent ? `studio-ui-height-${intent}` : "";
```

intent vocabulary가 다르므로 (Height만 `screen` 을 보유) 두 resolver를 분리한다.

### 6.5 resolveInteractionClass (core)

```ts
export type InteractionState = { disabled?: boolean; loading?: boolean };

export const resolveInteractionClass = (state: InteractionState): string => {
  const parts: string[] = [];
  if (state.disabled) parts.push("studio-ui-interaction-disabled");
  if (state.loading) parts.push("studio-ui-interaction-loading");
  return parts.join(" ");
};
```

두 boolean을 받아 0~2 className을 반환한다. 자세한 의미는 [Interaction System § 4](../systems/interaction.md) 에 있다.

### 6.6 Resolver의 공통 모양

- 입력은 컴포넌트가 받은 props 그대로다
- 출력은 공백 구분 className 문자열이다 (React `className` 에 그대로 들어간다)
- 외부 상태 참조가 없다 (closure, global, DOM 모두 없다)
- 같은 입력에 대해 같은 출력이 보장된다 (memoize 안전하다)

이 약속 덕에 SSR, 정적 렌더, 테스트 snapshot에서도 같은 결과를 얻는다.

---

## 7. Provider 구현

### 7.1 책임 요약

| Provider prop | 효과 | DOM 변경 위치 |
|---|---|---|
| `isDark` | `[data-theme=dark]` attribute | `<html>` |
| `primaryColor` | `--studio-ui-accent-primary-{slot}` 6 var + `--studio-ui-system-border-focus` 재지정 | `<html>` inline style |
| `statusColors` | `--studio-ui-status-{status}-{slot}` 부분 override | `<html>` inline style |

Provider는 값을 만들지 않는다. 이미 globals.css에 있는 var의 포인터를 재지정 하거나 `<html>` attribute를 토글할 뿐이다.

### 7.2 구현 패턴 — DOM wrapper 없음

```tsx
import { ACCENT_SLOTS, pathToCssVar } from "@studio-ui/core";

const setVars = (primaryColor, statusColors) => {
  const out = [];
  for (const slot of ACCENT_SLOTS) {
    out.push([
      pathToCssVar(["accent", "primary", slot]),
      `var(${pathToCssVar(["accent", primaryColor, slot])})`,
    ]);
  }
  // --system-border-focus를 같은 곳에서 재선언한다. declaring element에서 eager resolve되어 inherit된다.
  out.push([
    pathToCssVar(["system", "border", "focus"]),
    `var(${pathToCssVar(["accent", "primary", "500"])})`,
  ]);
  if (statusColors) {
    for (const [status, color] of Object.entries(statusColors)) {
      for (const slot of ACCENT_SLOTS) {
        out.push([
          pathToCssVar(["status", status, slot]),
          `var(${pathToCssVar(["accent", color, slot])})`,
        ]);
      }
    }
  }
  return out;
};

export const StudioUIProvider = ({ isDark, primaryColor, statusColors, children }) => {
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    const entries = setVars(primaryColor, statusColors);
    for (const [name, value] of entries) root.style.setProperty(name, value);
    return () => entries.forEach(([name]) => root.style.removeProperty(name));
  }, [primaryColor, statusColors]);

  return <>{children}</>;   // DOM wrapper 없음
};
```

세부 사항은 다음과 같다.

1. **`data-theme` 만 `<html>` 의 attribute** — bg가 페이지 전체에 영향을 준다. `[data-theme=dark]` selector다.
2. **inline var도 `:root`** — `documentElement.style.setProperty`. wrapper를 만들지 않으므로 App root의 layout에 영향이 0이다.
3. **하드코딩된 var 이름 없음** — `pathToCssVar(["accent", "primary", slot])` 처럼 path 배열로 derive한다. namespace나 slot이 바뀌어도 한 곳만 갱신한다.
4. **`--studio-ui-system-border-focus` 도 함께 재지정** — declaring element에서 eager resolve된다. 자식 element의 `.studio-ui-status-*:focus-visible` 의 own declaration은 그 element에서 다시 resolve된다 (Pass 6의 var override가 자식에서 정상 작동).

### 7.3 Provider가 하지 않는 일

- 새 색·새 형태·새 시간 정의 (theme.css.ts만의 권한이다)
- 컴포넌트 props의 변환 (resolver만의 권한이다)
- 자식 컴포넌트로 context 주입 (값이 모두 CSS 차원에 있으므로 React context가 불필요하다)
- DOM wrapper element 생성 (`documentElement` 의 style / attribute만 건드린다)
- `appScale` 같은 ladder toggle (5 단 ladder는 컴포넌트 위계 vocabulary — [Theory § 7](../theory.md) 참조)

Provider가 React context를 쓰지 않는 점은 의도된 결정이다. 컴포넌트가 Provider를 의식하지 않고 동작한다. `useContext` 호출이 컴포넌트 코드에 등장하지 않는다.

### 7.4 SSR · FOUC 처리

`isDark` 를 `useEffect` 로 적용하면 SSR 첫 페인트가 항상 light로 나가 FOUC가 발생한다. 두 단계로 막는다.

1. **server-side initial value** — Next.js 같은 환경에서 cookie나 header로 서버에서 `isDark` 를 결정해 `<html data-theme="...">` 를 처음부터 박는다. Provider의 `useEffect` 는 client 변경 만 처리한다.
2. **prefers-color-scheme 자동 감지** — App 단에서 `window.matchMedia("(prefers-color-scheme: dark)")` 결과로 초기값을 결정할 수 있다 (Provider 자체는 prop만 받는다).

### 7.5 escape hatch — 컴포넌트가 토큰 값을 알아야 할 때

원칙적으로 컴포넌트는 색·시간·형태 값을 모른다. 그러나 외부 라이브러리 (차트, WebGL) 에 색 string을 넘겨야 하거나, SVG의 `currentColor` 가 안 통하는 케이스가 있다.

해결책은 **`getComputedStyle` 로 var 해석** 이다 (React context를 추가하지 않는다).

```ts
const root = document.documentElement;
const fillColor = getComputedStyle(root)
  .getPropertyValue("--studio-ui-accent-primary-500").trim();
```

이 패턴이 여러 곳에 등장하면 해당 케이스가 시스템에 없다는 신호 다. 새 토큰이나 새 추상화로 흡수해야 한다.

---

## 8. 의존성 그래프 / Import 규칙

### 8.1 화살표는 import 방향

import 방향은 일방향이다. `web → core` 만 허용된다. core는 web을 모른다. layer (Tokens → Primitives → Atoms) 는 의존축이고, 패키지는 sub-system별 수직 자르기다. 두 축은 직교다.

```
@studio-ui/core (medium-agnostic)
  ┌────────────────────────────────────────┐
  │  tokens/{palette · accent-slots ·       │
  │   colors · motions · system · fonts ·   │
  │   helpers · color-refs}                 │
  │           ▲                             │
  │           │                             │
  │  styles/theme.css.ts                    │
  │           │                             │
  │  resolvers/{color · interaction}        │
  └──────────┬──────────────────────────────┘
             │ public exports (types · resolvers · motionTokens · safe const + helpers)
             ▼
@studio-ui/web (medium-specific = screen)
  ┌─────────────────────────────────────────┐
  │  tokens/{shapes-values · text-values ·   │
  │   tokens}                                │
  │           ▲                              │
  │  styles/theme.css.ts                     │
  │           │                              │
  │  resolvers/{shape · text · width · height}│
  │           │                              │
  │  internal/{recipes · joinClass · flex-maps}│
  │           │                              │
  │  provider · primitives · atoms ·         │
  │  molecules · components · templates      │
  └──────────┬──────────────────────────────┘
             │
             ▼
       app (consumer)
```

### 8.2 Import 허용 / 금지

| 모듈 | 패키지 | import 가능 | import 금지 |
|---|---|---|---|
| `tokens/palette.ts` | core | (leaf) | — |
| `tokens/accent-slots.ts` | core | palette 타입 | — |
| `tokens/colors-*` | core | palette 타입 | accent-slots의 값 |
| `tokens/motions · system · fonts` | core | (leaf) | — |
| `tokens/helpers.ts` | core | (leaf) | — |
| `tokens/color-refs.ts` | core | colors / palette 타입, helpers, 토큰 객체의 키 (값 walker가 path만 씀) | palette / accent-slots의 값 |
| `tokens/shapes-values · text-values` | web | (leaf) | — |
| `tokens/tokens.ts` | web | 자기 VALUES + core의 `buildVarTree`, `colorTokens`, `fontTokensRef`, `motionTokens` | core의 codegen-only 값 |
| `core/styles/theme.css.ts` | core | core tokens 전부 (palette · accent-slots의 값 포함 — codegen 권한) | shape, provider, primitives, atoms |
| `web/styles/theme.css.ts` | web | web의 VALUES + core의 `walkValues`, `pathToCssVar` | core의 codegen-only 값 |
| `core/resolvers/*` | core | core tokens의 타입만 | palette / accent-slots의 값 |
| `web/resolvers/*` | web | web tokens의 타입만 | core의 codegen-only 값 |
| `web/atoms/*.css.ts` | web | `motionTokens` (값) + `tokens` 객체 (var ref) + 자기 패키지 타입 | core의 codegen-only 값 |
| `web/provider · primitives · atoms · molecules · components · templates` | web | core의 색·motion 타입 + resolver + helpers + `tokens` 객체 | core의 codegen-only 값 |
| 외부 소비자 (`app` 등) | — | `@studio-ui/core` + `@studio-ui/web` 의 public exports | 패키지 subpath (없음) |

### 8.3 핵심 격리 — Palette 차원 + eslint 차원

**패키지 차원** — `palette` 와 `accent-slots` 의 값은 `@studio-ui/core` 의 `index.ts` 에서 export되지 않는다. 외부 (web, ppt, 컴포넌트 등) 가 `@studio-ui/core` 에서 가져갈 수 없다. exports map에 `./tokens/...` subpath도 없다.

**eslint 차원** — 패키지 내부 (core의 다른 모듈에서 우회 import) 도 차단한다.

```js
// eslint.config.js — no-restricted-imports 패턴
{
  files: [
    "packages/core/src/resolvers/**",
    "packages/web/src/**",
    "apps/*/src/**",
  ],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [
        { group: ["**/tokens/palette", "@studio-ui/core/tokens/palette"], importNames: ["palette"], message: "..." },
        { group: ["**/tokens/accent-slots", "@studio-ui/core/tokens/accent-slots"], message: "..." },
        // oklch-curve 격리 룰은 코드에 oklch-curve 모듈이 없으므로 노이즈다. 보존은 미래 호환용.
      ],
    }],
  },
}
```

이중 안전망이다. 패키지 인터페이스가 1차 차단을, eslint가 내부 우회 차단을 담당한다.

### 8.4 `tokens/*` 값 vs 타입의 분리

resolver, provider, 컴포넌트가 token 모듈을 import할 때 타입만 가져간다.

```ts
// resolvers/color.ts — 좋은 예
import type { AccentColors, ColorVariants, StatusTypes } from "@/tokens/colors";

// resolvers/color.ts — 나쁜 예 (런타임에 토큰 객체가 번들에 포함됨)
import { semanticColorTokens } from "@/tokens/colors";  // ← 금지
```

런타임에는 값이 globals.css에만 살아 있어야 한다. JS 번들에 토큰 객체가 들어가면 같은 값이 두 곳에 있게 되어 single source of truth 약속이 깨진다.

**예외 1 — motion** — `motionTokens` 의 값은 빌드 시 정적 CSS 문자열에 인라인되므로 JS 번들에 들어가지 않는다 (vanilla-extract dead-code-eliminate). `atoms/*.css.ts` 가 `tokens/motions` 를 값으로 import하는 것이 정상이다.

**예외 2 — `tokens.color.semantic` 객체의 var ref** — `tokens.color.semantic.fg` 같은 값은 literal var() 문자열 이므로 토큰 값 이 아니다. atom .css.ts와 컴포넌트가 자유롭게 import할 수 있다.

---

## 9. 빌드 파이프라인

```
[빌드 시작 — vite build per package]
    │
    ▼
1. vanilla-extract가 .css.ts 파일을 평가한다
    │   ├─ core/src/styles/theme.css.ts → 8 emit passes → core dist/style.css
    │   ├─ web/src/styles/theme.css.ts  → 5 emit passes → web dist/style.css
    │   └─ web/src/atoms/*.css.ts        → motion 값 인라인 → atom 정적 CSS 추출 (web dist/style.css와 합쳐진다)
    │
    ▼
2. tokens/*.ts 컴파일 (TS → JS, 타입 체크)
    │
    ▼
3. resolvers · provider · primitives · atoms · molecules · components · templates 번들
    │   - tokens의 값은 거의 들어가지 않는다 (motion만 인라인 후 dead-code-eliminate)
    │   - 타입 정보 + tokens 객체 (var ref 문자열) 사용
    │
    ▼
4. dist/index.js + dist/style.css 산출 (per package)
    │
    ▼
[런타임]
    │
    ▼
사용자 앱이 import "@studio-ui/core/styles.css"
                 + import "@studio-ui/web/styles.css"
                 + import { StudioUIProvider, Box, Button } from "@studio-ui/web"
    │
    ▼
Provider mount
    ├─ <html>.dataset.theme
    └─ <html>.style — primaryColor · statusColors var override

Component render
    ├─ resolveColorClassnames(color, variant, status)
    ├─ resolveShapeClass({padding, paddingX, paddingY, radius, gap})
    ├─ resolveTextClass(variant)
    ├─ resolveWidthClass(intent) · resolveHeightClass(intent)
    └─ resolveInteractionClass({disabled, loading})
        → className 결합 → DOM
```

빌드는 두 결과만 만든다. 각 패키지의 `dist/style.css` (theme.css.ts + atom .css.ts 합산) 과 `dist/index.js` 다.

---

## 10. 테스트 전략 (개요)

| 검증 대상 | 도구 | 방식 |
|---|---|---|
| globals.css 결정성 | vitest snapshot | theme.css.ts 평가 결과를 `__snapshots__/style.css.snap` 으로 잠근다 |
| resolver 순수성 | vitest property test (fast-check) | 임의 입력 N 회 × 두 번 호출 → 같은 출력 |
| Palette / accent-slots 격리 | ESLint `no-restricted-imports` | 위 모듈의 값 import를 codegen 외부에서 차단한다 |
| Provider 부수효과 | @testing-library/react | mount 후 `<html>.dataset.theme`, `<html>.style` 이 prop과 일치하는지 |
| CSS var 이름 일관성 | vitest + 정규식 | dist/style.css의 모든 var가 `^--studio-ui-(semantic\|interaction\|system\|font\|accent\|surface\|status\|shape\|text\|atom\|avatar\|layout\|width\|height)-` 매칭 |
| Token 값 vs 타입 분리 | ESLint `no-restricted-imports` | resolver, provider, primitives에서 token 값 import를 차단한다 (motion만 예외 — atom .css.ts에서 허용) |
| `tokens` 객체와 globals.css의 path 일치 | vitest unit | 같은 path 배열이 양쪽에서 같은 이름을 만드는지 |
| Interaction className | vitest unit | `resolveInteractionClass({disabled, loading})` 의 4 케이스 |

각 검증은 기계적 규칙 을 코드로 표현한다. 사람의 리뷰가 매번 잡지 않아도 된다.

---

## 11. 확장 시 변경 지점

| 변경 | 만지는 파일 |
|---|---|
| 새 palette 색 추가 | `tokens/palette.ts` (seed) + `tokens/accent-slots.ts` (per-color × per-mode LC 테이블 추가) |
| 새 semantic 키 (예: `accent-bg`) | `tokens/colors-semantic.ts` (`SemanticColors` 타입 + `semanticColorTokens` 값) → `theme.css.ts` 자동 emit (walker가 잡는다) |
| 새 surface level | `tokens/colors-semantic.ts` (`SURFACE_COLORS` + `surfaceColorSlots` + `surfaceColorProfile`) |
| 새 variant (예: `tinted`) | `tokens/colors-accent.ts` (`ColorVariants` 확장) → `accentColorProfile` 행 추가 → `theme.css.ts` 자동 emit. **참고**: 4 종이 강도 ladder를 채우므로 5 번째는 의미 겹침 위험이 있다. |
| 새 status | `tokens/colors-accent.ts` (`StatusTypes` 확장 + `StatusColorMap` 매핑) → `theme.css.ts` 자동 |
| 새 atom intrinsic size | `tokens/shapes-values.ts` 의 `ATOM_INTRINSIC` 객체에 key 추가. ShapeSizes ladder를 건드리지 않는다 ([Shape System § 7](../systems/shape.md)) |
| 새 size 단계 (예: `2xl`) | `tokens/shapes-values.ts` (`SHAPE_SIZES` + 각 ladder per key에 값 추가) → web theme.css.ts 자동 |
| 새 ShapeOverrideKey | `tokens/shapes-values.ts` (`ShapeOverrideKeys` + `SHAPE_OVERRIDE_KEYS`) → resolver 자동 처리 |
| 새 text variant | `tokens/text-values.ts` (`TEXT_VARIANTS` + `TEXT_VALUES` + `TEXT_TRANSFORM` + `TEXT_DEFAULT_FG`) → web theme.css.ts 자동 |
| 새 Width / Height intent | `tokens/shapes-values.ts` (`WIDTH_INTENT_VALUES` / `HEIGHT_INTENT_VALUES`) → web theme.css.ts 자동 |
| 새 layout chrome 값 | `tokens/shapes-values.ts` (`LAYOUT_VALUES`) → `tokens.shapes.layout.X` 자동 |
| 새 motion duration · easing primitive | `tokens/motions.ts` (`MotionDurations` / `MotionEasings` + 토큰) → semantic에서 참조 시 자동 적용 |
| 새 motion semantic role | `tokens/motions.ts` (`MotionRoles` + motionTokens) → atom .css.ts가 새 role을 참조 |
| 새 interaction state (예: `readonly`) | `resolvers/interaction.ts` + `core/styles/theme.css.ts` Pass 7 |
| 새 Provider prop | `provider/StudioUIProvider.tsx` (prop 추가 + side-effect 로직) |
| 새 atom (Toggle, Radio, ...) | `atoms/{Name}.tsx + .css.ts` 추가, `atoms/index.ts` export, `src/index.ts` re-export |
| 새 Primitive | (기본 5로 확정됐다 — Heading 은 Text 로 흡수. 추가 시 theory.md 의 "Primitive 5 종" 결정 단위가 흔들린다. 신중하게 판단한다.) |

규칙적인 지점만이 추가의 진입점이다. 새 시스템을 통째로 추가하는 일은 이 표에 없다. theory.md부터 갱신해야 하는 변경이다.
