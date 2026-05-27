# Studio UI — Code Truth (SSOT for docs rewrite, 2026-05-21)

This document is the authoritative reference for the Studio UI codebase, derived directly from the source on `main` at 2026-05-21. Every claim cites file:line. When this disagrees with `CLAUDE.md` or `docs/`, this document wins.

Repo root: `/Users/baeks/Projects/Main Projects/design-systems/studio-ui`. All paths below are relative to the repo root.

---

## Package layout & exports

### Folder tree (2 levels)

```
workspace/packages/core/src/
├── index.ts
├── resolvers/
│   ├── color.ts
│   ├── color.test.ts
│   ├── index.ts
│   ├── interaction.ts
│   └── interaction.test.ts
├── styles/
│   └── theme.css.ts
└── tokens/
    ├── accent-slots.ts
    ├── color-refs.ts
    ├── colors-accent.ts
    ├── colors-semantic.ts
    ├── colors.ts          (barrel re-export)
    ├── fonts.ts
    ├── helpers.ts
    ├── helpers.test.ts
    ├── index.ts
    ├── motions.ts
    ├── palette.ts
    └── system.ts

workspace/packages/web/src/
├── index.ts
├── contract.test.tsx
├── atoms/                 (30 *.tsx + index.ts + .css.ts pairs)
├── components/            (19 *.tsx + index.ts + .css.ts pairs, chartShared.tsx)
├── hooks/
│   └── useBreakpoint.ts
├── internal/
│   ├── chart.ts
│   ├── grapheme.ts
│   ├── joinClass.ts
│   ├── radioGroupContext.ts
│   ├── recipes.ts
│   └── useDialogA11y.ts
├── molecules/             (22 *.tsx + index.ts + .css.ts pairs)
├── primitives/
│   ├── Box.tsx
│   ├── Box.test.tsx
│   ├── Grid.tsx
│   ├── index.ts
│   ├── Inline.tsx
│   ├── Stack.tsx
│   ├── Text.css.ts
│   ├── Text.tsx
│   └── Texture.css.ts
├── provider/
│   ├── index.ts
│   ├── StudioUIProvider.tsx
│   └── ToastProvider.tsx
├── resolvers/
│   ├── flex.ts
│   ├── grid.ts
│   ├── index.ts
│   ├── layout.ts
│   ├── shape.ts
│   ├── text.ts
│   └── (matching *.test.ts files)
├── styles/
│   └── theme.css.ts
├── templates/
│   ├── AppFrame.tsx
│   ├── FocusFrame.tsx
│   ├── PageFrame.tsx
│   ├── Section.tsx
│   ├── frame.ts
│   └── index.ts
└── tokens/
    ├── breakpoints.ts
    ├── breakpoints.test.ts
    ├── index.ts
    ├── layout.ts
    ├── shapes.ts
    ├── text.ts
    └── tokens.ts
```

### `@studio-ui/core` exports (`workspace/packages/core/src/index.ts`)

Side effect: imports `./styles/theme.css` at module top so consumers transitively get the core CSS layer.

- **Resolvers** (`workspace/packages/core/src/index.ts:15-19`): `resolveColorClassnames`, `resolveInteractionClass`, `type InteractionState`.
- **Tokens barrel** (`workspace/packages/core/src/tokens/index.ts`) re-exported via `export * from "./tokens"`:
  - Palette: `PALETTE_COLORS`, types `PaletteColors`, `PaletteSeed`.
  - Color types/consts: `AccentColors`, `AccentSlots`, `ColorVariants`, `FontKeys`, `InteractionColors`, `SemanticColors`, `StatusTypes`, `SurfaceColors`, `SystemColorKeys`, `SystemColorAliasKeys`, `ACCENT_SLOTS`, `SURFACE_COLORS`, `StatusColorMap`, `isSurfaceColor`.
  - Motion: `MotionDurations`, `MotionEasings`, `MotionRoles`, `MotionToken`, `MotionLoopDurations`, `motionTokens`, `motionDurationTokens`, `motionEasingTokens`, `motionLoopDurationTokens`.
  - Color/font references: `colorTokens`, `fontTokensRef`, types `AccentColorKey`, `AccentSlotKey`, `StatusKey`.
  - Helpers: `walkValues`, `buildVarTree`, `pathToCssVar`, `pathToVarRef`, `kebab`.

Note: `palette.ts` (palette OKLCH seeds) and `accent-slots.ts` (per-slot L/C curves) are not exported through `index.ts`. They are codegen-only per "Absolute Rule 5". (`workspace/packages/core/src/tokens/palette.ts:1-3` and `workspace/packages/core/src/tokens/accent-slots.ts:1-5`)

### `@studio-ui/web` exports (`workspace/packages/web/src/index.ts`)

Side effect: imports `./styles/theme.css`.

- **Top-level value**: `tokens` (the aggregate object) (line 13).
- **Hooks**: `useBreakpoint`, `readBreakpoint` (line 16).
- **Web-only types** (lines 20-42): `ShapeSizes`, `ShapeIntent`, `RadiusLayoutSize`, `ShadowLevels`, `TextureTypes`, `ShapeOverrideKeys`, `TextVariants`, `TextWeight`, `TextTracking`, `LayoutLadderSize`, `LayoutSizeIntent`, `LayoutWidth`, `LayoutHeight`, `LayoutPosition`, `LayoutInsetSize`, `LayoutZIndex`, `LayoutTilt`, `LayoutSelfAlign`, `LayoutScrollAxis`, `Breakpoint`, `ResponsiveValue`.
- **Iteration arrays** (lines 45-62): `SHAPE_SIZES`, `RADIUS_LAYOUT_SIZES`, `SHADOW_LEVELS`, `TEXTURE_TYPES`, `SHAPE_OVERRIDE_KEYS`, `TEXT_VARIANTS`, `LAYOUT_LADDER_SIZES`, `LAYOUT_SIZE_INTENT_KEYS`, `LAYOUT_POSITION_KEYS`, `LAYOUT_INSET_KEYS`, `LAYOUT_Z_TIER_KEYS`, `LAYOUT_TILT_KEYS`, `LAYOUT_SELF_ALIGN_KEYS`, `LAYOUT_SCROLL_KEYS`, `BREAKPOINTS`, `BREAKPOINT_MIN_WIDTH`.
- **Provider** (lines 65-71): `StudioUIProvider`, `type StudioUIProviderProps`, `ToastProvider`, `useToast`, `type ToastInput`.
- **Resolvers** (lines 73-80): `resolveShapeClass`, `resolveTextClass`, `resolveLayoutClass`, `splitLayoutProps`, `type LayoutableProps`.
- **Primitives** (lines 83-94): `Box`, `Stack`, `Inline`, `Grid`, `Text` + prop types.
- **Atoms** (lines 97-164): 30 atoms — see Atoms section below.
- **Molecules** (lines 167-222): 22 molecules — see Molecules section.
- **Components** (lines 225-283): 19 components + extras (`HeaderNavBar`, `renderNavbarItems`) — see Components section.
- **Templates** (lines 286-302): `Section`, `AppFrame`, `PageFrame`, `FocusFrame` + nav types.

Discrepancy: CLAUDE.md says "5 / 30 / 22 / 19 / 4" — all match. `HeaderNavBar` and `renderNavbarItems` are also exported from `components/` (not in CLAUDE.md's narrative listing). These are companion exports of `Navbar.tsx`.

---

## Tokens (authoritative values)

All numerical/textual values below are quoted verbatim from source. Token references in code take the form `tokens.<group>.<axis>.<size>[.intent]` — that path corresponds to a CSS variable named `--studio-ui-<group>-<axis>-<size>[-intent]` (kebab applied per segment). Build pipeline: `workspace/packages/web/src/tokens/tokens.ts` builds the runtime reference tree via `buildVarTree`; `workspace/packages/core/src/styles/theme.css.ts` and `workspace/packages/web/src/styles/theme.css.ts` walk the same VALUES to emit CSS vars.

### Color — palette seeds (`workspace/packages/core/src/tokens/palette.ts:8-17`)

8 palette colors, each with `H` (OKLCH hue degrees) and `C500` (max chroma anchor):

| Color | H | C500 |
|---|---|---|
| terracotta | 30 | 0.165 |
| rust | 18 | 0.155 |
| mustard | 75 | 0.14 |
| sage | 130 | 0.11 |
| mauve | 340 | 0.115 |
| teal | 200 | 0.115 |
| sky | 235 | 0.08 |
| stone | 75 | 0.01 |

`PALETTE_COLORS` array order matches the table.

`AccentColors = PaletteColors | "primary"` (`workspace/packages/core/src/tokens/colors-accent.ts:7`) — `"primary"` is a runtime alias that the Provider remaps via inline CSS variables.

### Color — accent slot ladder (7 slots, hand-tuned OKLCH)

`AccentSlots = "100" | "200" | "300" | "400" | "500" | "600" | "700"` (`workspace/packages/core/src/tokens/colors-accent.ts:8-18`). Note: 7 slots, not 6.

Light-mode `[L, C]` curves per color, slot 100→700 (`workspace/packages/core/src/tokens/accent-slots.ts:25-98`):

| Color | 100 | 200 | 300 | 400 | 500 | 600 | 700 |
|---|---|---|---|---|---|---|---|
| terracotta | [0.95, 0.022] | [0.9, 0.045] | [0.81, 0.082] | [0.72, 0.118] | [0.56, 0.165] | [0.46, 0.158] | [0.36, 0.13] |
| rust | [0.95, 0.022] | [0.9, 0.045] | [0.8, 0.08] | [0.7, 0.115] | [0.54, 0.155] | [0.44, 0.15] | [0.34, 0.125] |
| mustard | [0.96, 0.024] | [0.92, 0.048] | [0.85, 0.079] | [0.78, 0.11] | [0.66, 0.14] | [0.54, 0.135] | [0.4, 0.115] |
| sage | [0.95, 0.02] | [0.91, 0.04] | [0.825, 0.063] | [0.74, 0.085] | [0.6, 0.11] | [0.48, 0.105] | [0.36, 0.085] |
| mauve | [0.95, 0.022] | [0.91, 0.045] | [0.825, 0.068] | [0.74, 0.09] | [0.62, 0.115] | [0.5, 0.11] | [0.38, 0.09] |
| teal | [0.95, 0.022] | [0.91, 0.045] | [0.815, 0.068] | [0.72, 0.09] | [0.56, 0.115] | [0.44, 0.11] | [0.32, 0.088] |
| sky | [0.95, 0.018] | [0.91, 0.035] | [0.825, 0.048] | [0.74, 0.06] | [0.6, 0.08] | [0.48, 0.078] | [0.36, 0.063] |
| stone | [0.94, 0.006] | [0.88, 0.008] | [0.79, 0.009] | [0.7, 0.01] | [0.55, 0.01] | [0.42, 0.01] | [0.28, 0.008] |

Dark-mode derivation (`workspace/packages/core/src/tokens/accent-slots.ts:107-116`):
- `DARK_L = [0.28, 0.38, 0.43, 0.48, 0.66, 0.78, 0.9]` — L is mode-wide (color-invariant) for slot N.
- `DARK_C_RATIO = [1.82, 1.51, 1.305, 1.1, 0.96, 0.79, 0.46]` — multiply light-mode C by ratio at slot N, rounded to 3 decimal places.

Slot 300 is described in source as "tonal.border 전용" — it sits between 200 and 400 and is used as the tonal variant's border slot. (`workspace/packages/core/src/tokens/accent-slots.ts:10`, also `colors-accent.ts:55-61` `tonal.border = T("300")`.)

OKLCH emit format (`workspace/packages/core/src/tokens/accent-slots.ts:139-150`): `oklch(${L} ${C} ${H})` per (color, mode, slot). CSS var name: `--studio-ui-accent-{color}-{slot}` (`theme.css.ts:91-101`). Each accent color also has a `canvas` slot which aliases `var(--studio-ui-semantic-bg)` (`theme.css.ts:100`).

### Color — variants & status

`ColorVariants = "solid" | "tonal" | "plain" | "outline" | "ghost"` (5 variants) (`workspace/packages/core/src/tokens/colors-accent.ts:25`).

`StatusTypes = "default" | "error" | "warning" | "success" | "info"` (`colors-accent.ts:26`).

`StatusColorMap` default mapping (`colors-accent.ts:28-33`): `error → rust`, `warning → mustard`, `success → sage`, `info → sky`.

Accent variant profile (`colors-accent.ts:47-83`) — `{color}` placeholder filled at emit time, slot N → `var(--studio-ui-accent-{color}-N)`:

| variant | bg | bgHover | bgActive | fg | border |
|---|---|---|---|---|---|
| solid | 500 | 600 | 700 | `accent-{color}-canvas` | transparent |
| tonal | 100 | 200 | 200 | 600 | 300 |
| plain | 100 | 200 | 200 | 600 | transparent |
| outline | transparent | 100 | 100 | 600 | 400 |
| ghost | transparent | 100 | 100 | 600 | transparent |

Surface variant profile (only `solid`, `outline`, `ghost`; tonal/plain inapplicable to surface) — (`workspace/packages/core/src/tokens/colors-semantic.ts:101-126`):

| variant | bg | bgHover | bgActive | fg | border |
|---|---|---|---|---|---|
| solid | `var(--studio-ui-surface-{level})` | `var(--studio-ui-interaction-overlay-hover)` | overlay-active | `var(--studio-ui-semantic-fg)` | `var(--studio-ui-semantic-border)` |
| outline | transparent | overlay-hover | overlay-active | semantic-fg | semantic-border |
| ghost | transparent | overlay-hover | overlay-active | semantic-fg | transparent |

### Color — semantic (literal warm-tone, `colors-semantic.ts:18-37`)

Light:
- `bg`: `#faf9f7`
- `fg`: `#1a1a1a`
- `fgMuted`: `#8a8580`
- `fgDisabled`: `#bfbab3`
- `border`: `#e5e1da`
- `borderStrong`: `#cfcabf`

Dark:
- `bg`: `#1a1a1a`
- `fg`: `#ede8e0`
- `fgMuted`: `#9b918a`
- `fgDisabled`: `#4a423c`
- `border`: `#2c2c2c`
- `borderStrong`: `#3a3a3a`

### Color — interaction overlay (`colors-semantic.ts:52-65`)

Light (warm coffee undertone, RGB 40,30,20):
- `overlayHover`: `rgba(40, 30, 20, 0.04)`
- `overlayActive`: `rgba(40, 30, 20, 0.08)`
- `overlaySelected`: `rgba(40, 30, 20, 0.06)`
- `overlayDim`: `rgba(40, 30, 20, 0.4)`

Dark (warm cream undertone, RGB 255,245,230):
- `overlayHover`: `rgba(255, 245, 230, 0.04)`
- `overlayActive`: `rgba(255, 245, 230, 0.08)`
- `overlaySelected`: `rgba(255, 245, 230, 0.06)`
- `overlayDim`: `rgba(255, 245, 230, 0.4)`

### Color — surface (`colors-semantic.ts:69-88`)

`SURFACE_COLORS = ["canvas", "subtle", "elevated", "overlay"]` (4 surfaces).

Light:
- `canvas`: `#faf9f7`
- `subtle`: `#f2efea`
- `elevated`: `#fdfcfa`
- `overlay`: `rgba(40, 30, 20, 0.5)`

Dark:
- `canvas`: `#1a1a1a`
- `subtle`: `#141414`
- `elevated`: `#242424`
- `overlay`: `rgba(0, 0, 0, 0.7)`

### Color — system (`workspace/packages/core/src/tokens/system.ts`)

- `systemColorTokens.disabledOpacity`: `"0.5"` (mode-invariant).
- `systemColorAliases.borderFocus`: aliases `["accent", "primary", "500"]` → `var(--studio-ui-accent-primary-500)`.

### Font (`workspace/packages/core/src/tokens/fonts.ts`)

`FontKeys = "sans" | "mono" | "display"`:
- `sans`: `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `mono`: `'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace`
- `display`: `'Bricolage Grotesque', 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### Motion (`workspace/packages/core/src/tokens/motions.ts`)

Motion tokens are inlined as CSS literals into `.css.ts` files at build time — they do **not** become CSS vars (intentional, see file header).

Durations (`motions.ts:8-14`): `MotionDurations`:
- `instant`: `0ms`
- `fast`: `80ms`
- `base`: `160ms`
- `moderate`: `240ms`
- `slow`: `360ms`

Easings (`motions.ts:16-20`): `MotionEasings`:
- `standard`: `cubic-bezier(0.4, 0, 0.2, 1)`
- `decelerate`: `cubic-bezier(0, 0, 0.2, 1)`
- `accelerate`: `cubic-bezier(0.4, 0, 1, 1)`

Loop durations (`motions.ts:25-29`): `MotionLoopDurations`:
- `spin`: `900ms` (Spinner)
- `pulse`: `1400ms` (Skeleton)

Roles (`motions.ts:31-55`): `MotionRoles = "hover" | "focus" | "press" | "state" | "enter" | "exit"`:

| role | duration | easing | offset | scale |
|---|---|---|---|---|
| hover | fast | standard | — | — |
| focus | fast | standard | — | — |
| press | instant | standard | `1px` | — |
| state | base | standard | — | — |
| enter | moderate | decelerate | `0.5rem` | `0.98` |
| exit | moderate | accelerate | — | — |

### Shapes (`workspace/packages/web/src/tokens/shapes.ts`)

`SHAPE_SIZES = ["xs", "sm", "md", "lg", "xl"]` (5-rung ladder).

`SHAPE_INTENTS = ["interaction", "layout"]` — some axes split by intent.

#### height (axis.size.intent — split, `shapes.ts:57-78`)

| size | interaction | layout |
|---|---|---|
| xs | `1.625rem` (26px) | `4rem` (64px) |
| sm | `1.75rem` (28px) | `6rem` (96px) |
| md | `2rem` (32px) | `9rem` (144px) |
| lg | `2.25rem` (36px) | `13.5rem` (216px) |
| xl | `2.5rem` (40px) | `20rem` (320px) |

Anchor: `height.md.interaction = 32px` (Button/Input/NavItem default, frozen).

#### width — layout only (`shapes.ts:86-92`)

| size | layout |
|---|---|
| xs | `4.5rem` (72px) |
| sm | `6.75rem` (108px) |
| md | `10rem` (160px) |
| lg | `15rem` (240px) |
| xl | `22.5rem` (360px) |

No `width.interaction` exists in the system.

#### padding (axis.size.intent — split, `shapes.ts:103-124`)

| size | interaction | layout |
|---|---|---|
| xs | `0.625rem` (10px) | `0.5rem` (8px) |
| sm | `0.6875rem` (11px) | `0.75rem` (12px) |
| md | `0.75rem` (12px, anchor) | `1rem` (16px, anchor) |
| lg | `0.8125rem` (13px) | `1.5rem` (24px) |
| xl | `0.9375rem` (15px) | `2.25rem` (36px) |

#### gap — flat (`shapes.ts:130-136`)

| size | gap |
|---|---|
| xs | `0.5rem` (8px) |
| sm | `0.75rem` (12px) |
| md | `1rem` (16px, default) |
| lg | `1.5rem` (24px) |
| xl | `2.25rem` (36px) |

#### radius — asymmetric (`shapes.ts:148-160`)

- `radius.interaction`: single `0.375rem` (6px) — single value, no size ladder.
- `radius.layout`: 3-rung ladder, type `RadiusLayoutSize = "sm" | "md" | "lg"`:
  - `sm`: `0.625rem` (10px)
  - `md`: `0.875rem` (14px, anchor — Card/Modal)
  - `lg`: `1.125rem` (18px)

#### fontSize — flat, chrome text axis (`shapes.ts:175-181`)

`tokens.shapes.fontSize.{size}` — used by Button/Field/Dropdown/SearchInput inner text. Orthogonal to `text.variant.*`.

| size | fontSize |
|---|---|
| xs | `0.6875rem` (11px) |
| sm | `0.75rem` (12px) |
| md | `0.8125rem` (13px, default) |
| lg | `0.9375rem` (15px) |
| xl | `1.0625rem` (17px) |

#### dot — flat, small visual elements (`shapes.ts:189-195`)

Used by Icon, Dot, Spinner, ProgressRing, IconButton.

| size | dot |
|---|---|
| xs | `0.8125rem` (13px) |
| sm | `0.875rem` (14px) |
| md | `1rem` (16px, anchor) |
| lg | `1.125rem` (18px) |
| xl | `1.25rem` (20px) |

Note: in `tokens` runtime object this becomes `tokens.shapes.dot.{size}` (no longer `icon`).

#### measure — prose width (`shapes.ts:203-209`)

| size | measure |
|---|---|
| xs | `28rem` |
| sm | `32rem` |
| md | `38rem` (anchor, ≈70ch) |
| lg | `42rem` |
| xl | `46rem` |

#### shadow — 3-step standalone (`shapes.ts:226-241`)

`SHADOW_LEVELS = ["sm", "md", "lg"]`. Type `ShadowLevels`.

- `sm`: `0 2px 4px rgba(0, 0, 0, 0.06)`
- `md`: `0 4px 8px rgba(0, 0, 0, 0.08)`
- `lg`: `0 8px 16px rgba(0, 0, 0, 0.10)`

#### texture — Shape facet (`shapes.ts:234-235`)

`TEXTURE_TYPES = ["dots", "grid", "lines"]`. Type `TextureTypes`. Applied via Box `texture` prop. Ink = `semantic.border`, period = `textureCell` constant.

#### Shape constants (`shapes.ts:245-256`)

- `borderWidth`: `1px`
- `focusRingWidth`: `2px`
- `focusRingOffset`: `2px`
- `iconStrokeWidth`: `2px`
- `pillRadius`: `999px`
- `overlayBlur`: `2px`
- `textureCell`: `14px`

#### Atom intrinsics (`shapes.ts:264-276`) — sizes that don't fit the ladders

- `checkbox`: `1rem` (16px)
- `radio`: `1rem` (16px)
- `toggleWidth`: `2rem` (32px)
- `toggleHeight`: `1.125rem` (18px)
- `toggleThumb`: `0.875rem` (14px)
- `kbdHeight`: `1.125rem` (18px)
- `kbdPaddingX`: `0.3125rem` (5px)
- `radioDot`: `0.5rem` (8px)
- `progressBarHeight`: `0.375rem` (6px)
- `badgePaddingX`: `0.5rem` (8px)
- `spinnerBorderWidth`: `0.125rem` (2px)

Accessed at runtime as `tokens.shapes.atom.{name}` (`tokens.ts:81`).

#### Box shape override prop keys (`shapes.ts:283-297`)

`ShapeOverrideKeys = "padding" | "paddingX" | "paddingY" | "radius" | "gap" | "measure"` (6 props).

### Layout (`workspace/packages/web/src/tokens/layout.ts`)

`LAYOUT_LADDER_SIZES = ["xs", "sm", "md", "lg", "xl"]` (same 5-rung vocabulary).

#### Width/Height intent keywords (`layout.ts:29-55`)

`LAYOUT_SIZE_INTENT_KEYS = ["full", "auto", "fit", "min", "max", "screen"]`.

Width intent CSS values:
- `full`: `100%` · `auto`: `auto` · `fit`: `fit-content` · `min`: `min-content` · `max`: `max-content` · `screen`: `100vw`

Height intent CSS values: same except `screen`: `100vh`.

`LayoutWidth = LayoutSizeIntent | LayoutLadderSize | "0"`. `LayoutHeight` same. The `"0"` is the flex-item min-width safety net.

#### Position (`layout.ts:65-71`)

`LAYOUT_POSITION_KEYS = ["relative", "absolute", "fixed", "sticky"]`.

#### Inset (`layout.ts:79-90`)

`LAYOUT_INSET_KEYS = ["0", "xs", "sm", "md", "lg", "xl"]`. Inset values map to `padding.layout` rems (or `"0"` for the zero rung).

#### Z-index tiers (`layout.ts:96-113`)

`LAYOUT_Z_TIER_KEYS = ["base", "raised", "sticky", "overlay", "modal", "toast"]`.

| tier | value |
|---|---|
| base | 0 |
| raised | 10 |
| sticky | 20 |
| overlay | 30 |
| modal | 40 |
| toast | 50 |

#### Tilt (rotation, `layout.ts:122-139`)

`LAYOUT_TILT_KEYS = ["xs", "sm", "md", "-xs", "-sm", "-md"]`. Values: `xs=1deg`, `sm=2deg`, `md=3deg` and negatives. Direct degree literals, no var indirection.

#### selfAlign (`layout.ts:145-152`)

`LAYOUT_SELF_ALIGN_KEYS = ["start", "center", "end", "stretch", "baseline"]`.

#### Scroll (`layout.ts:156-157`)

`LAYOUT_SCROLL_KEYS = ["none", "y", "x", "both"]`.

#### Layout chrome — component-internal only (`layout.ts:165-172`)

Not exposed as Box prop; consumed inside component .css.ts files.

| token | value |
|---|---|
| appShellHeaderHeight | `4rem` (64px) |
| sidebarWidth | `15rem` (240px) |
| modalMaxWidth | `37.5rem` (600px) |
| docsContentMaxWidth | `42rem` (672px) |
| sectionContainerMaxWidth | `72rem` (1152px) |
| tooltipMaxWidth | `20rem` (320px) |

#### Section (Marketing breath, `layout.ts:179-182`)

- `padding`: `6rem` (96px)
- `gap`: `6rem` (96px)

Used only by `Section` template; not exposed via Box.

### Text (`workspace/packages/web/src/tokens/text.ts`)

`TEXT_VARIANTS = ["display", "h1", "h2", "h3", "h4", "lead", "body", "caption", "overline"]` (9 variants, `text.ts:24-34`).

Per-variant base (`text.ts:45-121`):

| variant | size | weight | lineHeight | tracking |
|---|---|---|---|---|
| display | `clamp(3rem, 9vw, 7rem)` | 900 | 1.15 | -0.02em |
| h1 | `clamp(1.75rem, 4vw, 2.75rem)` | 700 | 1.14 | -0.015em |
| h2 | `clamp(1.25rem, 2.5vw, 1.5rem)` | 700 | 1.3 | -0.015em |
| h3 | `clamp(1.125rem, 2vw, 1.25rem)` | 700 | 1.3 | -0.015em |
| h4 | `clamp(1rem, 1.5vw, 1.125rem)` | 700 | 1.35 | -0.01em |
| lead | `1rem` (16px) | 400 | 1.6 | 0 |
| body | `0.875rem` (14px) | 500 | 1.5 | 0 |
| caption | `0.8125rem` (13px) | 500 | 1.5 | 0 |
| overline | `0.6875rem` (11px) | 600 | 1.5 | 0.08em |

`VARIANT_RESPONSIVE` (`text.ts:141-143`) is currently empty — no per-viewport variant overrides exist today.

`TEXT_WEIGHT` (`text.ts:151-156`):
- `normal`: 400 · `medium`: 500 · `semibold`: 600 · `bold`: 700

`TEXT_TRACKING` (`text.ts:165-168`) — chrome label letterSpacing (orthogonal to variant tracking):
- `tight`: `0.02em` · `wide`: `0.06em`

`TEXT_TRANSFORM` (`text.ts:174-176`): `overline` → `uppercase` only.

`TEXT_DEFAULT_FG` (`text.ts:182-192`): all variants are `fg` except `caption` and `overline`, which default to `fgMuted`.

`TEXT_DISPLAY_FONT_VARIANTS` (`text.ts:202`): `new Set(["display"])` — only `display` uses the editorial `font.display` family; everything else inherits `font.sans`. Note: source comment at `text.ts:48-49` claims `h1` also uses `font.display`, but `TEXT_DISPLAY_FONT_VARIANTS` only contains `display`. Treat the Set as source of truth.

### Breakpoints (`workspace/packages/web/src/tokens/breakpoints.ts`)

`BREAKPOINTS = ["mobile", "tablet", "desktop"]` (3 tiers).

- `BREAKPOINT_MIN_WIDTH.tablet`: `768px`
- `BREAKPOINT_MIN_WIDTH.desktop`: `1280px`
- Mobile is base (no min-width).

`BREAKPOINT_CLASS_PREFIX`: `mobile=""`, `tablet="tablet-"`, `desktop="desktop-"`.

`ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>` (`breakpoints.ts:37`).

`isResponsiveObject(value)`, `eachBreakpoint(value)` — normalize to `[bp, value]` pairs (`breakpoints.ts:41-59`).

### Aggregate `tokens` runtime object (`workspace/packages/web/src/tokens/tokens.ts:53-107`)

Structure (each leaf is a `var(--studio-ui-...)` string):

```
tokens.color      = colorTokens         (from core)
tokens.font       = fontTokensRef       (from core)
tokens.shapes.height.{size}.{intent}
tokens.shapes.width.{size}.{intent}     // intent only "layout" exists
tokens.shapes.padding.{size}.{intent}
tokens.shapes.gap.{size}
tokens.shapes.fontSize.{size}
tokens.shapes.radius.interaction        // single value
tokens.shapes.radius.layout.{sm|md|lg}
tokens.shapes.dot.{size}
tokens.shapes.measure.{size}
tokens.shapes.shadow.{sm|md|lg}
tokens.shapes.constants.{borderWidth|focusRingWidth|focusRingOffset|iconStrokeWidth|pillRadius|overlayBlur|textureCell}
tokens.shapes.atom.{checkbox|radio|...}
tokens.text.variant.{variant}.{size|weight|lineHeight|tracking}
tokens.text.weight.{normal|medium|semibold|bold}
tokens.text.tracking.{tight|wide}
tokens.layout.widthIntent.{full|auto|fit|min|max|screen}
tokens.layout.heightIntent.{full|auto|fit|min|max|screen}
tokens.layout.z.{base|raised|sticky|overlay|modal|toast}
tokens.layout.chrome.{appShellHeaderHeight|sidebarWidth|modalMaxWidth|docsContentMaxWidth|sectionContainerMaxWidth|tooltipMaxWidth}
tokens.layout.section.{padding|gap}
tokens.motion.{role}.{duration|easing|offset?|scale?}   // literal strings, not var()
tokens.motion.loop.{spin|pulse}
```

The color sub-tree exposes (from `color-refs.ts`):
- `tokens.color.semantic.{bg|fg|fgMuted|fgDisabled|border|borderStrong}`
- `tokens.color.surface.{canvas|subtle|elevated|overlay}`
- `tokens.color.interaction.{overlayHover|overlayActive|overlaySelected|overlayDim}`
- `tokens.color.system.{disabledOpacity|borderFocus}`
- `tokens.color.accent.{accentColor}.{s100|s200|s300|s400|s500|s600|s700|canvas}` — note the `s`-prefix (e.g. `s500`) because TS object keys read more naturally as identifiers. CSS var name still uses bare digit `500`.
- `tokens.color.status.{error|warning|success|info}.{s100..s700}` (no `canvas` slot on status)

---

## Primitives

5 primitives. Each renders raw HTML (only layer allowed to). All accept `LayoutableProps` via `Box`.

### `Box` (`workspace/packages/web/src/primitives/Box.tsx:65-163`)

Renders: configurable via polymorphic `as` (default `"div"`).

Own props (`Box.tsx:36-60`):
- **Color**: `color?: AccentColors | SurfaceColors`, `variant?: ColorVariants` (default `"solid"`), `status?: StatusTypes`.
- **Shape overrides**: `padding?: ShapeSizes`, `paddingX?: ShapeSizes`, `paddingY?: ShapeSizes`, `radius?: RadiusLayoutSize`, `gap?: ShapeSizes`, `measure?: ShapeSizes`, `shadow?: ShadowLevels`, `texture?: TextureTypes`.
- **Polymorphic**: `as?: As`, `ref?: Ref<ComponentRef<As>>`, `children?`, `className?`, `style?`.
- **Layout** (full `LayoutableProps`): see Resolvers section.

Box is the only place that calls `resolveColorClassnames`, `resolveShapeClass`, and `resolveLayoutClass`.

### `Stack` (`workspace/packages/web/src/primitives/Stack.tsx`)

Renders: `Box` (div by default).

Own (display-mode, not forwarded):
- `align?: ResponsiveValue<FlexAlignBase>` — `"start" | "center" | "end" | "stretch"`
- `justify?: ResponsiveValue<FlexJustify>` — `"start" | "center" | "end" | "between" | "around" | "evenly"`
- `wrap?: ResponsiveValue<boolean>`

Forwards all `BoxProps` except `wrap` and `children`. No default `align` (CSS default).

### `Inline` (`workspace/packages/web/src/primitives/Inline.tsx`)

Same shape as Stack but with one extra align value:
- `align?: ResponsiveValue<FlexAlignInline>` — adds `"baseline"` (default `align="center"`, `Inline.tsx:20`).

### `Grid` (`workspace/packages/web/src/primitives/Grid.tsx`)

Own:
- `columns?: ResponsiveValue<number | string>` — number becomes `repeat(N, minmax(0, 1fr))`; string passed through.
- `rows?: ResponsiveValue<number | string>` — same.
- `rowGap?: ResponsiveValue<ShapeSizes>`
- `columnGap?: ResponsiveValue<ShapeSizes>`

`columns`/`rows` use CSS custom property channel (inline style sets `--studio-ui-grid-template-{axis}-{bp}`), then a class reads them via media-query fallback chain. `rowGap`/`columnGap` are pure className. Forwards all `BoxProps`.

### `Text` (`workspace/packages/web/src/primitives/Text.tsx`)

Renders: variant-default semantic tag (table below), overridable via `as`.

Own props (`Text.tsx:38-54`):
- `variant?: TextVariants` (default `"body"`)
- `as?: TextTag` — `"span" | "p" | "label" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"`
- `weight?: TextWeight`
- `color?: AccentColors` (overrides muted)
- `muted?: boolean`
- All `LayoutableProps`

Default tags per variant (`Text.tsx:59-69`):
- `display→h2`, `h1→h1`, `h2→h2`, `h3→h3`, `h4→h4`, `lead→p`, `body→span`, `caption→span`, `overline→span`.

Note: `display` defaults to `<h2>` because page-level `h1` is reserved for semantic heading separate from the visual "display" treatment.

---

## Atoms

30 atoms (counts confirmed against directory). All quoted from `workspace/packages/web/src/atoms/<Name>.tsx`. Every atom forwards `LayoutableProps` (every atom file's prop type intersects `& LayoutableProps`).

Categories follow CLAUDE.md's grouping but verified against the source.

### Interactive

- **`Button`** — primary interactive button, renders `<button>`. Props: `color?: AccentColors | SurfaceColors` (default `"primary"`), `variant?: ColorVariants` (default `"solid"`), `status?`, `size?: ShapeSizes` (default `"md"`), `loading?`, `leftIcon?`, `rightIcon?`, `ref?`. Extends `ButtonHTMLAttributes`. (`Button.tsx:26-80`)
- **`IconButton`** — square icon-only button. `<button>` containing inline `<svg>`. Props: `color?` (default `"stone"`), `variant?` (default `"ghost"`), `status?`, `size?: ShapeSizes` (default `"md"`), `loading?`, `children: ReactNode` (SVG geometry). (`IconButton.tsx:25-85`)
- **`Field`** — single-line input atom. Renders `<input>`. Props: `color?: SurfaceColors` (default `"elevated"`), `variant?: Exclude<ColorVariants, "tonal" | "plain">` (default `"outline"`), `status?`, `size?: ShapeSizes` (default `"md"`). Extends `InputHTMLAttributes` minus `color`/`size`. (`Field.tsx:20-55`)
- **`Chip`** — toggleable pill `<button>`. Props: `active?: boolean` (default false), `color?` (default `"canvas"`), `variant?` (default `"outline"`). When `active`, internally swaps to `("primary", "plain")`. (`Chip.tsx:21-63`)
- **`NavItem`** — single nav row button. Props: `variant?: "sidebar" | "inline"` (default `"sidebar"`), `active?`, `icon?`, `trailing?`, `disabled?`. (`NavItem.tsx:24-96`)
- **`Link`** — `<a>`. Props: `color?: AccentColors` (default `"primary"`), `underline?: "hover" | "always"` (default `"hover"`). (`Link.tsx:16-54`)

### Form

- **`Checkbox`** — `<label>` wrapping `<input type="checkbox">` and visual box `<span>`. Props: `checked?`, `defaultChecked?`, `onChange?`, `disabled?`, `name?`, `value?`, ARIA props, `children?` (inline label). (`Checkbox.tsx:18-87`)
- **`Radio`** — `<label>` + `<input type="radio">`. Consumes `RadioGroupContext` when nested in `RadioGroup` (context overrides name/checked/onChange/disabled). Props: `value: string`, `checked?`, `defaultChecked?`, `onChange?`, `disabled?`, `name?`. (`Radio.tsx:22-94`)
- **`Switch`** — toggle, `<label>` + `<input type="checkbox" role="switch">` + track/thumb spans. (`Switch.tsx:18-76`)
- **`Slider`** — `<input type="range">`. Props: `color?: AccentColors` (default `"primary"`), `value?`, `defaultValue?`, `min?` (0), `max?` (100), `step?` (1). Uses inline CSS `backgroundSize` to position fill (only place an atom touches inline style — for native-range thumb correction, `Slider.tsx:830-844`). (`Slider.tsx:17-84`)
- **`Textarea`** — `<textarea>`. Props: `color?: SurfaceColors` (default `"elevated"`), `variant?: Exclude<ColorVariants, "tonal" | "plain">` (default `"outline"`), `status?`, `size?: ShapeSizes` (default `"md"`), `autoResize?: boolean` (auto-grow with content). (`Textarea.tsx:27-93`)
- **`Rating`** — star rating, `<div role="radiogroup">` containing N `<button role="radio">`. Props: `value?`, `defaultValue?` (0), `onValueChange?`, `max?` (5), `size?: ShapeSizes`, `readOnly?`, `disabled?`. (`Rating.tsx:23-110`)
- **`Label`** — `<label>` styled as `caption`. Props: `htmlFor?`, `required?` (adds `*`). (`Label.tsx:13-50`)
- **`HelperText`** — `<span>` styled as `caption`. Props: `status?`, `id?` (so `TextField` can wire `aria-describedby`). (`HelperText.tsx:15-48`)

### Marker

- **`Avatar`** — `<span>` rounded square with image fallback to initials. Sizes: `ShapeSizes` (default `"md"`) — uses `height.interaction` ladder. Props: `size?`, `src?`, `alt?`, `color?: AccentColors` (default `"primary"`), `children?`. (`Avatar.tsx:25-63`)
- **`IconBox`** — square icon container; the rectangular sibling of Avatar (same `height.interaction` ladder). Props: `color?` (default `"primary"`), `variant?` (default `"solid"`), `size?` (default `"md"`), `radius?: RadiusLayoutSize` (default `"md"`), `children?`. (`IconBox.tsx:22-60`)
- **`Badge`** — `<span>`. Props: `color?` (default `"stone"`), `variant?` (default `"plain"`), `status?`, `dot?: boolean`. (`Badge.tsx:20-49`)
- **`Tag`** — `<span>`. Props: `color?` (default `"stone"`), `variant?` (default `"plain"`), `status?`, `size?: ShapeSizes` (default `"sm"`). (`Tag.tsx:23-50`)
- **`Icon`** — `<svg viewBox="0 0 24 24">`. Props: `size?: IconSize = ShapeSizes` (default `"md"`), `children` (SVG geometry). (`Icon.tsx:16-47`)
- **`Spinner`** — `<div>` with CSS rotation. Props: `size?: SpinnerSize = ShapeSizes` (default `"md"`), `aria-label?`, `role?`. (`Spinner.tsx:17-45`)
- **`ProgressBar`** — `<div role="progressbar">` with track + fill. Props: `value: number`, `max?` (100), `color?: AccentColors` (default `"primary"`). Uses inline `style={{ width: pct% }}` for fill — the only sanctioned inline-style use (proportional value, not a token). (`ProgressBar.tsx:15-48`)
- **`ProgressRing`** — `<svg>` with two `<circle>` (track + progress). Props: `value: number`, `max?` (100), `size?: ShapeSizes` (default `"md"`), `color?: AccentColors` (default `"primary"`), `thickness?: number` (default 2). (`ProgressRing.tsx:25-88`)
- **`Dot`** — small filled circle `<span aria-hidden>`. Uses `dot` axis ladder. Props: `color?: AccentColors` (default `"primary"`), `size?: ShapeSizes` (default `"md"`). (`Dot.tsx:15-45`)
- **`DotButton`** — interactive sibling of Dot for color-swatch pickers. `<button>`. Props: `color?` (default `"primary"`), `selected?` (default false), `size?: ShapeSizes` (default `"md"`). (`DotButton.tsx:24-65`)
- **`Divider`** — `<div role="separator">`. Props: `orientation?: "horizontal" | "vertical"` (default horizontal). (`Divider.tsx:12-33`)
- **`Kbd`** — `<kbd>`. (`Kbd.tsx:12-25`)
- **`Code`** — inline `<code>`. (`Code.tsx:13-28`)
- **`StatusIcon`** — convenience wrapper: renders `<Icon>` with status-specific geometry from `STATUS_ICON_GEOMETRY`. Props: `status: Exclude<StatusTypes, "default">`, `size?: IconSize` (default `"md"`). (`StatusIcon.tsx:36-46`)
- **`Skeleton`** — `<Box>` with pulse animation + surface.subtle bg. Props: all `BoxProps` minus color/variant/status/children, `radius` defaults `"md"`. (`Skeleton.tsx:10-19`)

### Utility

- **`Spacer`** — empty `Box` with `grow=true`. Sole purpose: act as flex margin substitute. Accepts all `BoxProps` minus color/variant/status/children. (`Spacer.tsx:8-12`)

---

## Molecules

22 molecules. None render raw HTML (verified — all use `Box`/`Stack`/`Inline`/`Text` + atoms).

### Container · stats

- **`Card`** — Box with default padding=`md`, radius=`md`, elevation. Props: extends `BoxProps` (minus children/padding/shadow) + `padding?: ShapeSizes | "none"` (default `"md"`), `elevation?: ShadowLevels | "none"` (default `"sm"`). (`Card.tsx`)
- **`StatCard`** — Card wrapper presenting metric (`label`, `value`, `delta`, `trend`, `subtext`). Props: `label`, `value`, `delta?`, `trend?: "up" | "down" | "flat"` (default `"flat"`), `subtext?`, `elevation?`, `padding?` (both from CardProps). Trend maps: up→sage, down→rust, flat→stone. (`StatCard.tsx`)
- **`AlertBanner`** — banner row with StatusIcon + text + action. Props: `status?: Exclude<StatusTypes, "default">` (default `"info"`), `title?`, `children?`, `action?`. (`AlertBanner.tsx`)
- **`EmptyState`** — centered Stack with icon/title/description/action. Props: `icon?`, `title?`, `description?`, `action?`. (`EmptyState.tsx`)
- **`Toast`** — toast message + portal Region. Props: `open: boolean`, `onClose: () => void`, `status?: Exclude<StatusTypes, "default">`, `title?`, `description?`, `duration?: number` (default 5000ms, 0 = no auto), `closable?`, `closeLabel?`. Sub-component: `Toast.Region` (portal at z-tier toast). (`Toast.tsx`)

### Form

- **`TextField`** — Stack(Label · Field-or-Textarea · HelperText). Props: `label?`, `helper?`, `required?`, `multiline?` (default false → Textarea), `rows?`, `autoResize?` + all `FieldProps`. Wires `aria-invalid` when `status === "error"`. (`TextField.tsx`)
- **`RadioGroup`** — provides `RadioGroupContext`. Props: `name?`, `value?`, `defaultValue?`, `onValueChange?: (string) => void`, `orientation?: "horizontal" | "vertical"` (default `"vertical"`), `disabled?`, `required?`, `label?`, `id?`, `children`. (`RadioGroup.tsx`)
- **`CheckboxGroup`** — Stack/Inline of Checkbox driven by `options`. Props: `options: ReadonlyArray<CheckboxGroupOption>`, `value?: string[]`, `defaultValue?: string[]`, `onValueChange?: (string[]) => void`, `name?`, `orientation?`, `disabled?`, `required?`, `label?`, `id?`. (`CheckboxGroup.tsx`)
- **`SearchInput`** — Inline(Icon + input + clear IconButton). Props: `value?`, `onValueChange?`, `size?: ShapeSizes`, `clearable?` (default true), `ref?`, etc. (`SearchInput.tsx`)
- **`FileUpload`** — controlled dropzone (consumer owns `files` state). Props: `files: ReadonlyArray<File>`, `onFilesChange: (File[]) => void`, `accept?`, `multiple?`, `disabled?`, `label?`, `helper?`, `status?`, `title?`, `hint?`, `renderTrailing?: (file, index) => ReactNode`. (`FileUpload.tsx`)

### Navigation

- **`Tabs`** — context-based composite. Compound: `Tabs.List`, `Tabs.Trigger`, `Tabs.Panel`. Root props: `value: string`, `onValueChange: (string) => void`. (`Tabs.tsx`)
- **`Breadcrumb`** — `<nav>` with crumbs + separator. Props: `items: ReadonlyArray<BreadcrumbItem>` where `BreadcrumbItem = { label, href?, current? }`, `separator?: ReactNode` (default `"/"`). (`Breadcrumb.tsx`)
- **`Pagination`** — page numbers with ellipsis. Props: `page: number`, `pageCount: number`, `onPageChange: (page) => void`, `siblings?: number` (default 1), `disabled?`. (`Pagination.tsx`)
- **`Accordion`** — collapsible sections via context. Props: `value?: string[]` (controlled), `onValueChange?`, `defaultValue?`, `multiple?: boolean` (default false). `Accordion.Item` props: `{ id, title, children }`. (`Accordion.tsx`)

### Overlay

- **`Popover`** — compound `Popover.Root`, `Popover.Trigger`, `Popover.Content`. `PopoverRootProps`: `open`, `onOpenChange`, `side?: PopoverSide` (`"top"|"right"|"bottom"|"left"`), `align?: PopoverAlign` (`"start"|"center"|"end"`), `dismissOnOutside?` (default true). `PopoverContentProps`: `role?: AriaRole` (default `"dialog"`), `id?`. (`Popover.tsx`)
- **`Tooltip`** — hover-driven popover. Props: `content: ReactNode`, `side?`, `align?`, `delay?: number` (default 0), `children`. (`Tooltip.tsx`)
- **`Menu`** — compound `Menu.Root` + `Menu.Item`. ARIA: `role="menu"`, `role="menuitem"`. Implements roving tabindex + ↑/↓/Home/End. (`Menu.tsx`)
- **`Dropdown`** — Popover-wrapped trigger + content. Props: `trigger: ReactNode`, `placeholder?: boolean`, `size?: ShapeSizes` (default `"md"`), `disabled?`, `side?` (default `"bottom"`), `align?` (default `"start"`), `open?` + `onOpenChange?` (controlled). (`Dropdown.tsx`)
- **`Select`** — single-select combobox. Generic over `T extends string`. Props: `value?`, `onValueChange?: (T) => void`, `options: ReadonlyArray<SelectOption<T>>` where `SelectOption = { value, label, icon?, disabled? }`, `placeholder?`, `size?`, `disabled?`, `aria-label?`, `aria-labelledby?`. (`Select.tsx`)
- **`MultiSelect`** — multi version. Props: `value?: ReadonlyArray<T>`, `onValueChange?: (T[]) => void`, `options`, `placeholder?` (default `"Select…"`), `maxTagsBeforeCount?: number` (default 3). (`MultiSelect.tsx`)

### Date

- **`Calendar`** — month grid `<Box>`. Props: `value?: Date | null`, `onValueChange?: (Date) => void`, `month?: Date` (controlled), `onMonthChange?`, `weekStartsOn?: 0 | 1` (default 0). Internally uses `Box as="button"` for day cells. (`Calendar.tsx`)
- **`DatePicker`** — Dropdown over Calendar. Props: `value?`, `onValueChange?`, `placeholder?`, `size?: ShapeSizes`, `disabled?`, `weekStartsOn?`, `formatDate?: (Date) => string` (default ISO yyyy-mm-dd). (`DatePicker.tsx`)

---

## Components

19 components.

### Overlay

- **`Modal`** — portal-rendered dialog. Compound: `Modal` root, `Modal.Body`, `Modal.Footer`. Props (root): `open: boolean`, `onClose?`, `title?`, `closable?`, `closeLabel?`, `maxWidth?: number | string`. (`Modal.tsx`)
- **`Drawer`** — slide-in side panel. Compound: `Drawer`, `Drawer.Body`, `Drawer.Footer`. Props: `open`, `onClose?`, `side?: DrawerSide` (`"right"|"left"|"top"|"bottom"`), `title?`, `closable?`, `closeLabel?`. (`Drawer.tsx`)
- **`CommandPalette`** — keyboard command launcher (⌘K UX). Props: `open`, `onClose`, `commands: ReadonlyArray<CommandItem>`, `placeholder?`, `emptyMessage?`, `label?` (aria-label, since no visible title). `CommandItem = { id, label, search?, icon?, shortcut?, onSelect, group? }`. (`CommandPalette.tsx`)
- **`NotificationCenter`** — drawer-style notification list. Props: `open`, `onClose`, `notifications: ReadonlyArray<NotificationItem>`, `onItemClick?`, `title?`, `side?: DrawerSide`, `emptyMessage?`. `NotificationItem = { id, title, description?, time?, avatar?, unread? }`. (`NotificationCenter.tsx`)

### Layout chrome

- **`Sidebar`** — compound `Sidebar`, `Sidebar.Section`, `Sidebar.Bottom`. Renders `<aside>` via Box. `Sidebar.Section` accepts `title?` (rendered as `Text variant="overline"`). (`Sidebar.tsx`)
- **`Navbar`** — versatile horizontal bar. Props: `brand?`, `nav?: ReactNode` (slot mode), `items?: ReadonlyArray<NavbarItem>` (data mode), `active?`, `onActiveChange?`, `actions?`. `NavbarItem = { id, label, icon?, disabled? }`. `nav` (slot) wins when both given. Also exports `HeaderNavBar` (companion: `leading?`, `brand?`, `items?`, `active?`, `onActiveChange?`, `trailing?`) and `renderNavbarItems` helper. (`Navbar.tsx`)
- **`Dock`** — bottom mobile tabbar. Props: `items: ReadonlyArray<DockItem>`, `active?`, `onActiveChange?`, `floating?: DockFloating` (`"fixed"|"absolute"|"none"`), `showLabels?: DockShowLabels` (`"active"|"all"|"none"`). `DockItem = { id, icon, label }`. (`Dock.tsx`)
- **`TableOfContents`** — sticky TOC with scroll spy. Props: `items: ReadonlyArray<TableOfContentsItem>`, `title?` (default `"On this page"`), `spy?: boolean` (default true). `TableOfContentsItem = { id, label, level?: 2 | 3 | 4 }`. (`TableOfContents.tsx`)

### Data

- **`Table`** — compound HTML-table primitive: `Table`, `Table.Head`, `Table.Body`, `Table.Row`, `Table.HeaderCell`, `Table.Cell`, `Table.ColGroup`, `Table.Col`. All rendered via `Box as="table|thead|tbody|tr|th|td|colgroup|col"`. Root accepts `LayoutableProps`. (`Table.tsx`)
- **`DataTable`** — generic-typed full data grid. Props: `columns: ReadonlyArray<DataTableColumn<T>>`, `data`, `rowKey: (row: T) => string`, `toolbar?`, `toolbarEnd?`, `sortBy?`, `sortDir?: "asc" | "desc"`, `onSortChange?`, `page?`, `pageCount?`, `onPageChange?`, `selectable?`, `selectedKeys?`, `onSelectionChange?`, `emptyMessage?`, `density?: "comfortable" | "compact"`. `DataTableColumn<T> = { key, header, render?, sortable?, align?: "left"|"right"|"center", width?: DataTableColumnWidth }`. `DataTableColumnWidth = LayoutLadderSize | "fill"`. (`DataTable.tsx`)
- **`FilterPanel`** — filter container with apply/reset buttons. Props: `title?` (default `"Filters"`), `onApply?`, `onReset?`, `applyLabel?` (default `"Apply"`), `resetLabel?`, `headerEnd?`, `children`. (`FilterPanel.tsx`)

### Form / code

- **`Form`** — wraps native `<form>` (via `Box as="form"`) and adds `Form.Field` compound. Props: `onSubmit?: (values: FormValues, e) => void`, `children`. `FormValues = Record<string, string | string[]>`. `Form.Field`: `{ label?, helper?, status?, required?, htmlFor?, children }`. (`Form.tsx`)
- **`CodeBlock`** — code with optional header/copy/line-numbers. Props: `code: string`, `language?`, `showHeader?` (default true), `showLineNumbers?`, `showCopy?`, `filename?`. (`CodeBlock.tsx`)
- **`LoadingOverlay`** — full-page or container overlay. Props: `open`, `scope?: "page" | "parent"`, `message?`. (`LoadingOverlay.tsx`)

### Charts (zero-dep SVG, accent-color-driven)

- **`LineChart`** — categorical multi-series line. Props: `series`, `categories`, `size?: "xs"|"sm"|"md"|"lg"|"xl"` (default `"lg"`), `showGrid?`, `showAxis?`, `showLegend?`, `showDots?`, `yTicks?` (default 4), `formatY?`. Plus `LayoutableProps`. (`LineChart.tsx`)
- **`AreaChart`** — line with filled area. Same prop set minus `showDots`. (`AreaChart.tsx`)
- **`BarChart`** — categorical bars (grouped). Same base. (`BarChart.tsx`)
- **`DonutChart`** — donut. Props: `segments: ReadonlyArray<DonutSegment>` (`{ label, value, color? }`), `size?` (default `"lg"`), `showLegend?`, `thickness?: number` (0..1, default 0.38), `center?: ReactNode`. (`DonutChart.tsx`)
- **`Plot`** — Cartesian function/series/point plotter. Props: `xDomain: [number, number]`, `yDomain?`, `functions?: ReadonlyArray<PlotFunction>`, `series?: ReadonlyArray<PlotSeries>`, `points?: ReadonlyArray<PlotPoint>`, `size?`, `showGrid?`, `showAxis?`, `xTicks?` (default 6), `yTicks?` (default 5), `showLegend?`. `PlotFunction = { fn, color?, label?, samples? }`. `PlotPoint = { x, y, color?, label? }`. `PlotSeries = { data: { x, y }[], color?, label? }`. (`Plot.tsx`)

`ChartSeries` is re-exported from `chartShared.tsx`.

---

## Templates

4 templates. Templates are the only layer that does **not** forward `LayoutableProps` — they own the page chrome.

### `Section` (`workspace/packages/web/src/templates/Section.tsx`)

PageFrame's content unit (Marketing breath).

Props (`Section.tsx:25-34`):
- `color?: "canvas" | "subtle" | "elevated"` (default `"canvas"`)
- `tall?: boolean` — default false. true → `minHeight: 100vh`, vertical-center, padding/gap from `tokens.layout.section` (96px).
- `paddingY?: "xl" | "section"` — overrides; default `tall ? "section" : "xl"`.

### `AppFrame` (`workspace/packages/web/src/templates/AppFrame.tsx`)

App archetype with persistent nav chrome.

**Three nav categories** (data, `AppFrame.tsx:107-110`):
- `local?: FrameNavGroup` — in-app IA.
- `global?: FrameNavGroup` — cross-app IA.
- `account?: AppFrameAccount` — user account zone (fixed, top-right).

`FrameNavGroup = { items: ReadonlyArray<AppFrameNavItem>; active?: string; onChange?: (id: string) => void }`.

`AppFrameNavItem = FrameNavItem = { id: string; label: string; icon?: ReactNode; group?: string; disabled?: boolean; trailing?: string }` (`workspace/packages/web/src/templates/frame.ts:18-25`).

`AppFrameAccount = { trigger: ReactNode; menu?: ReactNode }` (`AppFrame.tsx:92-97`).

**Five chrome axes** (toggle which category renders where, `AppFrame.tsx:113-117`). Type: `ChromeFlag = boolean | NavKind`, `NavKind = "local" | "global"`:

| chrome axis | default | recommended kind | viewport |
|---|---|---|---|
| `desktopSidebar` | `true` | local | desktop |
| `desktopHeaderNav` | `false` | global | desktop |
| `brandNav` | `false` | global | all sizes |
| `mobileDrawer` | `true` | local | mobile |
| `mobileDock` | `false` | local | mobile |

`true` → enabled with recommended kind; `"local"` / `"global"` → enabled with explicit kind; `false` → off.

Other props (`AppFrame.tsx:99-132`):
- `brand?: ReactNode`, `brandMenu?: ReactNode`, `header?: ReactNode`
- `sidebarFoldable?: boolean` (default true) — desktop sidebar collapsible to icon-only rail.
- `navBottom?: ReactNode` — sidebar/drawer bottom slot (promo/Pro card).
- `navBottomRail?: ReactNode` — collapsed-rail bottom slot.
- `aside?: ReactNode` — secondary panel.
- `children: ReactNode`, `className?`, `style?`.

### `PageFrame` (`workspace/packages/web/src/templates/PageFrame.tsx`)

Page archetype: marketing topbar over document-scroll body. Hosts `Section` sequences.

Props (`PageFrame.tsx:42-61`):
- `brand?: ReactNode`
- `nav?: ReadonlyArray<FrameNavItem>` — single optional 1st-tier IA, automatic mobile→drawer/desktop→topbar transition (no toggle, by design).
- `activeNav?: string`
- `onNavChange?: (id: string) => void`
- `header?: ReactNode` — right-side actions/CTA
- `sticky?: boolean` (default true)
- `footer?: ReactNode`
- `children: ReactNode`

Both `AppFrame` and `PageFrame` share the `HeaderNavBar` component for the desktop header nav row.

### `FocusFrame` (`workspace/packages/web/src/templates/FocusFrame.tsx`)

Focus archetype: no nav, single column for one task (auth, 404, paywall, onboarding).

Props (`FocusFrame.tsx:23-35`):
- `header?: ReactNode` — top, centered.
- `footer?: ReactNode` — bottom, centered.
- `width?: FocusFrameWidth = "sm" | "md" | "lg" | "xl"` (default `"xl"`)
- `children: ReactNode`

Children are **not** wrapped in `Card` — caller decides.

---

## Provider surface

### `StudioUIProvider` (`workspace/packages/web/src/provider/StudioUIProvider.tsx`)

App-level provider. **Does not render a DOM wrapper** — uses `document.documentElement.style.setProperty` for side effects, so the App root layout is untouched.

Props (`StudioUIProvider.tsx:23-30`):
- `isDark?: boolean` (default false)
- `primaryColor?: PaletteColors` (default `"terracotta"`)
- `statusColors?: Partial<Record<Exclude<StatusTypes, "default">, AccentColors>>` (default: error→rust, warning→mustard, success→sage, info→sky — set in `theme.css.ts`, overridable here)

Side effects:
1. `isDark` → sets `document.documentElement.dataset.theme = "dark" | "light"` (`StudioUIProvider.tsx:71-73`).
2. `primaryColor` → sets 7 CSS vars `--studio-ui-accent-primary-{100..700}` to alias `--studio-ui-accent-{chosenColor}-{slot}`, plus `--studio-ui-system-border-focus = var(--studio-ui-accent-primary-500)` (`StudioUIProvider.tsx:37-48`).
3. `statusColors` → for each given status, override all 7 `--studio-ui-status-{status}-{slot}` vars to the chosen accent color's slot (`StudioUIProvider.tsx:49-61`).

Cleanup removes the properties on unmount (`StudioUIProvider.tsx:83-87`).

### `ToastProvider` (`workspace/packages/web/src/provider/ToastProvider.tsx`)

Independent provider. Owns toast queue + portal region. Required only if `useToast()` is used.

Context API (`ToastProvider.tsx:34-38`):
- `show(input: ToastInput): string` — returns generated id.
- `dismiss(id: string): void`
- `dismissAll(): void`

`useToast()` hook throws if used outside `<ToastProvider>` (`ToastProvider.tsx:88-94`).

`ToastInput` (`ToastProvider.tsx:24-30`):
- `title?: ReactNode`
- `description?: ReactNode`
- `status?: Exclude<StatusTypes, "default">`
- `duration?: number` — 0 = no auto-dismiss; default = Toast molecule default (5000ms).

Provider mounts a `<Toast.Region>` portal (z-tier `toast`) when items exist, each item as `<Toast open ... />`.

### `useBreakpoint` / `readBreakpoint` (`workspace/packages/web/src/hooks/useBreakpoint.ts`)

Exposes the current `Breakpoint` for render-time branching (not CSS — CSS uses Box-level `ResponsiveValue` directly).

- `readBreakpoint()`: returns `"mobile" | "tablet" | "desktop"` from `window.innerWidth`. SSR-safe: returns `"desktop"` when `window` is undefined.
- `useBreakpoint()`: live-updating React hook (resize listener).

Boundaries: same as CSS — <768 mobile, 768~1279 tablet, ≥1280 desktop.

---

## Resolvers & helpers

### `@studio-ui/core` resolvers (medium-agnostic)

**`resolveColorClassnames(color, variant, status = "default"): string`** (`workspace/packages/core/src/resolvers/color.ts:18-28`)
- When `status !== "default"`: returns `"studio-ui-color-status-{status}-{variant} studio-ui-status-{status}"`. Status modifier wins over color.
- When `status === "default"`: returns `"studio-ui-{scope}-{color}-{variant}"` where scope is `surface` or `accent` (decided by `isSurfaceColor`).

**`resolveInteractionClass({ disabled, loading }): string`** (`workspace/packages/core/src/resolvers/interaction.ts:6-11`)
- Returns space-joined: `studio-ui-interaction-disabled` and/or `studio-ui-interaction-loading`.

### `@studio-ui/web` resolvers (medium-specific)

**`resolveShapeClass(overrides?)`** (`workspace/packages/web/src/resolvers/shape.ts:17-23`)
- Maps each override key/value to `studio-ui-shape-{kebab(key)}-{size}`.
- E.g., `{ paddingX: "lg" }` → `"studio-ui-shape-padding-x-lg"`.
- Domain: `padding|paddingX|paddingY|gap|measure` accept `ShapeSizes`; `radius` accepts `RadiusLayoutSize` only.

**`resolveTextClass(variant): string`** (`workspace/packages/web/src/resolvers/text.ts:5-6`)
- Returns `studio-ui-text-{variant}`.

**`resolveLayoutClass(props: LayoutableProps): string`** (`workspace/packages/web/src/resolvers/layout.ts:123-167`)
- Each prop becomes one or more `studio-ui-layout-{bpPrefix-?}{root}-{value}` classes, one per breakpoint where the value is set.
- Booleans (`grow`, `shrink` inverted, `clip`, `srOnly`) emit class only when true (shrink emits `no-shrink` when false).
- `colSpan` becomes `col-span-{n}`.
- `scroll: "none"` emits nothing; others emit `scroll-{axis}`.

**`splitLayoutProps<P>(props): [LayoutableProps, Omit<P, keyof LayoutableProps>]`** (`workspace/packages/web/src/resolvers/layout.ts:171-183`)
- Extracts layout props off a polymorphic prop bag (used by atoms that also spread HTML attributes).

**Flex resolver** (`workspace/packages/web/src/resolvers/flex.ts`)
- `resolveFlexClass({ align, justify, wrap }, basePrefix): string`
- Class form: `studio-ui-flex-{bpPrefix-?}{align|justify|wrap}-{value}`.
- `FLEX_ALIGN_BASE_KEYS = ["start","center","end","stretch"]` (Stack)
- `FLEX_ALIGN_INLINE_KEYS = [...base, "baseline"]` (Inline)
- `FLEX_JUSTIFY_KEYS = ["start","center","end","between","around","evenly"]`

**Grid resolver** (`workspace/packages/web/src/resolvers/grid.ts`)
- Returns `{ className, style }` tuple. `rowGap`/`columnGap` → pure className. `columns`/`rows` → inline `style` setting CSS custom properties (the only sanctioned inline-style channel, since user values aren't tokens).

### Helpers (`workspace/packages/core/src/tokens/helpers.ts`)

- `kebab(s)` — camelCase → kebab-case.
- `pathToCssVar(path)` — `["accent","primary","500"]` → `"--studio-ui-accent-primary-500"`.
- `pathToVarRef(path)` — wraps above in `var(...)`.
- `walkValues(values, prefix, visit)` — recursive walk, calls `visit(path, value)` on each string leaf.
- `buildVarTree(values, prefix)` — same structure as input, but each string leaf is replaced with `var(...)` reference. Used by both `tokens/color-refs.ts` and `tokens/tokens.ts`.

### Internal recipes (`workspace/packages/web/src/internal/recipes.ts`)

Shared vanilla-extract style fragments, not exported publicly:
- `sizeLadderRules.{xs..xl}` — height + paddingX + fontSize + radius.interaction. Used by Button/Field/Dropdown/SearchInput.
- `focusRingInside`, `focusRingOutside` — focus rings with inside vs outside offset.
- `markerEllipsis` — Badge/Tag/Chip parent-width clamp + ellipsis.
- `interactiveBase` — cursor/outline/font reset.
- `stateTransition(...props)` — builds `prop {state.duration} {state.easing}` transition string.

### Theme emit pipeline (`workspace/packages/core/src/styles/theme.css.ts`, `workspace/packages/web/src/styles/theme.css.ts`)

Build-time vanilla-extract emit. Core does 8 passes:
1. Semantic / interaction / system / font (`:root` + `[data-theme=dark]`).
2. Accent slot OKLCH literals + primary alias (light + dark).
3. Surface (light + dark).
4. Status defaults (`:root` only — Provider overrides at runtime).
5. Accent / surface variant classes (`.studio-ui-{scope}-{color}-{variant}`) with `:hover` and `:active` gated by `.studio-ui-is-interactive`.
5b. Status × variant classes.
6. Status modifier.
7. Interaction (disabled/loading).
8. Body global (font-family, bg, fg) + reduced-motion.

Web layer emits the medium-specific shape, text, and layout classes.

---

## Color system facts

- **Palette**: 8 base accent colors + `"primary"` alias = 9 keys, OKLCH-based. Hand-tuned per-color L/C curves (not a single generator) to preserve "Modern Editorial & Quiet Cream" warm-tone identity.
- **Slots per color**: 7 (`100`, `200`, `300`, `400`, `500`, `600`, `700`) plus a `canvas` alias that points to semantic bg.
- **Slot 300**: dedicated to the tonal variant's border (sits between 200 and 400; values are hand-tuned per color, intentionally non-derived).
- **Surface colors**: 4 levels (`canvas`, `subtle`, `elevated`, `overlay`) — literal hex/rgba, not derived from palette.
- **Status colors**: 4 (`error`, `warning`, `success`, `info`) — each shares the 7-slot ladder by aliasing to one of the accent colors.
- **Dark mode**: triggered by `[data-theme=dark]` on `documentElement`. Slot L is mode-wide (color-invariant): `[0.28, 0.38, 0.43, 0.48, 0.66, 0.78, 0.9]`; slot C in dark is light C × per-slot ratio `[1.82, 1.51, 1.305, 1.1, 0.96, 0.79, 0.46]`.
- **Variants**: 5 axis (`solid`, `tonal`, `plain`, `outline`, `ghost`). Surface scope supports only `solid`/`outline`/`ghost` (tonal/plain don't make sense for surface levels).
- **`primaryColor` mechanism**: 7 aliases `--studio-ui-accent-primary-{slot}` are emitted at `:root` (default → terracotta). Provider rewrites them at runtime via inline `style.setProperty` on `documentElement`. `--studio-ui-system-border-focus` follows (`= var(--studio-ui-accent-primary-500)`).

---

## Responsive & ResponsiveValue

- Breakpoints: `mobile` (< 768px, base), `tablet` (≥ 768px), `desktop` (≥ 1280px). 3 tiers.
- Cascading min-width: mobile = no media query (base class), tablet/desktop = `@media (min-width: N)`.
- `ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>`. Single value applies to all viewports; object only emits classes for explicitly named viewports (others fall back to the cascading default).
- Class name format: `studio-ui-{system}-{bpPrefix-?}{propRoot}-{value}` — bp prefix sits between system and prop root (Tailwind-style).
- All Box-level `LayoutableProps` (width, height, minWidth, maxWidth, minHeight, position, inset/insetTop/...Bottom..., zIndex, tilt, colSpan, grow, shrink, selfAlign, clip, scroll, srOnly) accept `ResponsiveValue<T>`.
- Stack/Inline `align`, `justify`, `wrap` and Grid `columns`, `rows`, `rowGap`, `columnGap` also accept `ResponsiveValue<T>`. These are the Primitive's own display-mode props (not forwarded).
- Text variants are not currently per-breakpoint (`VARIANT_RESPONSIVE = {}`) — heading variants instead use CSS `clamp(min, vw, max)` to scale automatically.
- For JS render-branching (when CSS can't express the divergence), use `useBreakpoint()` / `readBreakpoint()`.

---

## Layer rules in code

Spot-checked the "no raw HTML above Primitives" rule.

### Molecules (3+ checked)

- **`Calendar`** (`workspace/packages/web/src/molecules/Calendar.tsx`) — uses `Box`, `Inline`, `Text`. Day cells are `Box as="button"`. No raw `<div>`/`<button>`. ✓
- **`Popover`** (`workspace/packages/web/src/molecules/Popover.tsx`) — uses `Box`, including `Box as="span"` for trigger. No raw HTML. ✓
- **`Toast`** (`workspace/packages/web/src/molecules/Toast.tsx`) — uses `Box`, `Stack`, `Text`. ✓
- **`Tabs`, `Menu`, `Pagination`** — grep for raw `<div|span|p|button|input|a` shows no matches. ✓

### Components (3+ checked)

- **`Modal`** (`workspace/packages/web/src/components/Modal.tsx`) — uses `Box`, `Text`. ✓
- **`Drawer`** (`workspace/packages/web/src/components/Drawer.tsx`) — uses `Box`, `Text`. ✓
- **`DataTable`** (`workspace/packages/web/src/components/DataTable.tsx`) — uses `Box` (including `Box as="span"` for sort-icon span). ✓
- **`CommandPalette`, `Form`** — no raw HTML matches. ✓
- **`Table`** — sub-components like `Table.Row` use `Box as="tr"`, etc. The Table primitive surface for raw HTML elements is provided via polymorphism. ✓

### Atoms — root tag raw HTML

Atoms render raw HTML at their root tag, as permitted:
- `Button.tsx:38` → `<button>`
- `Field.tsx:82` → `<input>`
- `Textarea.tsx:1070` → `<textarea>`
- `Slider.tsx:847` → `<input type="range">`
- `Checkbox.tsx:133` → `<label>` (wraps `<input>` + `<span>`)
- `Icon.tsx:262` → `<svg>`
- `Kbd.tsx:444` → `<kbd>`
- `Code.tsx:881` → `<code>`
- `Avatar.tsx:339` → `<span>` (with `<img>` child for `src`)
- `Divider.tsx:425` → `<div>`
- `Spinner.tsx:299` → `<div>`
- `ProgressBar.tsx:543` → `<div>` (with `<div>` child for fill — the only atom with a 2-level raw render; this is the bar fill which uses inline `width: pct%`)
- `Rating.tsx:1142` → `<div>` containing `<button>` children (per APG radiogroup)
- `Link.tsx:909` → `<a>`
- `Spacer.tsx`, `Skeleton.tsx` — these atoms compose Box rather than render raw HTML at all (acceptable but unusual; both are Box-derived).

No violations found.

### Notable exception — inline style for tokens

The "no inline style for token values" rule has two sanctioned channels:
1. `ProgressBar` and `Slider` use `style={{ width/backgroundSize: "pct%" }}` for proportional values — these are computed numbers, not tokens.
2. `Grid` columns/rows pass user input via CSS custom properties (channels, not values) — see grid resolver.

---

## Inventory counts

| Layer | Actual | CLAUDE.md says | Match |
|---|---|---|---|
| Primitives | 5 (Box, Stack, Inline, Grid, Text) | 5 | ✓ |
| Atoms | 30 | 30 | ✓ |
| Molecules | 22 | 22 | ✓ |
| Components | 19 | 19 | ✓ |
| Templates | 4 (AppFrame, PageFrame, FocusFrame, Section) | 4 | ✓ |

`HeaderNavBar` and `renderNavbarItems` are additional exports from `components/Navbar.tsx` not counted as a separate component (companion API).

---

## Discrepancies with CLAUDE.md / existing docs

- **CLAUDE.md says** "accent slot 300 복원 — 6→7 slot". **Code shows** the slot type currently lists 7 slots (`"100"..."700"`). Use 7. The slot count is correct; only flag that the historical "6 slots" line in CLAUDE.md's MEMORY history is no longer current.
- **CLAUDE.md says** "Avatar = ... height.interaction ladder 재사용", "Dot = ... 자기 ladder 없음. dot axis". **Code confirms**: Avatar's CSS uses `height.interaction` per `Avatar.tsx`; Dot uses `dot` axis. Match.
- **CLAUDE.md says** "*Frame 3 아키타입 (AppFrame · PageFrame · FocusFrame)". **Code confirms**: exactly these three plus `Section` in templates layer. Match.
- **CLAUDE.md says** "Provider 는 StudioUIProvider ... + ToastProvider ... 독립." **Code confirms**: `provider/index.ts` exports both as independent surfaces, and `useToast` throws if `ToastProvider` is missing. Match.
- **CLAUDE.md says** "appScale 폐기". **Code confirms**: no `appScale` prop on `StudioUIProvider` (only `isDark`, `primaryColor`, `statusColors`).
- **CLAUDE.md says** "Heading→Text 흡수". **Code confirms**: no `Heading` atom exists in `atoms/`. `Text` accepts the `display`/`h1`..`h4` variants and `as` overrides the semantic tag.
- **CLAUDE.md says** `tokens.shapes.icon` ladder; **code shows** `tokens.shapes.dot` ladder (icon was renamed/unified to `dot`). `SHAPE_DOT` is the actual identifier. Use `dot`, not `icon`. (`workspace/packages/web/src/tokens/shapes.ts:189-195` and `workspace/packages/web/src/tokens/tokens.ts:74`.)
- **CLAUDE.md says** `shape facet ... shadow ladder 한 단계 선택 (3 levels, scale 무관)`. **Code confirms**: `SHADOW_LEVELS = ["sm","md","lg"]`. Match.
- **CLAUDE.md says** "FontKeys = sans · mono". **Code shows** `FontKeys = "sans" | "mono" | "display"` — 3 keys, with `display` for editorial face (Bricolage Grotesque). Use 3.
- **CLAUDE.md says** in text-system narrative that `h1` uses `font.display`. **Code shows** `TEXT_DISPLAY_FONT_VARIANTS = new Set(["display"])` — only `display` uses the editorial face. The source comment near `display` is contradictory (says "h1 같은 editorial face") but the Set is authoritative. Use `display` only.
- **CLAUDE.md says** "Inline 의 자기 default — align=center". **Code confirms** (`Inline.tsx:20`). Stack has no default `align`.
- **CLAUDE.md says** Button `color="primary"` default. **Code confirms** (`Button.tsx:17`).
- **CLAUDE.md says** `Field` default `color="elevated"`, `variant="outline"`. **Code confirms** (`Field.tsx:70-71`). `Field` excludes `tonal`/`plain` from variant (input fields require a defined surface, `Field.tsx:62`).
- **CLAUDE.md says** "Badge default color=stone, variant=plain". **Code confirms** (`Badge.tsx:361-362`).
- **CLAUDE.md says** "IconButton default color=stone, variant=ghost, size=md". **Code confirms** (`IconButton.tsx:634-637`).
- **CLAUDE.md says** "Chip default color=canvas, variant=outline". **Code confirms** (`Chip.tsx:694-695`).
- **CLAUDE.md says** "Toast.queue + dispatch (`useToast()` 로 `show / dismiss / dismissAll`)". **Code confirms** the API names exactly (`ToastProvider.tsx:34-38`).
- **CLAUDE.md says** Box exposes 6 individual override props (`padding · paddingX · paddingY · radius · gap · measure`). **Code confirms**: that exact set (`workspace/packages/web/src/tokens/shapes.ts:283-297` defines `SHAPE_OVERRIDE_KEYS`). Plus Box also exposes `shadow` and `texture` (Shape facets, separately). Document `shadow` + `texture` as Shape facets not "overrides".
- **CLAUDE.md says** `Box width="0"` is a safety-net only on `minWidth/minHeight`. **Code shows** `LayoutWidth = LayoutSizeIntent | LayoutLadderSize | "0"` — `"0"` is available on `width`/`height`/`minWidth`/`maxWidth`/`minHeight` (all of them), not only min*. Comment in `layout.ts:58-59` documents intent, but the type permits it everywhere. Treat the type as authoritative — `"0"` is universally available.
- **CLAUDE.md says** `DataTable density="compact" = 행 padding md→xs (기존 ladder, 새 토큰 0)`. **Code confirms** the prop exists with `"comfortable" | "compact"` (`DataTable.tsx`). Match.
- **CLAUDE.md narrative** mentions an `aside` slot only on `AppFrame`. **Code confirms** — only `AppFrame` has `aside?: ReactNode`. `PageFrame`/`FocusFrame` don't.
- **CLAUDE.md says** `Sidebar / Navbar / Dock / TableOfContents` are layout-chrome components. **Code confirms** all four exist in `components/`. Match. (`HeaderNavBar` is the secondary export of `Navbar.tsx`.)
- **No `Heading` atom**, no `appScale` prop, no `shape.icon` token — three things that may exist in older docs.

---

End of Code Truth document. When docs writers find their narrative contradicts something here, defer to this file's citation. Anything missing is in the source; please check before assuming.
