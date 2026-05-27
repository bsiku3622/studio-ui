# Color System

> **거주 패키지**: `@studio-ui/core`. medium-agnostic이다 (OKLCH가 perceptual + brand 정체성이라 medium 무관).

## 1. Overview

Color System은 컴포넌트가 화면에 칠하는 모든 색 을 단독으로 책임진다. 색의 정의 (palette), 색의 의미 부여 (semantic / accent / surface), 색의 변주 (variant · status), 색의 모드 전환 (light / dark) — 이 네 갈래가 한 시스템 안에 들어 있다.

이 시스템이 하지 않는 일은 분명하다. 형태 (radius, padding, gap), 시간 (transition, animation), 상호작용 boolean (`disabled`, `loading`) 은 모두 다른 시스템의 책임이다. 색이 다른 시스템과 만나는 지점은 단 하나뿐이다. 다른 시스템이 Color의 토큰을 읽기만 한다 (focus ring이 `--studio-ui-system-border-focus` 를 읽는 식).

cream-faithful refactor 후의 주요 결정은 다음과 같다.

- L0 palette는 type registry일 뿐이다. 실제 OKLCH 값은 `tokens/accent-slots.ts` 의 per-color × per-mode hand-tuned 테이블이 보유한다.
- L1 semantic / surface는 literal hex (cream warm tone) 다. palette에서 derive하지 않는다.
- L1 interaction overlay는 warm rgba다. 순흑 / 순백 alpha를 회피한다.
- L1에 신규 font layer (sans, mono) 가 있다.
- L1 semantic은 6 키 (`bg`, `fg`, `fgMuted`, `fgDisabled`, `border`, `borderStrong`).
- L1 system의 `borderFocus` 는 path alias (`["accent", "primary", "500"]`) 다. CSS var literal을 VALUES에 두지 않는다.
- L2b Surface hover는 `background-image: linear-gradient(overlay, overlay)` 모델이다. `box-shadow inset 999px` 같은 magic은 없다.
- L3 `blend` (gradient end color) prop은 폐기됐다. resolveColorClassnames는 3 인자다.
- L3 status focus는 `--studio-ui-system-border-focus` var override 모델이다. `outline:none`, `border-width:2px` 폐기. base focus ring의 색만 status 색으로 교체한다.

---

## 2. 핵심 개념 (Concepts)

컴포넌트의 색은 **3 축의 곱** 으로 결정된다.

| 축 | 값 | 의미 |
|---|---|---|
| `color` | `SurfaceColors`, `AccentColors`, `"primary"` | 무슨 색인가 |
| `variant` | `solid`, `tonal`, `outline`, `ghost` | 어떤 강도로 색을 입히는가. 강도 ladder. |
| `status` | `default`, `error`, `warning`, `success`, `info` | 기능적 상태. default 외에는 base color를 status 색으로 교체한다. |

variant 4 종이 강도 ladder를 이룬다. `solid` 는 면을 색으로 채우고, `tonal` 은 같은 색의 옅은 톤으로 부드럽게, `outline` 은 테두리만, `ghost` 는 글자만 색이다. Alert와 Banner 같이 "강조하되 비명 지르지 않는" 컴포넌트는 `tonal` 의 영역이다. 한 칸이 빠지면 "너무 강함"과 "너무 약함" 두 극단으로 갈라진다.

---

## 3. Layer 구조

### 3.1 TS 참조 구조

| Layer | 정의 | palette 의존 | 다른 layer 참조 |
|---|---|---|---|
| L0 | `palette`, `PaletteColors`, `PaletteSeed`, `PALETTE_COLORS` (`palette.ts`) | (자기 자신) | — |
| L0 | `accent-slots.ts` — accent slot OKLCH literal table (per-color × per-mode) + dark LC 도출 식 | (자기 자신) | `PaletteColors` 타입만 |
| L1a | `semanticColorTokens` — 6 키 literal hex per mode (`colors-semantic.ts`) | 미참조 | — |
| L1b | `interactionColorTokens` — 4 overlay warm rgba per mode (`colors-semantic.ts`) | 미참조 | — |
| L1c | `systemColorTokens` — disabledOpacity (`system.ts`) + `systemColorAliases.borderFocus` (path) | 미참조 | accent slot var (path로) |
| L1d | `fontTokens` — sans, mono (`fonts.ts`) | 미참조 | — |
| L2a | `accentColorProfile` (variant × bg/bgHover/bgActive/fg/border 매핑, `colors-accent.ts`) | 미참조 | accent slot var (template `{color}`) |
| L2b | `surfaceColorSlots` — 4 levels literal hex per mode (`colors-semantic.ts`) | 미참조 | — |
| L2b | `surfaceColorProfile` (variant × …, `colors-semantic.ts`) | 미참조 | semantic / interaction var |
| L3 | `ColorVariants`, `StatusTypes`, `StatusColorMap`, `resolveColorClassnames()` | 미참조 | L2 profile, `isSurfaceColor` 헬퍼 |
| ref | `colorTokens` (`color-refs.ts`) — `tokens.color.X.Y` 참조 객체 | 미참조 | L1, L2의 키 구조만 + helpers |

```
palette.ts (L0 type registry — 8 색 union + PALETTE_COLORS 배열)
accent-slots.ts (L0 OKLCH literal table — codegen-only, ACCENT_LIGHT_LC + dark 도출 식)
       ▲
       │ 값으로는 codegen만 import한다. resolver / provider / 컴포넌트에서 import하면 빌드가 fail한다.
       └── eslint no-restricted-imports 강제 (palette, accent-slots)

colors.ts (barrel — 외부 import 호환 경로)
├─ colors-semantic.ts → semantic · interaction · surface slot / profile
├─ colors-accent.ts   → accent slot · variant profile · status map
├─ system.ts          → disabledOpacity literal + borderFocus path alias
└─ fonts.ts           → sans · mono

color-refs.ts → colorTokens · fontTokensRef   (tokens.color.X.Y · tokens.font.X 참조)
```

### 3.2 빌드 → 런타임

```
L0 + L1 + L2 + L3 (TS)
       │
       ▼  theme.css.ts (vanilla-extract globalStyle + walkValues + pathToCssVar)
globals.css
  ├── :root              { semantic · interaction · system · font · accent slot · surface · status default · 8 pass의 출력 }
  └── [data-theme=dark]  { 동일 var, 다른 값 (semantic · interaction · accent slot · surface) }
       │
       ┌─────────────────┴──────────────────┐
       ▼                                    ▼
   Provider                            Component
   ────────                            ─────────
   isDark         → data-theme         resolveColorClassnames(color, variant, status)
   primaryColor   → --studio-ui-accent-primary-{slot} alias
                  → --studio-ui-system-border-focus 재선언 (focus-visible inherit chain)
                                       └─► className 부착
   statusColors   → --studio-ui-status-                │
                    {status}-{slot} alias              ▼
                                                Browser
                                                ───────
                                                .studio-ui-accent-terracotta-solid
                                                  → bg = var(--studio-ui-accent-terracotta-500)
                                                  → oklch(0.56 0.165 30)  [light]
                                                    oklch(0.66 0.158 30)  [dark]
```

런타임은 클래스 이름 한두 개만 결정한다. 색 값 계산도, palette 참조도, 모드 분기도 컴포넌트 코드 안에 들어오지 않는다.

---

## 4. Layer 상세

### Layer 0 — Palette · Accent slot table

#### `tokens/palette.ts` — type registry only

```ts
export const palette = {
  terracotta: { H: 30,  C500: 0.165 },
  rust:       { H: 18,  C500: 0.155 },
  mustard:    { H: 75,  C500: 0.140 },
  sage:       { H: 130, C500: 0.110 },
  mauve:      { H: 340, C500: 0.115 },
  teal:       { H: 200, C500: 0.115 },
  sky:        { H: 235, C500: 0.080 },
  stone:      { H: 75,  C500: 0.010 },
} satisfies Record<string, PaletteSeed>;

export type PaletteColors = keyof typeof palette;
export const PALETTE_COLORS = ["terracotta", "rust", ..., "stone"] as const;
```

`palette` 객체는 seed만 보유한다. codegen이 emit하지 않으므로 globals.css에 `--studio-ui-palette-*` var가 없다. 8 색 union 타입과 순서 보장 배열을 만드는 데 쓰일 뿐이다.

#### `tokens/accent-slots.ts` — per-color × per-mode literal OKLCH

8 색 × 7 slot × 2 mode = **112 OKLCH 값** 의 hand-tuned 테이블이다 (300 은 200↔400 색별 중점, tonal.border 전용). 단일 generator로는 perceptual lightness가 색마다 어긋나기 때문이다 (yellow는 더 밝아 보여야 하고, neutral chroma는 거의 0이어야 한다). cream.html에서 검증된 값 그대로다.

```ts
export const ACCENT_HUE: Record<PaletteColors, number> = { terracotta: 30, ... };
export const ACCENT_LIGHT_LC: Record<PaletteColors, SlotCurveLC> = {
  terracotta: [[0.95, 0.022], [0.90, 0.045], [0.72, 0.118], [0.56, 0.165], [0.46, 0.158], [0.36, 0.130]],
  // ... 8 colors total
};

// Dark — L mode-공통 (slot N의 L은 색 무관하게 같은 단계)
const DARK_L      = [0.28, 0.38, 0.48, 0.66, 0.78, 0.90];
// C — light의 비율 그대로 (anchor)
const DARK_C_RATIO = [1.82, 1.51, 1.10, 0.96, 0.79, 0.46];
export const ACCENT_DARK_LC = mapValues(ACCENT_LIGHT_LC, buildDarkLC);
```

전체 112 값은 [Values § 3](../reference/values.md) 에 있다.

#### Layer 0 격리

`palette.ts` 와 `accent-slots.ts` 의 값은 codegen만 import 가능하다. eslint가 `resolvers`, `provider`, `primitives`, `atoms` 패턴에서 import를 차단한다.

### Layer 1a — Semantic Color Tokens (literal warm tone)

문맥적 의미를 갖는 색 6 종이다. cream literal hex로 박힌다 (palette derive 안 함).

| 키 | light | dark | 용도 |
|---|---|---|---|
| `bg` | `#faf9f7` | `#1a1a1a` | 페이지·카드 외 배경 (warm cream / neutral dark — light의 fg가 dark의 bg가 되는 inversion) |
| `fg` | `#1a1a1a` | `#ede8e0` | 본문 텍스트 (dark에서도 warm cream — 글자에 정체성이 남는다) |
| `fgMuted` | `#8a8580` | `#9b918a` | placeholder, helper, caption, overline |
| `fgDisabled` | `#bfbab3` | `#4a423c` | disabled 상태 텍스트 |
| `border` | `#e5e1da` | `#2c2c2c` | 일반 border |
| `borderStrong` | `#cfcabf` | `#3a3a3a` | 강조 border (input hover 등) |

이 layer가 존재하는 이유는 모드 전환의 단일 지점이기 때문이다. 컴포넌트는 "이건 fg다" 라고만 부르고 실제 hex는 모른다.

### Layer 1b — Interaction Color Tokens (warm overlay)

Surface 색의 인터랙션 전용 오버레이 투명도다.

| 키 | light | dark |
|---|---|---|
| `overlayHover` | `rgba(40, 30, 20, 0.04)` | `rgba(255, 245, 230, 0.04)` |
| `overlayActive` | `rgba(40, 30, 20, 0.08)` | `rgba(255, 245, 230, 0.08)` |
| `overlaySelected` | `rgba(40, 30, 20, 0.06)` | `rgba(255, 245, 230, 0.06)` |
| `overlayDim` | `rgba(40, 30, 20, 0.4)` | `rgba(255, 245, 230, 0.4)` |

순흑 / 순백 alpha가 cream / neutral dark 위에 깔리면 차가워 보여 cream 정체성이 깎인다. 따뜻한 갈색 / 연유 톤의 alpha가 정확하다. dark 모드 면이 neutral (`#1a1a1a`) 로 바뀌어도 overlay의 따뜻함은 그대로다. 인터랙션 순간 에 cream 향이 살짝 돌아온다.

이 layer는 **Surface의 인터랙션 전용** 이다. Accent (채도 있는 색) 의 hover/active는 slot-shift 메커니즘 (§ Layer 2a) 으로 처리된다. Surface와 Accent의 hover가 갈라진 이유는 [Interaction System § 3](./interaction.md) 에 있다.

### Layer 1c — System Tokens (mode-independent)

```ts
// system.ts
export const systemColorTokens = {
  disabledOpacity: "0.5",
} as const;

export const systemColorAliases = {
  borderFocus: ["accent", "primary", "500"],   // path alias
} as const;
```

| 키 | 값 | 종류 | 용도 |
|---|---|---|---|
| `disabledOpacity` | `0.5` | literal | disabled, loading 컴포넌트 opacity |
| `borderFocus` | `→ accent.primary.500` | path alias | focus ring 색 (Shape, Interaction이 읽는다) |

`borderFocus` 가 path alias인 이유는 VALUES 파일에 raw `var(...)` 문자열을 두지 않기 위함이다 (절대 규칙 1). codegen이 path 배열을 받아 `pathToCssVar` 로 `var(--studio-ui-accent-primary-500)` 으로 풀어낸다. naming이 바뀌어도 path만 갱신하면 된다.

light / dark 분기 없는 단일 객체다. 이 값이 모드 무관함을 타입에 박는다. 미래에 dark에서 다른 값이 필요해지면, 그것은 semantic으로 승격 되어야 한다는 신호다.

### Layer 1d — Font Tokens

```ts
fontTokens = {
  sans: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace",
}
```

별도 namespace `font-` 으로 emit된다 (`--studio-ui-font-sans`, `--studio-ui-font-mono`). core `theme.css.ts` 의 Pass 8 `globalStyle("html, body")` 가 `font-sans` 를 적용해 앱 전체가 자동으로 Pretendard를 입는다.

### Layer 2a — Accent Color Slots

palette의 8 색 × 7 slot 어휘 (`100`, `200`, `300`, `400`, `500`, `600`, `700`) 다. 원래 11 → 6으로 압축됐던 이유는 variant 4 종 × `bg / bgHover / bgActive / fg / border` 조합이 도달하는 step이 그 6 단계였기 때문이다. 이후 `tonal.border` 가 `200`(bg/bgHover 와 동일) 보다 한 단계 진한 경계를 요구해 **`300` 한 칸만 복원**했다 — `200` 과 `400` 사이의 색별 국소 중점이며 `tonal.border` 전용이다. `50`, `800`, `900`, `950` 은 여전히 불필요한 칸 이다.

| TS Type | 정의 |
|---|---|
| `AccentColors` | `PaletteColors \| "primary"` (8 + 1 alias) |
| `AccentSlots` | `"100" \| "200" \| "300" \| "400" \| "500" \| "600" \| "700"` |
| `ACCENT_SLOTS` | `["100","200","300","400","500","600","700"]` 배열 |

#### Slot-shift hover model

```ts
// accentColorProfile — bg 등은 "{color}" template (codegen이 색마다 fillAccent)
{
  solid:   { bg: T("500"), bgHover: T("600"), bgActive: T("700"), fg: "var(--studio-ui-accent-{color}-canvas)", border: "transparent" },
  tonal:   { bg: T("100"), bgHover: T("200"), bgActive: T("200"), fg: T("600"), border: T("300") },
  outline: { bg: "transparent", bgHover: T("100"), bgActive: T("100"), fg: T("600"), border: T("400") },
  ghost:   { bg: "transparent", bgHover: T("100"), bgActive: T("100"), fg: T("600"), border: "transparent" },
}
```

| variant | bg | bgHover | bgActive | fg | border |
|---|---|---|---|---|---|
| `solid` | `slot-500` | `slot-600` | `slot-700` | `accent-{color}-canvas` | transparent |
| `tonal` | `slot-100` | `slot-200` | `slot-200` | `slot-600` | `slot-300` |
| `outline` | transparent | `slot-100` | `slot-100` | `slot-600` | `slot-400` |
| `ghost` | transparent | `slot-100` | `slot-100` | `slot-600` | transparent |

핵심은 hover/active가 overlay 합성 이 아니라 **slot 깊이 한 단계 swap** 이라는 점이다. terracotta solid의 hover에서 bg var가 `terracotta-500` 에서 `terracotta-600` 으로 가리키는 대상이 바뀐다. browser가 두 OKLCH 사이를 보간 (`motion.state` 시간 동안) 하여 chroma가 유지된 더 진한 빨강 을 만든다.

`solid.fg = accent-{color}-canvas` 가 트릭이다. `canvas` 슬롯은 surface-bg alias라 mode가 자동 반전된다. light에서 흰색 가까이, dark에서 검정 가까이다. solid 버튼의 글자색이 모드를 의식하지 않는다.

`tonal` 만 `slot-100` (옅은 톤) bg + `slot-700` (진한 톤) fg를 사용한다. Alert, Banner, Chip 등 "강조하되 비명 지르지 않는" 영역이다.

#### `.css.ts` 는 색을 소유하지 않는다

Color 시스템은 컴포넌트가 칠하는 *모든* 색을 단독 책임진다 (이 문서 도입부). 따라서 `.css.ts` 는 구조만 담고, default·hover·active 색은 `resolveColorClassnames` 가 부르는 variant로 표현한다 (절대 규칙 2). 선택형 항목의 매핑:

| 컴포넌트 | non-active | active (선택) |
|---|---|---|
| `Chip` | `surface canvas outline` | `accent primary tonal` |
| `NavItem` (sidebar) · `Menu.Item` · `CommandPalette` item | `surface canvas ghost` | `accent primary tonal` |

수용된 시각 delta: `Chip` resting 텍스트가 `fgMuted → fg` 로 진해진다 (`surface outline.fg = semantic-fg`). 선택 항목 hover 는 `primary-100 → primary-200` 으로 한 단계 깊어진다 (`accent primary tonal` 의 `bgHover` 규칙, 이전 freeze 폐기). 의도적 비이전: `NavItem` inline (텍스트 색만 입히는 typographic nav — 대응 surface variant 없음), `menuItemTrailing` 류 sub-element chrome. 자세히는 [Interaction § 3](./interaction.md).

#### `primary` alias

`primary` 는 사용자가 고른 한 AccentColor를 가리키는 alias다. Provider의 `primaryColor` prop이 `--studio-ui-accent-primary-{slot}` 6 var를 `var(--studio-ui-accent-{chosen}-{slot})` 으로 가리키게 한다 (root inline style). var-of-var 체인이 한 번 있지만, chosen 자체가 mode-aware var이므로 mode 반전이 자동으로 이어진다.

Studio Baeks의 default는 `terracotta` 다. globals.css에 default alias가 깔려 있어 Provider를 사용하지 않는 환경에서도 작동한다.

### Layer 2b — Surface Color Slots

배경 면의 깊이 레벨 4 종이다.

| Slot | light | dark | 용도 |
|---|---|---|---|
| `canvas` | `#faf9f7` | `#1a1a1a` | 가장 바깥 (페이지 bg) |
| `subtle` | `#f2efea` | `#141414` | 한 단계 안쪽 (sidebar, table header — recessed) |
| `elevated` | `#fdfcfa` | `#242424` | 떠 있는 면 (card, modal — raised) |
| `overlay` | `rgba(40,30,20,0.5)` | `rgba(0,0,0,0.7)` | modal 위에 깔리는 반투명 막 |

#### Surface variant — linear-gradient overlay 모델

```ts
surfaceColorProfile = {
  solid:   { bg: "var(--studio-ui-surface-{level})", bgHover: "var(--overlay-hover)", bgActive: "var(--overlay-active)", fg: "var(--semantic-fg)", border: "var(--semantic-border)" },
  outline: { bg: "transparent", bgHover: "var(--overlay-hover)", ... },
  ghost:   { bg: "transparent", bgHover: "var(--overlay-hover)", ..., border: "transparent" },
}
```

| variant | bg | bgHover (image layer) | bgActive (image layer) | fg | border |
|---|---|---|---|---|---|
| `solid` | `surface-{level}` | `linear-gradient(overlay-hover, overlay-hover)` | `linear-gradient(overlay-active, overlay-active)` | `semantic-fg` | `semantic-border` |
| `outline` | transparent | `linear-gradient(overlay-hover, ...)` | `linear-gradient(overlay-active, ...)` | `semantic-fg` | `semantic-border` |
| `ghost` | transparent | `linear-gradient(overlay-hover, ...)` | `linear-gradient(overlay-active, ...)` | `semantic-fg` | transparent |

CSS emit:

```css
.studio-ui-surface-elevated-solid {
  background-color: var(--studio-ui-surface-elevated);
}
.studio-ui-is-interactive.studio-ui-surface-elevated-solid:hover {
  background-image: linear-gradient(var(--studio-ui-interaction-overlay-hover), var(--studio-ui-interaction-overlay-hover));
}
```

`box-shadow: inset 0 0 0 999px` 같은 magic 대신 **painting order가 자연스러운 layer 합성** 이다. `background-color` 는 그대로 유지되고 `background-image` 가 위 layer로 합성된다. CSS spec의 painting order 기본 동작이다.

Surface는 `tonal` 이 적용되지 않는다. 이미 옅은 톤이 정체성이라 한 단계 더 옅게 만들 여지가 없기 때문이다. base가 무채면이라 alpha overlay가 자연스럽고 chroma 손실이 없다.

산문에서 surface 4 종을 level, accent 8 종을 color 로 부르는 것은 시스템 내부 어휘다. 컴포넌트 prop은 둘 다 `color` 한 prop으로 받는다 (`<Box color="canvas">`, `<Box color="terracotta">`). `isSurfaceColor()` 헬퍼로 자동 분기한다.

### Layer 3 — `resolveColorClassnames`

```ts
resolveColorClassnames(color, variant, status?) → string
```

2 갈래로 동작한다.

- **status 가 default** 일 때 → `studio-ui-{scope}-{color}-{variant}`. color 가 그대로 적용된다.
- **status 가 default 아닐** 때 → `studio-ui-color-status-{status}-{variant} studio-ui-status-{status}`. color prop 무시, status 가 우선.

이 함수가 컴포넌트의 유일한 색 진입점이다. palette도, slot도, ColorProfile도 컴포넌트는 모른다.

#### Status 처리 — 사용자 결정 모델

```ts
// 시스템 default 매핑 (cream/editorial 정체성)
StatusColorMap = {
  error:   "rust",     // 더 진한 빨강
  warning: "mustard",  // 황토
  success: "sage",     // 흙냄새 나는 녹
  info:    "sky",      // 차가운 슬레이트 — primary와 의도적으로 분리
}
```

**`info` 가 primary와 분리된 색** 이라는 점이 default 매핑의 핵심 결정 이다. primary가 terracotta든 sage든 mauve든 어떤 색이 와도 info는 항상 sky의 차가운 톤이다. info의 "참고 / 안내" 의미와 primary의 "brand 강조" 가 시각적으로 섞이지 않게 하기 위함이다.

**사용자 override 가능** — `<StudioUIProvider statusColors={{ info: "stone" }}>` 같은 방식. Provider 가 `--studio-ui-status-{status}-{slot}` var alias 만 변경, 시스템 전체 가 그 var 를 부르므로 모든 status 사용처 (AlertBanner background, StatusIcon, Field error border, focus ring 등) 모두 새 색으로 반응. swap 모델 폐기 (2026-05) — 이전에 `StatusColorMap` 으로 color 자체를 swap 했는데, 그러면 `--studio-ui-accent-rust-*` var 를 부르고 Provider override 가 무력화 되는 모순이었다. 지금은 status 가 자기 var 를 가지므로 override 가 일관 작용.

`color` prop 은 status 와 직교 — `<Tag color="rust">` 의 rust 는 팔레트의 색 자체, status=error 와는 별개. 사용자가 statusColors 로 error 를 다른 색에 매핑해도 Tag color="rust" 는 영향 없음.

modifier (`studio-ui-status-{status}`) 는 `:focus-visible` 의 focus ring 색 만 status 색으로 override. background/border/color 는 (status × variant) class 가 결정.

#### Status focus — var override 모델

```css
.studio-ui-status-error { border-color: var(--status-error-400); color: var(--status-error-700); }
.studio-ui-status-error:focus-visible {
  --studio-ui-system-border-focus: var(--studio-ui-status-error-500);
}
```

base focus ring의 색만 status 색으로 교체한다. `outline: none` 으로 ring을 끄지 않고, `border-width: 2px` 로 두께를 바꾸지도 않는다. 모든 focus가 같은 두께, 같은 위치, 색만 다르다. layout shift가 0이다.

자세한 메커니즘은 [Interaction System § 5](./interaction.md) 에 있다.

#### Selected 패턴 — 두 갈래

| 상황 | 메커니즘 | 시각 |
|---|---|---|
| Surface 위 row, cell (DataTable, ListItem) | `overlaySelected` (rgba alpha) | 옅은 음영 |
| Navigation (Sidebar, Tab, Chip) | primary tint = `primary-100` bg + `primary-700` fg | 브랜드 색이 현재 위치를 알리는 신호 |

전자는 임시 선택, 후자는 현재 위치 다. Navigation은 별도 토큰 추가 없이 기존 var의 조합 (primary 100/600/700) 으로 구현된다. `is-active` 같은 boolean modifier는 컴포넌트가 직접 부여한다. resolver가 만들지 않는다.

---

## 5. `colorTokens` 참조 객체 (`tokens.color.X.Y`)

`core/tokens/color-refs.ts` 가 colors의 키 구조만 읽어 var ref tree를 만든다. `buildVarTree` 가 적용되는 카테고리 (semantic, surface, interaction, system) 와 손으로 wrapping하는 카테고리 (accent, status) 가 있다.

```ts
tokens.color.semantic.fg              // "var(--studio-ui-semantic-fg)"
tokens.color.surface.elevated         // "var(--studio-ui-surface-elevated)"
tokens.color.interaction.overlayHover // "var(--studio-ui-interaction-overlay-hover)"
tokens.color.system.borderFocus       // "var(--studio-ui-system-border-focus)"
tokens.color.system.disabledOpacity   // "var(--studio-ui-system-disabled-opacity)"

tokens.color.accent.terracotta.s500   // "var(--studio-ui-accent-terracotta-500)"
tokens.color.accent.terracotta.canvas // "var(--studio-ui-accent-terracotta-canvas)"
tokens.color.accent.primary.s500      // "var(--studio-ui-accent-primary-500)"

tokens.color.status.error.s400        // "var(--studio-ui-status-error-400)"  (status는 canvas 없음)
```

#### `s` 접두 — TS identifier 호환

```ts
const ACCENT_SLOTS_REF = ["s100", "s200", "s400", "s500", "s600", "s700", "canvas"] as const;
```

TS object key가 숫자-only보다 identifier-shape가 자연스러워서 `s` 접두를 붙였다. CSS var 이름은 그대로 숫자 (`-500`) 다. codegen 시 `slotSuffix("s500") → "500"` 으로 strip한다.

#### 절대 규칙 5와의 일관

color-refs.ts는 colors의 키만 읽는다. palette / accent-slots의 값은 import하지 않는다. 빌드 fail이 나지 않는다.

---

## 6. 네이밍 규약

전체 시스템 규칙은 [Naming](../reference/naming.md) 에서 다룬다. Color 시스템 특유의 규칙은 다음과 같다.

| 구분 | 규칙 | 예시 |
|---|---|---|
| Token const | camelCase + `~~Tokens` | `semanticColorTokens`, `interactionColorTokens`, `systemColorTokens`, `fontTokens` |
| Slot const | camelCase + `~~Slots` | `surfaceColorSlots` |
| Profile const | camelCase + `~~Profile` | `accentColorProfile`, `surfaceColorProfile` |
| Set / 배열 | UPPER_SNAKE | `SURFACE_COLORS`, `PALETTE_COLORS`, `ACCENT_SLOTS` |
| 타입 | PascalCase + `~~Colors / ~~Variants / ~~Types / ~~Slots / ~~Keys` | `PaletteColors`, `AccentColors`, `SurfaceColors`, `ColorVariants`, `StatusTypes`, `AccentSlots`, `SystemColorKeys`, `FontKeys` |
| 헬퍼 | `is~~` | `isSurfaceColor` |
| light / dark | `{ light, dark }` 객체 (systemColorTokens, fontTokens 제외 — mode-independent) |

**예외** — `palette` 자체는 suffix가 없다 (그 자체로 토큰의 의미). `accentColorProfile.solid.bg` 처럼 의미 그대로 명명한다.

---

## 7. 빌드 타임 → CSS 출력

`core/styles/theme.css.ts` 의 emit 패스 중 Color 관련 부분이다 (자세한 8 pass는 [Spec § 5.1](../reference/spec.md) 에 있다).

```css
/* Pass 1 — semantic / interaction / system / font (:root + [data-theme=dark]) */
:root {
  --studio-ui-semantic-bg: #faf9f7;          /* + fg, fg-muted, fg-disabled, border, border-strong */
  --studio-ui-interaction-overlay-hover: rgba(40, 30, 20, 0.04);  /* + active, selected, dim */
  --studio-ui-system-border-focus: var(--studio-ui-accent-primary-500);
  --studio-ui-system-disabled-opacity: 0.5;
  --studio-ui-font-sans: 'Pretendard Variable', ...;
  --studio-ui-font-mono: 'JetBrains Mono', ...;
}
[data-theme=dark] { /* semantic + interaction만 다른 값. system / font는 그대로 */ }

/* Pass 2 — accent slot OKLCH literal */
:root {
  --studio-ui-accent-terracotta-500: oklch(0.56 0.165 30);
  --studio-ui-accent-terracotta-canvas: var(--studio-ui-semantic-bg);  /* solid fg */
  --studio-ui-accent-primary-500: var(--studio-ui-accent-terracotta-500);  /* primary alias */
  /* ... 8 colors × 6 slots + canvas + primary alias */
}
[data-theme=dark] { /* 같은 var, 다른 OKLCH literal */ }

/* Pass 3 — surface slot (literal hex) */
:root { --studio-ui-surface-canvas: #faf9f7; /* + subtle, elevated, overlay */ }
[data-theme=dark] { /* literal hex 4 값 */ }

/* Pass 4 — status defaults (:root only) */
:root {
  --studio-ui-status-error-100: var(--studio-ui-accent-rust-100);
  /* 4 status × 6 slot = 24 vars */
}

/* Pass 5 — accent / surface variant classes */
.studio-ui-accent-{color}-solid {
  background-color: var(--studio-ui-accent-{color}-500);
  color: var(--studio-ui-accent-{color}-canvas);
  border-color: transparent;
  border-width: var(--studio-ui-shape-border-width);
  border-style: solid;
}
.studio-ui-is-interactive.studio-ui-accent-{color}-solid:hover {
  background-color: var(--studio-ui-accent-{color}-600);
}

.studio-ui-surface-{level}-solid {
  background-color: var(--studio-ui-surface-{level});
  color: var(--studio-ui-semantic-fg);
  border-color: var(--studio-ui-semantic-border);
}
.studio-ui-is-interactive.studio-ui-surface-{level}-solid:hover {
  background-image: linear-gradient(
    var(--studio-ui-interaction-overlay-hover),
    var(--studio-ui-interaction-overlay-hover)
  );
}

/* Pass 5b — status × variant classes (accent 와 평행 구조, prefix 만 status- 로) */
.studio-ui-color-status-error-tonal {
  background-color: var(--studio-ui-status-error-100);
  color: var(--studio-ui-status-error-700);
  border-color: var(--studio-ui-status-error-200);
}
/* solid · outline · ghost 도 같은 패턴. Provider statusColors 가 var alias 만 바꾸면 모두 반응. */

/* Pass 6 — status modifier (focus ring color 만) */
.studio-ui-status-error:focus-visible {
  --studio-ui-system-border-focus: var(--studio-ui-status-error-500);
}
```

emit 순서가 중요하다. accent / surface base class → status × variant → status modifier 순서. Pass 5b 가 (color × variant) 와 평행 구조 라 cascade 충돌 없음.

---

## 8. Provider 개입

```
isDark         → root.setAttribute("data-theme", "dark")
primaryColor   → --studio-ui-accent-primary-{slot} = var(--studio-ui-accent-{chosen}-{slot})  /* 전 6 slot */
               + --studio-ui-system-border-focus = var(--studio-ui-accent-primary-500)         /* declaring element에서 eager resolve */
statusColors   → --studio-ui-status-{status}-{slot} 부분 override                              /* 지정한 status만 */
```

새 색 정의도, 새 클래스 추가도 하지 않는다. 변수 포인터를 다시 가리키는 일만 한다. `primary` default는 `terracotta` 다 (globals.css에 깔려 있어 Provider 없이도 작동).

**`--studio-ui-system-border-focus` 를 Provider가 함께 재선언하는 이유** — `:root` 에 한 번만 emit된 `--studio-ui-system-border-focus: var(--studio-ui-accent-primary-500)` 은 root 에서 한 번만 resolve된다. 자식 element의 `.studio-ui-status-*:focus-visible` 안에서 `--studio-ui-system-border-focus` 를 다시 declare 하면, focus 시점 element에서 own resolution이 일어나 status 색이 작동한다. Provider가 `documentElement` 의 inline style에 `--studio-ui-system-border-focus` 를 함께 박아 일관성을 유지한다.

---

## 9. Runtime 사용 흐름

```ts
// Component
resolveColorClassnames("primary",    "solid",   "default")  → "studio-ui-accent-primary-solid"
resolveColorClassnames("terracotta", "tonal",   "default")  → "studio-ui-accent-terracotta-tonal"
resolveColorClassnames("primary",    "outline", "error")    → "studio-ui-accent-rust-outline studio-ui-status-error"
resolveColorClassnames("canvas",     "solid",   "default")  → "studio-ui-surface-canvas-solid"

// Browser — CSS var 해석 체인 (slot-shift hover)
.studio-ui-accent-terracotta-solid
  → background: var(--studio-ui-accent-terracotta-500)
                → oklch(0.56 0.165 30)   [light]
                  oklch(0.66 0.158 30)   [dark]
.studio-ui-is-interactive.studio-ui-accent-terracotta-solid:hover
  → background: var(--studio-ui-accent-terracotta-600)
                → 같은 hue, 한 단계 더 진한 OKLCH (chroma 유지)
```

런타임 작업은 클래스 이름 문자열을 고르는 게 전부 다. 색 값 계산도, palette 참조도, 모드 분기도 컴포넌트 코드 안에 들어오지 않는다.

---

## 10. 다른 시스템과의 협업

| 협업 | Color가 노출 | 받는 쪽 |
|---|---|---|
| Focus ring | `--studio-ui-system-border-focus` | Shape, Interaction — `outline-color` 로 사용 |
| Disabled state | `--studio-ui-system-disabled-opacity` | Interaction — disabled / loading 시 적용 |
| Surface hover overlay | `--studio-ui-interaction-overlay-hover` | Interaction — `.studio-ui-is-interactive` 발동 시 `background-image: linear-gradient(overlay, overlay)` |
| Hover OKLCH 보간 | accent slot var (slot-shift로 다른 값 가리킴) | Motion — `motion.state` 시간 동안 OKLCH 색공간 보간 |
| Status focus 색 | `--studio-ui-status-{status}-500` | Interaction — `:focus-visible` 안에서 `--studio-ui-system-border-focus` 를 status 색으로 var override |

협업의 방향은 일방향이다. Color는 다른 시스템 결정을 읽지 않는다. focus ring의 두께·offset은 Shape, hover의 transition 시간은 Motion, hover의 발동 조건은 Interaction이 책임진다.

---

## 11. Brand 11 등장 위치 (primary가 등장하는 곳)

`primary` 는 사용자가 고른 한 색의 alias다. 어디에 등장하는가 가 브랜드 정체성을 만든다. 너무 적으면 무채로 보이고, 너무 많으면 강조 의미가 무너진다. 시스템이 정의하는 공식 등장 위치 11 종이다.

| 위치 | 사용 slot | 역할 |
|---|---|---|
| Button `<color="primary" variant="solid">` | bg=500, hover=600, active=700, fg=canvas | 1차 액션 |
| Focus ring (전 컴포넌트) | `system-border-focus` = primary-500 alias | 키보드 포커스 |
| Nav 항목 active | bg=primary-100, fg=primary-700 | 현재 페이지 |
| Tab trigger active | fg=primary-600, border-bottom=primary-500 | 현재 탭 |
| Chip active | bg=primary-100, fg=primary-700, border=primary-400 | 선택된 필터 |
| Checkbox checked | bg=primary-500, fg=accent-{primary}-canvas | 체크 상태 |
| Switch on | bg=primary-500 | 켜짐 |
| Progress bar fill | bg=primary-500 | 진행 |
| Avatar default bg | bg=primary-500, fg=canvas | 사용자 마커 |
| Spinner | border-top=primary-500, ring=primary-200 | 로딩 |
| 차트 1차 데이터 line | stroke=primary-500 | 주력 시리즈 |

`color="primary"` 를 받는 일반 컴포넌트 (Button, Badge 등) 는 이 표 외에 추가로 primary를 입을 수 있다. 사용자가 명시적으로 brand 강조를 선택했기 때문이다.
