# 2026-05-16 — Tokens Architecture

`@studio-ui/core` 와 `@studio-ui/web` 두 패키지에 흩어진 *모든 토큰* 의 구조 · 동작 원리 · 사용 패턴을 한 자리에 정리한다. 이 보고서는 시스템을 처음 만나는 사람이 "토큰" 이라는 단어 하나로 압축된 *6 개 카테고리 · 8 개 emit pass · 2 개 walker helper* 의 그림을 따라갈 수 있게 만드는 것을 목표로 한다.

---

## 0. 한 장 요약

| 카테고리 | 패키지 | 정의 자리 | emit 자리 | 참조 자리 |
|---|---|---|---|---|
| **Color** | `core` | `tokens/colors-{semantic,accent}.ts` · `palette.ts` · `accent-slots.ts` | `core/styles/theme.css.ts` (Pass 1~6) | `tokens.color.X.Y` |
| **System** | `core` | `tokens/system.ts` | `core/styles/theme.css.ts` (Pass 1) | `tokens.color.system.X` |
| **Font** | `core` | `tokens/fonts.ts` | `core/styles/theme.css.ts` (Pass 1) | `tokens.font.X` |
| **Motion** | `core` | `tokens/motions.ts` | *(CSS var 없음 — `.css.ts` 직접 인라인)* | `tokens.motion.X.duration` |
| **Shape** | `web` | `tokens/shapes.ts` | `web/styles/theme.css.ts` (Pass 1~3) | `tokens.shapes.X.Y[.intent]` |
| **Text** | `web` | `tokens/text.ts` | `web/styles/theme.css.ts` (Pass 1·4) | `tokens.text.X.Y` |
| **Layout** | `web` | `tokens/layout.ts` | `web/styles/theme.css.ts` (Pass 1·5) | `tokens.layout.X.Y` |
| **Breakpoints** | `web` | `tokens/breakpoints.ts` | *(emit 안 함 — resolver 의 @media key)* | `BREAKPOINTS` · `ResponsiveValue<T>` |

핵심 아이디어:
1. **VALUES 파일** 은 *순수 TS object* — 부수효과 0.
2. 같은 VALUES 를 **두 자리** 가 walk 함 — `theme.css.ts` 는 CSS var emit, `tokens.ts` 는 `var(...)` reference tree 생성.
3. 둘이 같은 path 변환 규칙 (`pathToCssVar`) 을 쓰니까 *이름 동기화 부담 0*.
4. 컴포넌트는 raw `var(...)` 를 *절대 안 씀* — `tokens` 객체로만 접근 (절대 규칙 1).

---

## 1. 패키지 분담 — `core` vs `web`

```
@studio-ui/core         (medium-agnostic)
  tokens/
    palette.ts          ◀ OKLCH 시드 (격리 — 절대 규칙 5)
    accent-slots.ts     ◀ slot 별 OKLCH literal (격리)
    colors.ts           ◀ barrel
    colors-semantic.ts  ◀ Semantic · Interaction · Surface
    colors-accent.ts    ◀ Accent · Status · Variant profile
    system.ts           ◀ disabledOpacity · borderFocus alias
    fonts.ts            ◀ sans · mono
    motions.ts          ◀ duration · easing · role · loop
    color-refs.ts       ◀ colorTokens · fontTokensRef (var ref wrapper)
    helpers.ts          ◀ walkValues · buildVarTree · pathToCssVar
  styles/theme.css.ts   ◀ Color · System · Font CSS var emit

@studio-ui/web          (medium-specific = screen)
  tokens/
    shapes.ts           ◀ height·width·padding (intent) · gap·fontSize·dot (flat) · radius (비대칭) · shadow · constants · atom
    layout.ts           ◀ width/height intent · z · inset · chrome · section
    text.ts             ◀ variant (8 단) · weight 축 · tracking 축
    breakpoints.ts      ◀ mobile · tablet · desktop · ResponsiveValue<T>
    tokens.ts           ◀ 모든 var ref 를 하나의 `tokens` 객체로 합성
    index.ts            ◀ public type export
  styles/theme.css.ts   ◀ Shape · Text · Layout CSS emit + helper class emit
```

의존 방향: `web → core` 만. `web/tokens/tokens.ts` 는 `colorTokens · fontTokensRef · motionTokens · helpers` 를 core 에서 import 해 자기 shape/text/layout 트리와 합친다.

---

## 2. Walker 헬퍼 — 이중 emit 의 핵심 (`core/tokens/helpers.ts`)

세 줄짜리 헬퍼 셋이 시스템 전체의 *이름 동기화* 문제를 푼다.

```ts
// camelCase → kebab-case
kebab("borderFocus")               // "border-focus"

// path 배열 → CSS var 이름 (--studio-ui- 접두 자동)
pathToCssVar(["shape", "height", "md", "interaction"])
// "--studio-ui-shape-height-md-interaction"

// path 배열 → var() 참조 문자열
pathToVarRef(["semantic", "fg"])
// "var(--studio-ui-semantic-fg)"
```

그리고 두 walker:

```ts
// walkValues — VALUES 트리를 walk, 각 string leaf 에서 visit 호출
walkValues(SHAPE_HEIGHT, ["shape", "height"], (path, value) => {
  // path = ["shape", "height", "md", "interaction"]
  // value = "2rem"
});

// buildVarTree — VALUES 트리 그대로 모양 유지 + leaf 를 var() 문자열로 치환
buildVarTree({ md: { interaction: "2rem" } }, ["shape", "height"])
// { md: { interaction: "var(--studio-ui-shape-height-md-interaction)" } }
```

**같은 path 규칙을 두 자리가 공유하므로:**
- `theme.css.ts` 가 `walkValues` 로 emit 한 var 이름
- `tokens.ts` 가 `buildVarTree` 로 만든 var() ref

이 *반드시* 같은 변수를 가리킨다. 한 쪽 이름이 바뀌면 다른 쪽도 자동으로 바뀐다.

---

## 3. Color (core)

### 3.1 Palette 격리 (절대 규칙 5)

`tokens/palette.ts` 는 OKLCH 시드, `tokens/accent-slots.ts` 는 slot 별 literal OKLCH 곡선을 담는다. **이 두 파일의 *값* 은 codegen (theme.css.ts) 만 import 한다.** resolver · provider · 컴포넌트가 import 하면 빌드 fail. 격리 이유: cream/editorial 톤은 hand-tuned 곡선이라 generator 로 깎이면 brand 정체성이 빠진다.

```ts
// palette.ts — 8 색 OKLCH 시드
export const palette = {
  terracotta: { H: 30, C500: 0.165 },
  rust:       { H: 18, C500: 0.155 },
  mustard:    { H: 75, C500: 0.14 },
  sage:       { H: 130, C500: 0.11 },
  mauve:      { H: 340, C500: 0.115 },
  teal:       { H: 200, C500: 0.115 },
  sky:        { H: 235, C500: 0.08 },
  stone:      { H: 75, C500: 0.01 },
};

// accent-slots.ts — slot 100/200/400/500/600/700 의 [L, C] 곡선 (light)
// dark 는 light 의 ratio 로 derive (DARK_L · DARK_C_RATIO)
export const ACCENT_LIGHT_LC = {
  terracotta: [[0.95, 0.022], [0.9, 0.045], [0.72, 0.118], [0.56, 0.165], [0.46, 0.158], [0.36, 0.13]],
  ...
};
```

### 3.2 Semantic · Interaction · Surface

cream/editorial *literal tone*. palette 에서 derive 하지 않는다 (warm bg/fg 정체성 보존).

```ts
// colors-semantic.ts
semanticColorTokens.light = {
  bg: "#faf9f7",          // warm cream
  fg: "#1a1a1a",
  fgMuted: "#8a8580",
  fgDisabled: "#bfbab3",
  border: "#e5e1da",
  borderStrong: "#cfcabf",
};
semanticColorTokens.dark = {
  bg: "#1a1a1a",
  fg: "#ede8e0",          // warm cream (검정 아님)
  ...
};

// Interaction — warm-toned overlay alpha
interactionColorTokens.light = {
  overlayHover:    "rgba(40, 30, 20, 0.04)",
  overlayActive:   "rgba(40, 30, 20, 0.08)",
  overlaySelected: "rgba(40, 30, 20, 0.06)",
  overlayDim:      "rgba(40, 30, 20, 0.4)",
};

// Surface — 4 단 (canvas · subtle · elevated · overlay)
surfaceColorSlots.light = {
  canvas:   "#faf9f7",
  subtle:   "#f2efea",
  elevated: "#fdfcfa",
  overlay:  "rgba(40, 30, 20, 0.5)",
};
```

### 3.3 Accent · Status · Variant

```ts
// colors-accent.ts
AccentColors = PaletteColors | "primary";  // 9 색 (8 palette + primary alias)
AccentSlots  = "100" | "200" | "400" | "500" | "600" | "700";
ColorVariants = "solid" | "tonal" | "outline" | "ghost";
StatusTypes   = "default" | "error" | "warning" | "success" | "info";

// status → palette 매핑 (defaults — Provider 가 런타임 override 가능)
StatusColorMap = {
  error: "rust", warning: "mustard", success: "sage", info: "sky",
};
```

**Variant profile** — 각 variant 가 어떤 slot 을 bg/fg/border 로 쓰는지. `{color}` 자리는 codegen 이 실제 색 이름으로 치환.

```ts
accentColorProfile = {
  solid:   { bg: T("500"), bgHover: T("600"), bgActive: T("700"),
             fg: T("canvas"),       border: "transparent" },
  tonal:   { bg: T("100"), bgHover: T("200"), bgActive: T("200"),
             fg: T("700"),          border: T("200") },
  outline: { bg: "transparent", bgHover: T("100"), bgActive: T("100"),
             fg: T("600"),          border: T("400") },
  ghost:   { bg: "transparent", bgHover: T("100"), bgActive: T("100"),
             fg: T("600"),          border: "transparent" },
};
```

### 3.4 Color emit pass (core/styles/theme.css.ts)

```
Pass 1: semantic · interaction · system · font   :root + [data-theme=dark]
Pass 2: accent slot OKLCH literal + primary alias :root + [data-theme=dark]
Pass 3: surface                                   :root + [data-theme=dark]
Pass 4: status defaults (var alias chain)         :root only
Pass 5: accent · surface variant classes          .studio-ui-accent-{color}-{variant}
Pass 5b: status × variant classes                 .studio-ui-color-status-{status}-{variant}
Pass 6: status modifier (border/fg color)         .studio-ui-status-{status}
Pass 7: interaction (disabled · loading)          .studio-ui-interaction-{state}
Pass 8: body global (font · warm bg) + reduced-motion
```

Interactive 한 자리만 hover/active 가 발현된다 — `.studio-ui-is-interactive` 클래스가 *opt-in gate*. 이 클래스가 없으면 같은 variant 도 정적 chrome.

### 3.5 색 참조 트리 (`color-refs.ts`)

`colorTokens` 가 컴포넌트가 import 하는 *유일한 자리*:

```ts
tokens.color.semantic.fg              // "var(--studio-ui-semantic-fg)"
tokens.color.surface.canvas           // "var(--studio-ui-surface-canvas)"
tokens.color.interaction.overlayHover // "var(--studio-ui-interaction-overlay-hover)"
tokens.color.system.borderFocus       // "var(--studio-ui-system-border-focus)"
tokens.color.accent.terracotta.s500   // "var(--studio-ui-accent-terracotta-500)"
tokens.color.accent.primary.s500      // "var(--studio-ui-accent-primary-500)"  ◀ Provider 가 override
tokens.color.status.error.s400        // "var(--studio-ui-status-error-400)"
```

`s500` 접두 — TS object key 가 숫자-only (`["500"]`) 보다 identifier (`.s500`) 가 자연스러워서.

---

## 4. System (core)

```ts
// tokens/system.ts
systemColorTokens = {
  disabledOpacity: "0.5",
};
systemColorAliases = {
  borderFocus: ["accent", "primary", "500"],  // path 배열 → emit 시 target var 로 풀림
};
```

`borderFocus` 는 *alias* — `--studio-ui-system-border-focus: var(--studio-ui-accent-primary-500);` 으로 emit. status modifier 자리에서 *focus 색만* 같은 var 를 status 색으로 swap 하는 패턴 (Pass 6).

---

## 5. Font (core)

```ts
fontTokens = {
  sans: "'Pretendard Variable', Pretendard, -apple-system, ...",
  mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace",
};
```

`tokens.font.sans` · `tokens.font.mono` — 색과 별도 namespace (최상위).

---

## 6. Motion (core)

**다른 시스템과 달리 CSS var 로 emit 하지 않는다 — `.css.ts` 가 빌드 타임에 인라인.** 이유: motion 토큰은 *조합 단위* (duration + easing + offset/scale) 이고, transition · keyframe 의 syntactic 자리에서 단일 var 로 환원되지 않아 var 화 이득이 거의 없음 + 정적 인라인이 더 직관적.

```ts
// motions.ts
MotionDurations = "instant" | "fast" | "base" | "moderate" | "slow";
// instant 0ms · fast 80 · base 160 · moderate 240 · slow 360

MotionEasings = "standard" | "decelerate" | "accelerate";

MotionRoles = "hover" | "focus" | "press" | "state" | "enter" | "exit";

motionTokens.enter = {
  duration: motionDurationTokens.moderate,  // 240ms
  easing: motionEasingTokens.decelerate,
  offset: "0.5rem",                          // keyframe translateY 시작점
  scale: "0.98",                             // keyframe scale 시작점
};

// 별도 축 — 무한 반복 (spinner · skeleton pulse)
motionLoopDurationTokens = {
  spin: "900ms",
  pulse: "1400ms",
};
```

컴포넌트 사용:

```ts
// inside .css.ts
transition: `background-color ${tokens.motion.hover.duration} ${tokens.motion.hover.easing}`,
// → 빌드 타임에 "background-color 80ms cubic-bezier(0.4, 0, 0.2, 1)" 로 인라인
```

---

## 7. Shape (web) — `tokens/shapes.ts`

### 7.1 ratio bucket — ladder 곡선의 단일 출처

5 단 축은 *둘 중 하나* 의 곡선만 쓴다. ratio 는 intent 의 함수 (interaction→tight, layout→loose).

| bucket | rung 당 | xs→xl span | 멤버 |
|---|---|---|---|
| **loose** | ×1.5 | ×5 | height.layout · width.layout · padding.layout · gap |
| **tight** | ×1.12 | ×1.57 | height.interaction · padding.interaction · fontSize · dot |
| **standalone** | hand-set | — | shadow |

anchor (md) 는 컴포넌트 default 동결. layout-size 축 (height·width 의 layout) 은 default 가 없어 endpoint-driven.

### 7.2 Axis 구조

| axis | 형태 | bucket |
|---|---|---|
| **height** | `interaction`(chrome) · `layout`(container) | tight / loose |
| **width** | `layout` 만 (interaction width 자리 없음 — content-driven) | loose |
| **padding** | `interaction`(paddingX/Y) · `layout`(uniform) | tight / loose |
| **gap** | flat | loose |
| **fontSize** | flat (chrome text — text variant 와 직교) | tight |
| **dot** | flat (작은 시각 요소 — Icon·Dot·Spinner·ProgressRing·IconButton 공용) | tight |
| **radius** | 비대칭 — `interaction`(단일) · `layout`(3 단) | standalone |

**Address — intent split 은 `axis.size.intent`, flat 은 `axis.size`:**

```ts
tokens.shapes.height.md.interaction    // 32px (Button)
tokens.shapes.height.md.layout         // 144px (Card)
tokens.shapes.padding.lg.interaction   // 13px
tokens.shapes.width.md.layout          // 160px
tokens.shapes.gap.md                   // 16px
tokens.shapes.fontSize.md              // 13px (chrome text)
tokens.shapes.dot.md                   // 16px
tokens.shapes.radius.interaction       // 6px (단일)
tokens.shapes.radius.layout.md         // 14px
```

### 7.3 Ladder 절대값

```
                  xs    sm    md◀anchor  lg     xl     bucket
height.interaction  26   28    32        36     40     tight   (Button·Field·Avatar)
height.layout       64   96   144       216    320     loose   (Card·Modal — endpoint)
width.layout        72  108   160       240    360     loose   (column — endpoint)
padding.interaction 10   11    12        13     15     tight   (Button paddingX)
padding.layout       8   12    16        24     36     loose   (Card padding)
gap                  8   12    16        24     36     loose
fontSize            11   12    13        15     17     tight   (chrome text)
dot                 13   14    16        18     20     tight   (Icon·Dot·Spinner)
```

### 7.4 radius — 비대칭 split

size 비례가 *interaction 에선 안 보이고 layout 에선 보인다* → 비대칭.

```ts
SHAPE_RADIUS = {
  interaction: "0.375rem",                     // 6px 단일 — 모든 chrome
  layout: { sm: "0.625rem", md: "0.875rem", lg: "1.125rem" }, // 10/14/18
};
```

mixed tree — `walkValues`/`buildVarTree` 가 string leaf (`radius-interaction`) + nested (`radius-layout-{sm,md,lg}`) 자동 처리. Box `radius` prop = `radius.layout` (`RadiusLayoutSize` sm/md/lg). interactive 컴포넌트는 `tokens.shapes.radius.interaction` 직접.

### 7.5 Shadow (standalone 3 단)

```ts
SHADOW_VALUES = { sm: "0 2px 4px …0.06", md: "0 4px 8px …0.08", lg: "0 8px 16px …0.10" };
```

`<Box shadow="md">`. ratio 안 타는 자기 값 — standalone 유일 멤버.

### 7.6 Shape constants (전역 1D)

```ts
SHAPE_CONSTANTS = {
  borderWidth: "1px", focusRingWidth: "2px", focusRingOffset: "2px",
  iconStrokeWidth: "2px", pillRadius: "999px", overlayBlur: "2px",
};
```

### 7.7 Atom intrinsic (임시 자리)

5 단 ladder 안 맞는 atom 1D. 향후 흡수 시도 → 안 되면 atom 재디자인.
checkbox·radio·toggle{Width,Height,Thumb}·kbd{Height,PaddingX}·radioDot·progressBarHeight·badgePaddingX·spinnerBorderWidth.

### 7.8 Avatar · Dot — 자기 ladder 없음

standalone 자리 최소화 — 기존 축을 그대로 쓴다.

- **Avatar** → `height.interaction` (5 단, 26~40px). `size`=`ShapeSizes`, default md.
- **Dot** → `dot` axis (5 단, 13~20px). `size`=`ShapeSizes`, default md.

### 7.9 Override prop keys

```ts
ShapeOverrideKeys = "padding" | "paddingX" | "paddingY" | "radius" | "gap";
```

Box 5 종 prop. backing intent — padding→layout, paddingX/Y→interaction, radius→radius.layout, gap→gap. height·width·fontSize·dot·shadow 는 시스템 내부 (컴포넌트가 자기 size 로 결정).

---

## 8. Text (web) — `tokens/text.ts`

Text 는 3 축. `tokens.text.variant.{name}.{field}` · `tokens.text.weight.{name}` · `tokens.text.tracking.{name}`.

### 8.1 variant 축 — 8 단 컨텐츠 위계

`display · h1 · h2 · h3 · h4 · body · caption · overline`. `TEXT_VARIANT_BASE` 가 variant 별 `{size, weight, lineHeight, tracking}` 묶음 (mobile base). `TEXT_VARIANT_RESPONSIVE` 는 viewport override 가 필요한 variant 만 (body: tablet+ 13px) — CSS var 없이 theme.css.ts 가 variant class 안 `@media` 로 직접 emit.

```ts
TEXT_VARIANT_BASE.h1   = { size: "clamp(1.5rem, 3.5vw, 2rem)", weight: "700", lineHeight: "1.15", tracking: "-0.015em" };
TEXT_VARIANT_BASE.body = { size: "0.875rem", weight: "400", lineHeight: "1.5", tracking: "0" };  // 14px mobile
TEXT_VARIANT_RESPONSIVE.body = { tablet: { size: "0.8125rem" } };  // 13px tablet+
```

Heading (display~h4) 은 `clamp(min, vw, max)` — viewport 적응. Body/caption/overline 은 fixed.

### 8.2 weight 축 — fontWeight

`TEXT_WEIGHT = { normal:400, medium:500, semibold:600, bold:700 }`. variant 내장 weight 와 직교 — `Text` 의 `weight` prop 이 override. `tokens.text.weight.bold`. (이전 컴포넌트 hardcode 매핑 제거.)

### 8.3 tracking 축 — chrome 라벨 (직교)

`TEXT_TRACKING = { tight: 0.02em, wide: 0.06em }`. Badge·Kbd·Table header 의 letterSpacing. `tokens.text.tracking.tight`.

### 8.4 Heading 흡수 — `Text` 단일 컴포넌트

`<Heading>` 폐기. `<Text>` 가 8 variant 단일 어휘. 시각 위계 (`variant`) ⟂ 의미 태그 (`as` — span·p·label·div·h1~h6). `level` prop 폐기 — `as` 가 흡수.

### 8.5 부속

- `TEXT_DEFAULT_FG` — caption·overline 만 `fgMuted`. `.studio-ui-text-muted` 로 override.
- `TEXT_TRANSFORM` — overline 만 `uppercase`. var emit 안 함, class 에 직접.

---

## 9. Layout (web) — `tokens/layout.ts`

### 9.1 Layout 의 책임 — *배치 자리만*

```
포함: width/height intent (keyword) · position · inset · zIndex · selfAlign · scroll
      chrome (Sidebar/Modal 폭) · section (Marketing 호흡) · breakpoint
제외: width/height 의 *절대값 ladder* — shape (SHAPE_WIDTH · SHAPE_HEIGHT.X.layout) 책임.
```

이전에는 Layout 안에 width/height ladder 가 있었지만, *값 절대치* 는 shape system 의 자리라는 결정으로 옮김. Layout 은 *keyword 자리* 만 남음.

### 9.2 width/height intent (keyword)

```ts
LAYOUT_SIZE_INTENT_KEYS = ["full", "auto", "fit", "min", "max", "screen"];

LAYOUT_WIDTH_INTENTS = {
  full: "100%", auto: "auto", fit: "fit-content",
  min: "min-content", max: "max-content", screen: "100vw",
};
LAYOUT_HEIGHT_INTENTS = { ..., screen: "100vh" };  // screen 만 axis 별 다름
```

Box prop:

```ts
<Box width="full">     // intent keyword
<Box width="md">       // ladder — shape var 참조 (160px)
<Box width="0">        // flex item 안전망 (ellipsis 깨짐 방지)
```

타입 합집합: `LayoutWidth = LayoutSizeIntent | LayoutLadderSize | "0"`.

### 9.3 inset — Shape padding.layout 재사용

```ts
LAYOUT_INSET_VALUES = {
  "0": "0",
  xs: SHAPE_VALUES.padding.xs.layout,  // 8px
  sm: SHAPE_VALUES.padding.sm.layout,  // 12px
  md: SHAPE_VALUES.padding.md.layout,  // 16px
  lg: SHAPE_VALUES.padding.lg.layout,  // 24px
  xl: SHAPE_VALUES.padding.xl.layout,  // 36px
};
```

`<Box inset="md">` · `<Box insetTop="lg" insetLeft="0">`. *container 자리에 컨텐츠 띄움* → layout intent 가 자연 default.

### 9.4 zIndex tier (6 단)

```ts
LAYOUT_Z_TIERS = {
  base: "0", raised: "10", sticky: "20",
  overlay: "30", modal: "40", toast: "50",
};
```

literal number 노출 안 함 — *tier* 어휘만. 10 간격이라 같은 tier 안에서 ±1~2 미세조정 여지 (컴포넌트 내부 자리).

### 9.5 Chrome (컴포넌트 내부 전용)

```ts
LAYOUT_CHROME = {
  appShellHeaderHeight: "3.5rem",  // 56px
  sidebarWidth:         "15rem",   // 240px
  modalMaxWidth:        "37.5rem", // 600px
  docsContentMaxWidth:  "42rem",   // 672px (본문 1줄 ~70 자)
  sectionContainerMaxWidth: "72rem", // 1152px (Marketing Section)
  tooltipMaxWidth:      "20rem",   // 320px
};
```

Box prop 어휘로 *노출 안 됨* — "sidebar 와 modal 중 어느 게 큰가" 같은 카탈로그 의존 명명을 prop 에서 제거. AppShell · Sidebar · Modal 등이 자기 `.css.ts` 에서 직접 import.

### 9.6 Section (Marketing 호흡)

```ts
LAYOUT_SECTION = {
  padding: "6rem",  // 96px — section block padding
  gap:     "6rem",  // 96px — section 안 묶음 사이
};
```

Section template 만 직접 호출. 5 단 ladder 와 *직교* — "한 화면 한 호흡" 어휘.

---

## 10. Breakpoints (web) — `tokens/breakpoints.ts`

```ts
BREAKPOINTS = ["mobile", "tablet", "desktop"];

BREAKPOINT_MIN_WIDTH = {
  tablet:  "768px",   // iPad mini portrait
  desktop: "1280px",  // 일반 노트북
};
// mobile 은 base — min-width 없음.

BREAKPOINT_CLASS_PREFIX = {
  mobile: "",          // base 클래스 자체
  tablet: "tablet-",
  desktop: "desktop-",
};
```

### 10.1 `ResponsiveValue<T>`

```ts
type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

// 단일 — 모든 viewport
<Box width="lg" />

// 객체 — viewport 별 (cascading min-width)
<Box width={{ mobile: "full", desktop: "lg" }} />
```

Box-level layout prop 과 display-mode prop (Stack/Inline 의 align · Grid 의 columns) 모두 `ResponsiveValue<T>` 받음 — *viewport parity* 가 시스템 정체성.

### 10.2 resolver 내부 헬퍼

`isResponsiveObject` · `eachBreakpoint` 는 *resolver 내부 전용* — 외부 export 안 함 (오늘 정리). 가드는 `typeof === "object"` 로 단순하지만, `T` 가 항상 string union 또는 boolean 이라는 시스템 invariant 가 false positive 를 막아준다.

---

## 11. `tokens` 객체 — 종합 자리 (`web/tokens/tokens.ts`)

컴포넌트가 import 하는 *유일한 자리*:

```ts
import { tokens } from "@studio-ui/web";

tokens.color.semantic.fg              // var(--studio-ui-semantic-fg)
tokens.color.surface.canvas
tokens.color.accent.primary.s500
tokens.color.status.error.s400
tokens.color.system.borderFocus

tokens.font.sans
tokens.font.mono

tokens.motion.hover.duration          // "80ms" (literal — motion 만 예외)
tokens.motion.hover.easing
tokens.motion.loop.spin               // "900ms"

tokens.shapes.height.md.interaction   // var(--studio-ui-shape-height-md-interaction)
tokens.shapes.padding.md.layout
tokens.shapes.radius.interaction      // 단일
tokens.shapes.radius.layout.md
tokens.shapes.gap.md
tokens.shapes.fontSize.md
tokens.shapes.dot.md
tokens.shapes.shadow.md
tokens.shapes.constants.borderWidth
tokens.shapes.atom.toggleWidth

tokens.text.variant.body.size         // var(--studio-ui-text-variant-body-size)
tokens.text.weight.bold
tokens.text.tracking.tight

tokens.layout.widthIntent.full        // var(--studio-ui-layout-width-full)
tokens.layout.heightIntent.screen
tokens.layout.z.overlay
tokens.layout.chrome.sidebarWidth
tokens.layout.section.padding
```

---

## 12. CSS Emit 종합 (theme.css.ts 두 자리)

### 12.1 core/styles/theme.css.ts (Color · System · Font)

| Pass | 자리 | 선택자 |
|---|---|---|
| 1 | semantic · interaction · system · font | `:root` + `[data-theme=dark]` |
| 2 | accent slot OKLCH literal + primary alias | `:root` + `[data-theme=dark]` |
| 3 | surface | `:root` + `[data-theme=dark]` |
| 4 | status defaults (var alias chain) | `:root` only |
| 5 | accent · surface variant classes | `.studio-ui-accent-{color}-{variant}` |
| 5b | status × variant classes | `.studio-ui-color-status-{status}-{variant}` |
| 6 | status modifier (border/fg + focus outline var swap) | `.studio-ui-status-{status}` |
| 7 | interaction (disabled · loading) | `.studio-ui-interaction-{state}` |
| 8 | body global + reduced-motion | `html, body` · `*, *::before, *::after` |

### 12.2 web/styles/theme.css.ts (Shape · Text · Layout)

| Pass | 자리 |
|---|---|
| 1 | `:root` 모든 shape · text · layout var 일괄 emit (walker 자동) |
| 2 | Shape override classes — `.studio-ui-shape-{padding,padding-x,padding-y,radius,gap}-{size}` |
| 3 | Shadow classes — `.studio-ui-shape-shadow-{sm,md,lg}` |
| 4 | Text variant classes — `.studio-ui-text-{variant}` (default fg · transform 포함, body mobile@media) |
| 5 | Layout classes — width/height (intent + ladder · "0") · position · inset · zIndex · grow/shrink · selfAlign · clip · scroll · srOnly. 각 룰이 mobile/tablet/desktop 3 변이로 emit. |
| 6 | Flex display-mode (Stack · Inline 의 align/justify/wrap) — `.studio-ui-flex-{?bp-}{root}` |
| 7 | Grid display-mode (columns/rows/rowGap/columnGap) — cascading min-width var chain |

---

## 13. 사용 패턴 — *작동 원리* 한 화면

### 13.1 `<Box padding="md" radius="lg">`

1. resolver 가 `padding="md"` → `studio-ui-shape-padding-md` className 부착.
2. CSS Pass 2 의 `.studio-ui-shape-padding-md { padding: var(--studio-ui-shape-padding-md-layout); }` 적용.
3. `:root` 의 `--studio-ui-shape-padding-md-layout: 1rem` (Pass 1) 으로 해석 — 16px.
4. `radius="lg"` 도 같은 흐름 → `.studio-ui-shape-radius-lg { border-radius: var(--studio-ui-shape-radius-layout-lg) }` → 18px (Box 는 layout primitive — radius.layout backing).

### 13.2 `<Button color="primary" variant="solid">`

1. `.studio-ui-accent-primary-solid` className.
2. Color Pass 5 의 룰: `background-color: var(--studio-ui-accent-primary-500)`.
3. Provider 가 `documentElement.style.setProperty("--studio-ui-accent-primary-500", "var(--studio-ui-accent-sage-500)")` 같은 식으로 *런타임* override 하면 모든 primary 사용자가 sage 로 swap.

### 13.3 `<Box width={{ mobile: "full", desktop: "lg" }}>`

1. resolver 가 `studio-ui-layout-width-full` + `studio-ui-layout-desktop-width-lg` 두 className 부착.
2. Layout Pass 5 — `width-full` 은 `:root` `var(--studio-ui-layout-width-full)` → `100%` (base).
3. `desktop-width-lg` 는 `@media (min-width: 1280px)` 안에서 `var(--studio-ui-shape-width-lg-layout)` → 256px.
4. cascading min-width — desktop 진입 시 *덮어쓰기*.

### 13.4 motion 인라인 (예외)

```ts
// Button.css.ts
transition: `background-color ${tokens.motion.hover.duration} ${tokens.motion.hover.easing}`,
// 빌드 타임에 "background-color 80ms cubic-bezier(0.4, 0, 0.2, 1)" 로 인라인
```

motion 만 var() 안 거치고 .css.ts 가 literal 을 인라인 — 7 카테고리 중 *유일한 예외*.

---

## 14. 변경 시 따라야 할 동기화 규칙

- **VALUES 한 자리만 수정** — `theme.css.ts` 의 var 이름이나 `tokens.ts` 의 ref 트리는 손대지 않음. walker 가 자동 derive.
- **새 axis 추가 시** — `shapes.ts` 의 SHAPE_VALUES 에 axis 추가 + `tokens.ts` 의 `shapes:` 객체에 `buildVarTree(SHAPE_VALUES.{axis}, ["shape", "{axis}"])` 한 줄 추가 + `theme.css.ts` Pass 1 의 walker 루프에 axis 키 추가.
- **새 color slot 추가 시** — `colors-accent.ts` 의 `AccentSlots` + `accent-slots.ts` 의 곡선 + `color-refs.ts` 의 `ACCENT_SLOTS_REF` + theme.css.ts 의 `ACCENT_SLOTS` 모두 동기화 필요 (slot 은 walker 가 cover 못 함).
- **palette/accent-slots 값 import** — 절대 규칙 5. resolver/provider/컴포넌트 import 시 빌드 fail.
- **이론 동기화** — API · naming · 레이어 소유권이 바뀌면 같은 작업에서 `docs/theory.md` (+ 영향 받는 시스템 문서) 업데이트.

---

## 15. 미해결 자리

| 자리 | 상태 |
|---|---|
| `interaction` / `layout` intent naming | 작업용 가칭. theory.md 동기화와 함께 최종화. |
| atom intrinsic 흡수 (radioDot · toggleWidth · spinnerBorderWidth · badgePaddingX) | 점진 흡수 — § 7.7. |
| chrome text 묶음 확장 | 현재 fontSize 만. 향후 weight·lineHeight·tracking 까지 chrome text 묶음 후보. |
| 문서 구조 sync | theory.md · shape.md · spec.md · values.md · 본 report 전부 현재 구조 sync 완료. intent naming 확정 시 재동기화. |
| `tokens/breakpoints.ts` 의 `isResponsiveObject` 가드 | 현재 가드로 충분. 가드 좁히기는 외부 노출 유지 전제일 때만 의미 — 노출 빼서 정리됨. |
