# Shape System

> **거주 패키지**: `@studio-ui/web`. medium-specific 이다 (screen — 30cm 시야의 web 에 튜닝된 ladder).
>
> 다른 medium (PPT/projector 의 3~5m 시야 등) 은 자기 shape 를 갖는다. 자세히는 [Theory § 3](../theory.md).

## 1. Overview

Shape System 은 컴포넌트가 화면에서 차지하는 모든 형태 값 을 단독으로 책임진다. 모서리 둥글기, 그림자 깊이, 안쪽 여백, 자식 사이 간격, interactive 표준 높이, container 크기, chrome text 의 크기, 작은 시각 요소 (Icon·Dot·Spinner) 크기, 글자의 시각 속성, 전역 기하 상수, atom intrinsic — 이 모두가 한 시스템 안에 있다.

색 결정 (border 색은 Color), 시간 (transition 은 Motion), boolean 상태 (disabled 는 Interaction) 는 하지 않는다. Shape 는 "얼마나 둥글게, 얼마나 크게, 얼마나 두껍게" 만 답한다.

**왜 web 에 격하됐는가** — shape 값은 시각 거리·스케일에 결정적으로 의존한다. web body 13px ↔ PPT body 32px 처럼 medium 마다 자릿수가 다르다. core (medium-agnostic) 가 shape 값을 들면 다른 medium 패키지가 못 쓰게 되어 정직성이 깨진다.

VALUES 는 `web/src/tokens/shapes.ts` · `text.ts` 에 산다 (`-values` 접미사 폐기 — `tokens/` 디렉토리 자체가 정의 위치를 뜻함).

---

## 2. ratio bucket — ladder 곡선의 단일 출처

5 단 ladder (`xs`·`sm`·`md`·`lg`·`xl`) 를 갖는 축은 *둘 중 하나* 의 곡선만 쓴다. "지 알아서 값 갖는 자리" 를 최소화하기 위함이다.

| bucket | rung 당 | xs→xl span | 성격 |
|---|---|---|---|
| **loose** | ×1.5 | ×5 | 극단이 실제로 쓰이는 축 — 컨테이너·간격은 진짜 크게 변한다 |
| **tight** | ×1.12 | ×1.57 | 5 단이 미세 위계인 축 — chrome 은 차분하게 변한다 |
| **standalone** | hand-set | — | ratio 안 맞아 자기 값 (shadow) |

**ratio 는 intent 의 함수다** — `interaction` intent → tight, `layout` intent → loose. intent split 있는 축 (height·width·padding) 은 intent 가 bucket 을 자동 결정한다. flat 축은 성격으로 배정 (fontSize·dot = chrome → tight, gap = 큰 변동 → loose).

anchor (md) 는 컴포넌트 default 이며 동결한다 (height.interaction.md=32 = Button 등). layout-size 축 (height·width 의 layout) 은 컴포넌트 default 가 없어 endpoint-driven (xs·xl 을 잡고 ratio 가 중간을 채움).

---

## 3. 축 구조

### 3.1 intent split 축 — `axis.size.intent`

| 축 | interaction (tight) | layout (loose) |
|---|---|---|
| `height` | chrome 높이 (Button·Field·NavItem·Avatar) | container 높이 (Card·Modal·Drawer) |
| `width` | — (interaction width 자리 시스템에 없음. Button 폭은 content-driven) | column · narrow container |
| `padding` | interactive 가로/세로 (paddingX===paddingY) | block container uniform padding |

`tokens.shapes.height.md.interaction` · `tokens.shapes.padding.lg.layout` 처럼 *두번째 자리가 size, 세번째가 intent*.

### 3.2 flat 축 — `axis.size`

| 축 | bucket | 무엇 |
|---|---|---|
| `gap` | loose | flex·grid 간격 (icon+label 8 ↔ navbar 36) |
| `fontSize` | tight | chrome text — Button·Field·Dropdown 내부 글자 (text variant 와 직교) |
| `dot` | tight | 작은 시각 요소 — Icon·Dot·Spinner·ProgressRing·IconButton 공용 |
| `measure` | loose | prose 줄길이 (readable line-length). Box `measure` prop → max-width. width ladder(컴포넌트 폭)·layout intent 와 직교 — "한 호흡에 읽히는 줄" 의 절대값. Marketing hero 가 단계를 변주해도 토큰 안에서 |

### 3.3 비대칭 축 — `radius`

radius 는 size 비례가 *interaction 에선 안 보이고 layout 에선 보인다* — 그래서 비대칭 split.

| | 형태 | 값 |
|---|---|---|
| `radius.interaction` | **단일** | 6px. chrome radius 범위 (4~8px) 는 size 별 차이가 시각적으로 거의 안 보임 → ladder 제거 (최소 선택). Button·Field·Chip·NavItem·Kbd·Code·Checkbox·IconButton·Badge·Menu·Calendar·CommandPalette input. |
| `radius.layout` | **3 단** (sm/md/lg) | 10/14/18px. 큰 surface 일수록 radius 가 커야 "한 호흡" 곡선 유지. Tooltip(sm)·Card/Modal/Popover/Toast/CodeBlock/FilterPanel(md)·CommandPalette panel(lg). |

`SHAPE_RADIUS = { interaction: "0.375rem", layout: { sm, md, lg } }` — mixed tree. `walkValues`/`buildVarTree` 가 string leaf + nested 를 자동 처리해 `--studio-ui-shape-radius-interaction` · `--studio-ui-shape-radius-layout-{sm,md,lg}` emit.

Box `radius` prop 의 backing 은 `radius.layout` (Box 는 layout primitive — `RadiusLayoutSize` = sm/md/lg). interactive 컴포넌트는 자기 css.ts 에서 `tokens.shapes.radius.interaction` 직접 호출.

### 3.4 standalone — shadow

scale 무관 3 levels.

```ts
SHADOW_LEVELS = ["sm", "md", "lg"];
SHADOW_VALUES = {
  sm: "0 2px 4px rgba(0,0,0,0.06)",   // card-elev
  md: "0 4px 8px rgba(0,0,0,0.08)",   // hover 떠오름
  lg: "0 8px 16px rgba(0,0,0,0.10)",  // Modal·Dropdown
};
```

Box `shadow="sm"` → `.studio-ui-shape-shadow-sm { box-shadow: var(...) }`.

### 3.4b standalone — texture (surface facet)

배경 패턴. shadow 와 같은 standalone 자리 (ratio 무관, scale 무관). ink =
`semantic.border`, stroke = `borderWidth`, 반복 주기 = `textureCell` 상수 — 전부
토큰이라 소비자는 prop 만, inline 매직넘버 0.

```ts
TEXTURE_TYPES = ["dots", "grid", "lines"];
//  dots  — 점 격자 (radial-gradient)
//  grid  — 완전 격자 (가로+세로 linear-gradient)
//  lines — 가로 괘선 (editorial ruled)
```

Box `texture="dots"` → vanilla-extract `textureVariant.dots`
(`background-image` + `background-size: var(--studio-ui-shape-texture-cell)`).
용례: preview stage · 빈 캔버스 · spec 타일 backdrop. 주의 — `Plot` 등은 *기능적
tick grid* 를 자체 SVG 로 그리므로 데코 texture 와 겹치지 않게 비-grid 표면에만.

### 3.5 Constants — 전역 1D

| 키 | 값 | 용도 |
|---|---|---|
| `borderWidth` | `1px` | hairline 표준 |
| `focusRingWidth` | `2px` | borderWidth × 2 |
| `focusRingOffset` | `2px` | outside-focus (Checkbox·Switch·Chip·NavItem) outline-offset |
| `iconStrokeWidth` | `2px` | Lucide·Phosphor 표준 |
| `pillRadius` | `999px` | Chip 알약 |
| `overlayBlur` | `2px` | Modal·Drawer backdrop-filter blur |

`:root` 에 한 번 emit. override 경로 없음.

### 3.6 Atom intrinsic — 임시 자리

5 단 ladder 가 안 맞는 atom 의 1D 고정값 (`ATOM_INTRINSIC`). 시각 parity 보존을 위해 유지 — *향후 ladder 흡수 시도 → 안 되면 atom 재디자인* 으로 정리할 자리다. checkbox·radio·toggle{Width,Height,Thumb}·kbd{Height,PaddingX}·radioDot·progressBarHeight·badgePaddingX·spinnerBorderWidth.

### 3.7 자기 ladder 없는 atom — Avatar · Dot

자기 토큰 ladder 가 없다. 기존 축을 그대로 쓴다 (standalone 자리 최소화).

- **Avatar** — `height.interaction` (5 단, 26~40px). `size` prop = `ShapeSizes`, default md. 폰트는 text variant 매핑.
- **Dot** — `dot` axis (5 단, 13~20px). `size` prop = `ShapeSizes`, default md.

---

## 4. Typography (Text)

글자의 시각 속성. `text.ts` 가 단일 출처. 3 축으로 구성된다.

### 4.1 variant 축 — 8 단 컨텐츠 위계

`TextVariants = display | h1 | h2 | h3 | h4 | lead | body | caption | overline` (9 단). `lead` = body(14px) 보다 한 단 큰 16px *읽기 paragraph* — 마케팅/랜딩 intro·Masthead 보조문 자리 (h4 와 크기 겹쳐도 역할 분리: lead 가벼운 본문 / h4 작은 heading).

`TEXT_VARIANT_BASE` 가 variant 별 `{size, weight, lineHeight, tracking}` 을 묶는다. `TEXT_VARIANT_RESPONSIVE` 는 viewport override 가 필요한 variant 만 적는다 (body: tablet+ 13px). CSS var 를 만들지 않고 theme.css.ts 가 variant class 안에 `@media` 로 직접 emit.

Heading variants (display~h4) 의 size 는 `clamp(min, vw, max)` — viewport-aware. desktop fixed = clamp max, mobile fixed = clamp min (한 단계 작은 variant size). 위계는 모든 viewport 에서 유지. Body/caption/overline 은 fixed (본문 가독성은 viewport 무관).

### 4.2 weight 축 — fontWeight

`TEXT_WEIGHT = { normal:400, medium:500, semibold:600, bold:700 }`. variant 내장 weight 와 직교 — Text 의 `weight` prop 이 이 축에서 골라 default 를 override. `tokens.text.weight.bold`. (이전 컴포넌트 hardcode 매핑 제거.)

Text 색 override 는 두 자리 — `muted` (fg→fgMuted) 와 `color?: AccentColors` (accent slot 500). 둘은 직교하나 동시 지정 시 `color` 가 이긴다. `color` 는 Link 의 accent 색과 같은 패턴(`Text.css.ts` styleVariants), editorial 거대 display 안의 한 절(예: 한글 절)을 primary 로 찍는 자리. variant 기본색을 override.

### 4.3 tracking 축 — chrome 라벨 letterSpacing

`TEXT_TRACKING = { tight: 0.02em, wide: 0.06em }`. variant 내장 tracking (컨텐츠 위계) 과 직교 — Badge·Kbd·Table header 같은 *작은 chrome 라벨* 자리. `tokens.text.tracking.tight`.

### 4.4 부속

- `TEXT_TRANSFORM` — overline 만 `uppercase`. var emit 안 함, class 에 직접.
- `TEXT_DEFAULT_FG` — caption·overline 만 `fgMuted` (label·부연). `.studio-ui-text-muted` modifier 로 override.

### 4.5 Heading 흡수 — `Text` 단일 컴포넌트

`<Heading>` 은 폐기됐다. `<Text>` 가 9 variant 를 단일 어휘로 가짐. 시각 위계 (`variant`) ⟂ 의미 태그 (`as` — span·p·label·div·h1~h6). variant 별 default tag 매핑 (display→h2, h1→h1, … body→span). `level` prop 폐기 — `as` 가 흡수.

`tokens.text.variant.h1.size` · `tokens.text.weight.bold` · `tokens.text.tracking.tight` 의 3 자리. (`text.{variant}` flat 구조에서 `text.variant.{name}` 으로 segment 추가 — tracking·weight 와 평행 분리.)

---

## 5. TS 참조 · 빌드 → 런타임

| 자리 | const · 타입 |
|---|---|
| ladder 키 | `SHAPE_SIZES`, `ShapeSizes` (xs~xl) |
| intent | `SHAPE_INTENTS`, `ShapeIntent` (interaction·layout) |
| 전체 값 | `SHAPE_VALUES` (height·width·padding·gap·fontSize·dot·radius·measure) |
| radius layout 단 | `RADIUS_LAYOUT_SIZES`, `RadiusLayoutSize` (sm·md·lg) |
| shadow | `SHADOW_VALUES`, `SHADOW_LEVELS`, `ShadowLevels` |
| constants | `SHAPE_CONSTANTS` |
| atom | `ATOM_INTRINSIC` |
| text | `TEXT_VARIANT_BASE`, `TEXT_VARIANT_RESPONSIVE`, `TEXT_WEIGHT`, `TEXT_TRACKING`, `TEXT_TRANSFORM`, `TEXT_DEFAULT_FG`, `TextVariants`, `TextWeight`, `TextTracking` |
| override prop | `SHAPE_OVERRIDE_KEYS`, `ShapeOverrideKeys` (padding·paddingX·paddingY·radius·gap — 5 종) |
| resolver | `resolveShapeClass`, `resolveTextClass` |

```
[VALUES — shapes.ts · text.ts]
   │  (walkValues + pathToCssVar)        (buildVarTree)
   ├─→ web/styles/theme.css.ts            └─→ tokens.ts
   │     └─ :root vars + helper classes        tokens.shapes.height.md.interaction
   │        .studio-ui-shape-{padding,...}-{size}   = "var(--studio-ui-shape-height-md-interaction)"
   │        .studio-ui-shape-shadow-{level}         tokens.shapes.radius.interaction
   │        .studio-ui-text-{variant} (+@media)     tokens.text.variant.body.size
   ▼
 Component: resolveShapeClass()/resolveTextClass()
 atom .css.ts: tokens.shapes.* / tokens.text.* 직접 참조 (raw var() 작성 여지 없음)
```

같은 path 규칙을 두 자리가 공유하므로 이름 동기화 부담 0. 런타임은 element 에 클래스만 부착, 형태값 계산 안 함.

### Box override 비대칭 — 7+ 축 vs 5 prop

Box 가 prop 으로 노출하는 건 `padding`·`paddingX`·`paddingY`·`radius`·`gap` 5 종. 최소 선택 원칙. backing 의 intent:

- `padding` (uniform) → `padding.{size}.layout` (Box 는 layout primitive)
- `paddingX`/`paddingY` → `padding.{size}.interaction`
- `radius` → `radius.layout.{size}` (sm/md/lg)
- `gap` → `gap.{size}`

`height`·`width`·`fontSize`·`dot`·`shadow` 는 빠짐 — 컴포넌트 위계 정체성이거나 시스템 내부값이라 컴포넌트가 자기 size 로 결정. (`shadow` 는 Box prop 이지만 ladder 가 아닌 3 level 선택.)

### Width / Height intent

컨테이너의 *intent* (full·auto·fit·min·max·screen) 와 *ladder 절대값* 의 prop 노출은 [Layout System](./layout.md) 소관. ladder 절대값 자체는 shape (`height.{size}.layout`·`width.{size}.layout`) 에 살고 Layout 의 width/height prop 이 이를 가리킨다 — 값은 shape, prop responsibility 는 Layout.

수치 전체는 [Values § 4](../reference/values.md).

---

## 6. 네이밍 규약

[Naming](../reference/naming.md) 안에 들어간다. Shape 특유 규칙:

| 구분 | 규칙 | 예시 |
|---|---|---|
| VALUES const | UPPER_SNAKE + `_VALUES` | `SHAPE_VALUES`, `SHADOW_VALUES`, `TEXT_VARIANT_BASE` |
| Constants | UPPER_SNAKE 단수 | `SHAPE_CONSTANTS`, `ATOM_INTRINSIC` |
| 상수 배열 | UPPER_SNAKE | `SHAPE_SIZES`, `SHADOW_LEVELS`, `RADIUS_LAYOUT_SIZES` |
| 타입 | PascalCase | `ShapeSizes`, `ShapeIntent`, `RadiusLayoutSize`, `TextVariants` |
| Resolver | `resolve~Class()` | `resolveShapeClass`, `resolveTextClass` |
| CSS class | kebab + `studio-ui-` | `.studio-ui-shape-gap-sm`, `.studio-ui-text-body` |
| CSS var | kebab + `--studio-ui-` | `--studio-ui-shape-height-md-interaction`, `--studio-ui-shape-radius-layout-md` |

---

## 7. 컴포넌트 단위 size — vocabulary

5 단 ladder 는 *각 컴포넌트가 자기 자연스러운 단계에 default 로 앉는 위계 vocabulary*. App 단위 toggle 아님 (`appScale` prop 폐기). Button=md, Chip=sm, Badge=xs. `<Button size="lg">` 로 다른 단계 선택 가능하나, 한 화면에 같은 카테고리가 다른 size 로 섞이면 일관성이 깨진다.

정밀 조정은 ShapeOverride 5 prop 으로 한 속성만 다른 단계로 덮는다 (`<Card padding="lg" radius="md">`).

---

## 8. 다른 시스템과의 협업

### Focus Ring (Color × Shape)

`outline` + 음수/양수 `outline-offset`. `internal/recipes.ts` 의 `focusRingInside` (border 안쪽 — Button·Field·Tabs) · `focusRingOutside` (2px 띄움 — Checkbox·Switch·Chip·NavItem) 가 한 곳에서 정의, atom .css.ts 가 spread.

| 토큰 | 출처 |
|---|---|
| `--studio-ui-shape-focus-ring-width` (2px) | Shape · Constants |
| `--studio-ui-shape-focus-ring-offset` (2px) | Shape · Constants |
| `--studio-ui-shape-border-width` (1px → offset -1px) | Shape · Constants |
| `--studio-ui-system-border-focus` | Color · system |

variant 무관 같은 위치·두께. layout shift 0.

### 그 외

| 협업 | Shape 노출 | 받는 쪽 |
|---|---|---|
| Disabled | (형태만 — opacity 는 Color `disabledOpacity`) | Interaction |
| Transition target | 모든 var | Motion |
| Layout 값 차용 | `ShapeSizes` (inset), `SHAPE_VALUES.gap`, height/width ladder 절대값 | Layout (값만 빌림, prop 은 별도) |
| Status focus | ring 두께·offset 유지 | Interaction (Color status-500 색만 override) |

Shape 는 Color·Motion 토큰을 읽지 않는다. focus ring 의 `border-focus` 색만 유일한 협업 지점.

---

## 9. 미해결

- **intent naming** — `interaction`/`layout` 은 작업용 가칭. 문서 구조는 [Theory](../theory.md) 까지 현재 상태로 sync 완료 — naming 확정 시 양쪽 재동기화.
- **atom intrinsic 흡수** — radioDot·toggleWidth·spinnerBorderWidth·badgePaddingX 등 점진 흡수 대상.
- **chrome text 묶음 확장** — 현재 fontSize 만. 향후 weight·lineHeight·tracking 까지 chrome text 묶음으로 확장 후보.
