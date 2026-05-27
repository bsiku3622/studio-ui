# Naming

이 문서는 시스템의 어휘 규칙 한 곳이다. TS 차원과 CSS 차원의 이름이 기계적으로 변환 되도록 정해져 있다.

---

## 1. TS 차원

### 타입 — PascalCase + suffix

| suffix | 의미 | 예 |
|---|---|---|
| `~~Colors` | 색의 카테고리 / 집합 union | `PaletteColors`, `AccentColors`, `SurfaceColors`, `SemanticColors`, `InteractionColors` |
| `~~Variants` | 강도 / 스타일 ladder | `ColorVariants` (`solid·tonal·outline·ghost`), `TextVariants` (`display·h1·h2·h3·body·caption·overline`) |
| `~~Types` | 행위 / 상태 union | `StatusTypes` (`default·error·warning·success·info`) |
| `~~Slots` | 슬롯 키 union | `AccentSlots` (`100·200·400·500·600·700`) |
| `~~Keys` | 객체 키 union | `ShapeOverrideKeys`, `FontKeys`, `SystemColorKeys`, `SystemColorAliasKeys` |
| `~~Sizes` | size vocabulary | `ShapeSizes` (`xs·sm·md·lg·xl`), `AvatarSize` (`sm·md·lg`), `ButtonSize`, `IconSize`, `SpinnerSize`, `IconButtonSize` |
| `~~Intents` | 1D intent token의 키 | `WidthIntents`, `HeightIntents` |
| `~~Levels` | 단계 ladder | `ShadowLevels` (`sm·md·lg`) |
| `~~Roles` | 역할 매핑 union | `MotionRoles` (`hover·focus·press·state·enter·exit`) |
| `~~Durations / ~~Easings` | 시간 primitive | `MotionDurations`, `MotionEasings` |
| `~~Profile` | variant × CSS field 매핑 | `AccentColorProfile`, `SurfaceColorProfile` |
| `~~Token` | 단일 token 타입 | `MotionToken` (`{duration, easing}`) |
| `~~Seed` | 토큰의 씨앗값 | `PaletteSeed` (`{H, C500}`) |
| `~~State` | runtime 상태 | `InteractionState` (`{disabled?, loading?}`) |

`Scales`, `SCALES` 는 폐기됐다. 5 단 ladder는 `ShapeSizes`, `SHAPE_SIZES` 로 명명된다. 컴포넌트 위계 vocabulary 임을 이름에 반영한다 ([Theory § 7](../theory.md)).

### const — VALUES 우선

| suffix | 의미 | 예 |
|---|---|---|
| `~~_VALUES` | 2D · key-rooted VALUES 트리 (UPPER_SNAKE) | `SHAPE_VALUES`, `TEXT_VALUES`, `SHADOW_VALUES`, `WIDTH_INTENT_VALUES`, `HEIGHT_INTENT_VALUES`, `ATOM_INTRINSIC`, `AVATAR_VALUES`, `LAYOUT_VALUES` |
| `~~_CONSTANTS` | 1D 단일 상수 | `SHAPE_CONSTANTS` |
| `~~Tokens` | 1D 또는 mode-aware 토큰 객체 (camelCase) | `semanticColorTokens`, `interactionColorTokens`, `systemColorTokens`, `fontTokens`, `motionDurationTokens`, `motionEasingTokens`, `motionTokens` |
| `~~Slots` | 슬롯 매핑 객체 | `surfaceColorSlots` |
| `~~Profile` | variant 매핑 | `accentColorProfile`, `surfaceColorProfile` |
| `~~Map` | 단순 매핑 | `StatusColorMap` |
| `~~Aliases` | path alias | `systemColorAliases` |

UPPER_SNAKE와 camelCase의 구분은 다음과 같다. VALUES (빌드 타임에 walk되는 트리) 와 CONSTANTS는 UPPER_SNAKE, 런타임에 직접 import되는 Tokens 객체 는 camelCase다.

**예외 (suffix 없음)** — `palette` 자체는 의미 그대로다. `accentColorProfile.solid.bg` 도 명명 의미 그대로다.

### 상수 배열 — UPPER_SNAKE

| 이름 | 의미 |
|---|---|
| `SHAPE_SIZES` | `["xs","sm","md","lg","xl"]` (이전 `SCALES` 폐기) |
| `ACCENT_SLOTS` | `["100","200","400","500","600","700"]` |
| `SHAPE_OVERRIDE_KEYS` | `["padding","paddingX","paddingY","radius","gap"]` (5 종 — 이전 3 종에서 확장) |
| `SHADOW_LEVELS` | `["sm","md","lg"]` |
| `TEXT_VARIANTS` | `["display","h1","h2","h3","body","caption","overline"]` |
| `SURFACE_COLORS` | `["canvas","subtle","elevated","overlay"]` (이전 `SurfaceColorSet` 폐기, helper `isSurfaceColor` 도입) |
| `PALETTE_COLORS` | `["terracotta", ..., "stone"]` 8 색 순서 보장 |
| `ACCENT_HUE` | `Record<PaletteColors, number>` (Hue 매핑) |
| `ACCENT_LIGHT_LC`, `ACCENT_DARK_LC` | per-color slot OKLCH (L·C 배열) — accent-slots.ts |

### 함수 — camelCase

| 카테고리 | 시그니처 |
|---|---|
| Resolver | `resolveColorClassnames(color, variant, status?) → string` |
| Resolver | `resolveShapeClass(overrides?: Partial<Record<ShapeOverrideKeys, ShapeSizes>>) → string` |
| Resolver | `resolveTextClass(variant: TextVariants) → string` |
| Resolver | `resolveWidthClass(intent?: WidthIntents) → string` |
| Resolver | `resolveHeightClass(intent?: HeightIntents) → string` |
| Resolver | `resolveInteractionClass(state: InteractionState) → string` |
| Helper | `kebab(s: string) → string` |
| Helper | `pathToCssVar(path: readonly string[]) → string` |
| Helper | `pathToVarRef(path: readonly string[]) → string` |
| Helper | `walkValues(values, prefix, visit) → void` |
| Helper | `buildVarTree(values, prefix) → T` |
| Predicate | `isSurfaceColor(c: string) → c is SurfaceColors` |

`Class` (단수) vs `Classnames` (복수) — 한 클래스를 반환하면 `Class`, 여러 클래스 조합을 반환하면 `Classnames` 다 (color resolver만 base + status modifier 둘을 합쳐 반환하므로 복수다).

`blend` 인자는 폐기됐다. `resolveColorClassnames` 의 4 번째 인자였던 gradient end color 메커니즘은 현재 코드에 없다.

---

## 2. CSS 차원

### CSS Var — `--studio-ui-{namespace}-{kebab path}`

namespace는 현재 코드 기준으로 다음과 같다.

| namespace | 의미 | 예 |
|---|---|---|
| `semantic` | L1a 6 키 | `--studio-ui-semantic-bg`, `--studio-ui-semantic-fg-muted`, `--studio-ui-semantic-border-strong` |
| `interaction` | L1b overlay 4 종 | `--studio-ui-interaction-overlay-hover` |
| `system` | L1c — disabledOpacity literal + borderFocus alias | `--studio-ui-system-border-focus`, `--studio-ui-system-disabled-opacity` |
| `font` | L1d 2 종 | `--studio-ui-font-sans`, `--studio-ui-font-mono` |
| `accent` | L2a slot var + canvas slot | `--studio-ui-accent-terracotta-500`, `--studio-ui-accent-primary-canvas` |
| `surface` | L2b 4 levels | `--studio-ui-surface-canvas` |
| `status` | status default alias | `--studio-ui-status-error-400` |
| `shape` | ladder per key + constants + shadow + icon | `--studio-ui-shape-radius-md`, `--studio-ui-shape-shadow-sm`, `--studio-ui-shape-padding-x-md`, `--studio-ui-shape-border-width`, `--studio-ui-shape-icon-md` |
| `text` | typography per-variant | `--studio-ui-text-body-size`, `--studio-ui-text-overline-tracking` |
| `atom` | atom intrinsic 고정값 | `--studio-ui-atom-checkbox`, `--studio-ui-atom-toggle-width` |
| `avatar` | Avatar 3 단 | `--studio-ui-avatar-md` |
| `layout` | layout chrome | `--studio-ui-layout-sidebar-width`, `--studio-ui-layout-app-shell-header-height` |
| `width`, `height` | intent classes | `--studio-ui-width-full`, `--studio-ui-height-screen` |

(palette namespace는 코드에 없다. palette는 emit되지 않는다. accent slot var가 OKLCH를 직접 보유한다.)

**light / dark는 var 이름에 들어가지 않는다.** 같은 var가 `:root` 와 `[data-theme=dark]` 블록에서 다른 값을 가진다.

### kebab 변환 규칙

```ts
// helpers.ts
export const kebab = (s: string): string =>
  s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace(/^-/, "");

// 예
kebab("overlayHover")     → "overlay-hover"
kebab("borderFocus")      → "border-focus"
kebab("borderStrong")     → "border-strong"
kebab("fgMuted")          → "fg-muted"
kebab("paddingInline")    → "padding-inline"
kebab("focusRingWidth")   → "focus-ring-width"
kebab("appShellHeaderHeight") → "app-shell-header-height"
```

theme.css.ts의 emit 함수가 도처에서 같은 kebab() 를 쓴다.

### path → CSS var 자동 변환

VALUES 트리의 path가 그대로 CSS var 이름이 된다 (`pathToCssVar`).

```ts
pathToCssVar(["shape", "height", "md"])         → "--studio-ui-shape-height-md"
pathToCssVar(["semantic", "fgMuted"])           → "--studio-ui-semantic-fg-muted"
pathToCssVar(["accent", "primary", "500"])      → "--studio-ui-accent-primary-500"
pathToCssVar(["layout", "appShellHeaderHeight"])→ "--studio-ui-layout-app-shell-header-height"
```

namespace는 path의 첫 토큰 이다. `shape`, `semantic`, `accent`, `layout`, `atom`, `avatar`, `width`, `height` 등이 그대로 첫 토큰이 된다.

### CSS Class — `.studio-ui-{scope}-{identifier}[-{modifier}]`

| 패턴 | scope | 예 |
|---|---|---|
| `.studio-ui-shape-padding-{size}` | shape override | `.studio-ui-shape-padding-md`, `.studio-ui-shape-radius-md` |
| `.studio-ui-shape-padding-x-{size}` · `-padding-y-{size}` | shape override | `.studio-ui-shape-padding-x-lg` |
| `.studio-ui-shape-shadow-{level}` | shape shadow | `.studio-ui-shape-shadow-sm` |
| `.studio-ui-width-{intent}` · `.studio-ui-height-{intent}` | layout intent | `.studio-ui-width-full`, `.studio-ui-height-screen` |
| `.studio-ui-text-{variant}` | text | `.studio-ui-text-body`, `.studio-ui-text-display`, `.studio-ui-text-overline` |
| `.studio-ui-text-muted` | text color modifier | (단일) — fg → fgMuted override |
| `.studio-ui-accent-{color}-{variant}` | accent | `.studio-ui-accent-terracotta-solid`, `.studio-ui-accent-primary-tonal` |
| `.studio-ui-surface-{level}-{variant}` | surface | `.studio-ui-surface-elevated-solid` |
| `.studio-ui-status-{status}` | status modifier | `.studio-ui-status-error` |
| `.studio-ui-interaction-disabled` · `-loading` | interaction modifier | (단일) |
| `.studio-ui-is-interactive` | interaction opt-in | (단일) |

(`.studio-ui-scale-{scale}` 패턴은 없다. `appScale` Provider prop과 App-level scale toggle은 폐기됐다.)

여러 클래스가 합쳐졌을 때 클래스 이름만 봐도 무엇을 담당하는지 알 수 있다.

```html
<button class="studio-ui-is-interactive
                studio-ui-accent-primary-solid
                studio-ui-status-error
                studio-ui-interaction-disabled">
  ...
</button>
```

→ 인터랙티브 (hover/active 발동), primary 색 solid variant, error 상태 (border / fg swap + focus 시 status-500 색), disabled (opacity + pointer-events).

---

## 3. light / dark 처리

var 이름에 mode가 들어가지 않는다. selector가 분기를 담당한다.

```css
:root                { --studio-ui-semantic-bg: #faf9f7; }
[data-theme=dark]    { --studio-ui-semantic-bg: #1a1a1a; }
```

같은 var, 다른 값이다. Provider가 `<html data-theme="dark">` 를 토글하면 모든 mode-aware var가 한꺼번에 다른 값으로 바뀐다.

mode-independent 값 (system, font, constants, atom, avatar, layout, shape, text size 등) 은 `[data-theme=dark]` 에서 재정의되지 않는다.

---

## 4. `.is-interactive` opt-in

[Interaction System § 3](../systems/interaction.md) 의 cream 컨벤션이다. atom (Button, Field, IconButton, Chip, NavItem, Switch 등) 이 root className에 자동 부착한다. Box 등 정적 surface는 부착하지 않는다 → hover/active가 미발동된다.

CSS rule 측은 복합 selector 로 게이트한다.

```css
.studio-ui-accent-terracotta-solid                      { /* base — 항상 적용 */ }
.studio-ui-is-interactive.studio-ui-accent-terracotta-solid:hover { /* opt-in 시만 */ }
```

---

## 5. `tokens` 객체 — var ref tree

`web/tokens/tokens.ts` 가 컴포넌트가 import하는 유일한 모듈 이다. 5 시스템 토큰을 한 트리로 묶는다. 자세한 도출은 [Spec § 4](./spec.md) 에 있다.

```ts
import { tokens } from "@studio-ui/web";

tokens.color.semantic.fg              // "var(--studio-ui-semantic-fg)"
tokens.color.accent.primary.s500      // "var(--studio-ui-accent-primary-500)"
tokens.color.surface.elevated         // "var(--studio-ui-surface-elevated)"
tokens.color.status.error.s400        // "var(--studio-ui-status-error-400)"
tokens.color.system.borderFocus       // "var(--studio-ui-system-border-focus)"
tokens.font.sans                      // "var(--studio-ui-font-sans)"
tokens.shapes.height.md               // "var(--studio-ui-shape-height-md)"
tokens.shapes.shadow.sm               // "var(--studio-ui-shape-shadow-sm)"
tokens.shapes.constants.borderWidth   // "var(--studio-ui-shape-border-width)"
tokens.shapes.atom.checkbox           // "var(--studio-ui-atom-checkbox)"
tokens.shapes.avatar.md               // "var(--studio-ui-avatar-md)"
tokens.shapes.layout.sidebarWidth     // "var(--studio-ui-layout-sidebar-width)"
tokens.text.body.size                 // "var(--studio-ui-text-body-size)"
tokens.width.full                     // "var(--studio-ui-width-full)"
tokens.height.screen                  // "var(--studio-ui-height-screen)"
tokens.motion.state.duration          // "160ms" — motion만 literal
```

#### Accent / Status 슬롯의 `s` 접두

TS 객체 키가 숫자-only보다 identifier-shape가 자연스러워서 `s` 접두를 둔다. CSS var 이름은 그대로 숫자 (`-500`) 다.

```ts
tokens.color.accent.terracotta.s500   // "var(--studio-ui-accent-terracotta-500)"
tokens.color.accent.terracotta.canvas // "var(--studio-ui-accent-terracotta-canvas)" — slot canvas만 예외 (식별자 가능)
tokens.color.status.error.s400        // status는 canvas 슬롯 없음
```

---

## 6. 파일명

### 패키지 / 디렉토리

| 디렉토리 | 의미 |
|---|---|
| `packages/core/src/` | medium-agnostic (color, motion, system, font, helpers) |
| `packages/web/src/` | medium-specific = screen (shape, text, provider, components 전체) |
| `tokens/` | 시스템의 진실 (값 + 타입) |
| `styles/` | 빌드 타임 CSS 추출 진입점 (`theme.css.ts`) |
| `resolvers/` | 런타임 props → className |
| `provider/` | root 단위 결정 적용 |
| `internal/` | 패키지 내부 헬퍼 (외부 import 금지) — `recipes`, `joinClass`, `flex-maps` |
| `primitives/` | raw HTML을 렌더하는 유일한 layer |
| `atoms/` | 단일 인터랙션 / 표시 단위 (raw root 1 회 허용) |
| `molecules/` | Primitive + Atom 합성 |
| `components/` | Molecule + Atom 합성. 복잡한 상태 소유 |
| `templates/` | 레이아웃 전용 |

### 파일

| 파일 | 의미 |
|---|---|
| `tokens/palette.ts` | L0 — 8 색 union (type registry) |
| `tokens/accent-slots.ts` | L0 — slot OKLCH literal table (codegen-only) |
| `tokens/colors.ts` | barrel — colors-semantic, colors-accent re-export |
| `tokens/colors-semantic.ts` | L1a/L1b/L2b — Semantic, Interaction, Surface |
| `tokens/colors-accent.ts` | L2a/L3 — Accent slot, Variant profile, Status |
| `tokens/color-refs.ts` | `tokens.color.X.Y` 참조 객체 |
| `tokens/system.ts` | System tokens (disabledOpacity + borderFocus alias) |
| `tokens/fonts.ts` | Font (sans, mono) |
| `tokens/motions.ts` | Motion primitive + semantic |
| `tokens/helpers.ts` | walkValues, buildVarTree, pathToCssVar, pathToVarRef, kebab |
| `tokens/shapes-values.ts` | Shape VALUES (height, padding, ... + constants + atom + avatar + layout + width / height intent) |
| `tokens/text-values.ts` | Text VALUES (variant × 4 속성) + TEXT_TRANSFORM, TEXT_DEFAULT_FG |
| `tokens/tokens.ts` | 종합 tokens 객체 (web) |
| `tokens/index.ts` | 외부 노출 (타입 + 안전한 const + 헬퍼) |
| `styles/theme.css.ts` | vanilla-extract 빌드 진입점 (globals.css 추출) |
| `{layer}/{Component}.tsx` | React 컴포넌트 |
| `{layer}/{Component}.css.ts` | atom 정적 CSS (motion 인라인) |
| `resolvers/{name}.ts` | 순수 함수 (color, interaction in core, shape, text, width, height in web) |
| `provider/StudioUIProvider.tsx` | Provider |

`.css.ts` suffix는 vanilla-extract 컨벤션이다. TS가 input, CSS가 output 인 모듈이다.

---

## 7. 폴더 구조와 의미

```
packages/core/src/
├── tokens/         → 시스템의 진실 (값 + 타입). color · motion · system · font · helpers.
├── styles/         → 빌드 타임 CSS 추출 (core: color · interaction · body · reduced-motion).
└── resolvers/      → 런타임 props → className (color · interaction).

packages/web/src/
├── tokens/         → 시스템의 진실 (값 + 타입). shape · text · 종합 tokens 객체.
├── styles/         → 빌드 타임 CSS 추출 (web: shape · text · width / height intent).
├── resolvers/      → 런타임 props → className (shape · text · width · height).
├── provider/       → root 단위 결정 적용 (documentElement style side-effect).
├── internal/       → 패키지 내부 helpers (recipes · joinClass · flex-maps). 외부 import 금지.
├── primitives/     → raw HTML을 렌더하는 유일한 layer (6).
├── atoms/          → 단일 인터랙션 / 표시 단위 (18).
├── molecules/      → Primitive + Atom 합성 (5).
├── components/     → Molecule + Atom 합성, 복잡한 상태 소유 (3).
└── templates/      → 레이아웃 전용 (1).
```

이름이 폴더 안 컴포넌트의 책임 종류 를 직접 전달한다. primitives 안에 atom이 있을 수 없고, atoms 안에 raw HTML wrapper만 있을 수 없다.
