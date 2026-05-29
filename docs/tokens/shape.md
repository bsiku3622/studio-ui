---
title: Tokens / Shape
section: Tokens
status: draft
---

# Tokens / Shape

모든 형태 · 타이포그래피 · 레이아웃 수치의 정본이다. 개념은 [Foundations / Shape](../foundations/shape.md) · [Foundations / Layout](../foundations/layout.md), emit · codegen 은 [Developer Docs / Tokens](/developer-docs/tokens) 가 맡는다.

Shape 는 가장 카탈로그가 두꺼운 도메인이다. 5 단 ShapeSizes ladder 가 중심에 있고, 그 위에 비대칭 radius · 3 단 shadow · atom intrinsic · 9 종 text variant · layout 토큰이 함께 산다. 모든 size 토큰은 rem (base 16px) 이다. px 는 가독성 병기다.

## ShapeSizes ladder

5 단 (`xs · sm · md · lg · xl`) 위에 9 개 축이 얹힌다. 각 축은 자기 *intent* 에 따라 곡선이 정해진다. interaction 은 tight (xs 24 → xl 40, calm smooth), layout 은 loose (rung × 1.5, span × 5). anchor (`md`) 는 컴포넌트 default 라 동결된다.

| axis · intent | bucket | xs | sm | md (anchor) | lg | xl | 용도 |
|---|---|---|---|---|---|---|---|
| `height.interaction` | tight | 24px | 28px | **32px** | 36px | 40px | Button · Field · NavItem chrome · Avatar |
| `height.layout` | loose | 64px | 96px | **144px** | 216px | 320px | Card · Modal · Drawer container |
| `width.layout` | loose | 72px | 108px | **160px** | 240px | 360px | column · narrow container |
| `padding.interaction` | tight | 8px | 10px | **12px** | 16px | 20px | Button · Field · Chip 가로 (chrome) |
| `padding.layout` | loose | 10px | 14px | **20px** | 28px | 40px | block container uniform |
| `gap` | loose | 6px | 10px | **16px** | 24px | 36px | flex · grid 간격 |
| `fontSize` | tight | 11px | 12px | **13px** | 15px | 17px | chrome text (Button · Field · Dropdown) |
| `dot` | tight | 12px | 14px | **16px** | 20px | 24px | Icon · Dot · Spinner · ProgressRing · IconButton |
| `measure` | loose | 448px | 512px | **608px** | 672px | 736px | prose 줄길이 (Box `measure` → max-width) |

`height` 와 `padding` 만 intent 로 split 된다. interaction 의 호흡 (32px chrome) 과 layout 의 호흡 (144px container) 이 같은 ladder 를 공유하면 비례가 무너지기 때문이다. `width` 는 layout intent 만 존재한다. interaction 폭은 컨텐츠가 정한다.

rem 환산: 24px = 1.5rem · 32px = 2rem · 144px = 9rem · 13px = 0.8125rem · 608px = 38rem (약 70ch, body lineHeight 와 함께 잡지 본문 호흡).

TS 경로: `tokens.shapes.{height|width|padding}.{size}.{intent}` · `tokens.shapes.{gap|fontSize|dot|measure}.{size}`.

## Radius — 비대칭 split

interactive chrome 에서는 size 차이가 시각적으로 분간되지 않고, layout surface 에서는 또렷이 보인다. 따라서 radius 는 비대칭으로 split 된다. interaction 은 단일 값, layout 만 3 단 ladder.

| intent · key | 값 | 용도 |
|---|---|---|
| `interaction` | 4px (0.25rem) | 모든 interactive chrome (단일) — Button · Field · Chip · NavItem · Kbd · Code · Checkbox · IconButton · Badge · Menu · Calendar · CommandPalette input |
| `layout.sm` | 6px (0.375rem) | 작은 surface — Tooltip · NotificationCenter |
| `layout.md` (anchor) | 8px (0.5rem) | Card · Modal · Popover · Toast · CodeBlock · FilterPanel |
| `layout.lg` | 10px (0.625rem) | 큰 Marketing card · CommandPalette panel |

Button 만 size 별로 fontWeight ladder 를 추가로 탄다: `xs / sm / md = 500` (medium floor), `lg = 600`, `xl = 700`. 강조 요소라 chrome 이 커질수록 글자가 무거워진다. Field · Dropdown · SearchInput 은 input value 영역이라 weight 변동 없음 (400 고정).

TS 경로: `tokens.shapes.radius.interaction` · `tokens.shapes.radius.layout.{sm|md|lg}`.

## Shadow

3 단. scale 무관이며 컴포넌트가 자기 위계에 맞춰 한 단계만 고른다.

| level | 값 | 용도 |
|---|---|---|
| `sm` | `0 1px 2px rgba(56, 42, 28, 0.05), 0 2px 5px rgba(56, 42, 28, 0.06)` | StatCard 등 card-elev |
| `md` | `0 2px 6px rgba(56, 42, 28, 0.06), 0 8px 18px rgba(56, 42, 28, 0.08)` | hover 떠오름 |
| `lg` | `0 4px 12px rgba(56, 42, 28, 0.08), 0 18px 36px rgba(56, 42, 28, 0.10)` | Modal · Dropdown · 큰 overlay |

TS 경로: `tokens.shapes.shadow.{sm|md|lg}`.

## Constants

override 경로가 없는 고정 시스템 상수다. ladder 와 직교한다.

| 키 | 값 | 이유 |
|---|---|---|
| `borderWidth` | `1px` | hairline 표준 |
| `focusRingWidth` | `2px` | borderWidth × 2 |
| `focusRingOffset` | `2px` | outside-focus outline-offset |
| `iconStrokeWidth` | `2px` | Lucide · Phosphor 표준 |
| `pillRadius` | `999px` | Chip 알약 |
| `overlayBlur` | `2px` | Modal · Drawer backdrop blur |
| `textureCell` | `14px` | surface texture 반복 주기 |

TS 경로: `tokens.shapes.constants.{borderWidth|focusRingWidth|focusRingOffset|iconStrokeWidth|pillRadius|overlayBlur|textureCell}`.

## Atom intrinsic

5 단 ladder 가 맞지 않는 atom 의 고정 수치. 토글의 thumb · radioDot 처럼 컴포넌트 내부 비율로 굳어진 값이 여기 모인다.

| 키 | 값 | 키 | 값 |
|---|---|---|---|
| `checkbox` | 16px (1rem) | `kbdHeight` | 18px (1.125rem) |
| `radio` | 16px (1rem) | `kbdPaddingX` | 5px (0.3125rem) |
| `toggleWidth` | 32px (2rem) | `radioDot` | 8px (0.5rem) |
| `toggleHeight` | 18px (1.125rem) | `progressBarHeight` | 6px (0.375rem) |
| `toggleThumb` | 14px (0.875rem) | `badgePaddingX` | 8px (0.5rem) |
| `spinnerBorderWidth` | 2px (0.125rem) | | |

TS 경로: `tokens.shapes.atom.{name}`.

## Texture

Box 의 `texture` prop 으로 선택하는 surface 배경 패턴 3 종. ink 는 `semantic.border`, 반복 주기는 `textureCell` (14px) 상수다.

| 키 | 형태 |
|---|---|
| `dots` | 점 grid |
| `grid` | 사각 grid |
| `lines` | 가는 가로 줄무늬 |

데코 표면 전용이다. Plot 의 기능 grid 와 다른 자리다.

## Typography

9 variant × `{size, weight, lineHeight, tracking}`. heading tier (`display ~ h4`) 는 `clamp(min, vw, max)` 로 viewport 에 따라 자동 스케일하고, `lead / body / caption / overline` 은 고정값이다.

| variant | size (mobile min ~ desktop max) | weight | lineHeight | tracking | transform |
|---|---|---:|---:|---:|---|
| `display` | `clamp(3rem, 7.5vw, 6.5rem)` · 48~104px | 800 | 1.08 | -0.025em | — |
| `h1` | `clamp(1.5rem, 3vw, 2rem)` · 24~32px | 700 | 1.20 | -0.02em | — |
| `h2` | `clamp(1.125rem, 1.8vw, 1.375rem)` · 18~22px | 700 | 1.30 | -0.015em | — |
| `h3` | `clamp(1rem, 1.4vw, 1.125rem)` · 16~18px | 600 | 1.35 | -0.01em | — |
| `h4` | `clamp(0.875rem, 1.1vw, 0.9375rem)` · 14~15px | 600 | 1.40 | -0.005em | — |
| `lead` | 15px (0.9375rem) | 400 | 1.55 | 0 | — |
| `body` (default) | 13px (0.8125rem) | 400 | 1.55 | 0 | — |
| `caption` | 12px (0.75rem) | 400 | 1.50 | 0 | — |
| `overline` | 11px (0.6875rem) | 600 | 1.50 | 0.08em | uppercase |

clamp min 은 한 단계 작은 variant 의 desktop max 와 같다. mobile 에서도 위계가 무너지지 않는 안전장치다. `display` 만 editorial face (`font.display`) 를 쓰고, "min = 작은 variant max" 연속 규칙도 의도적으로 깬다 (min 48px > h1 max 32px 로, 잡지 표지급 anchor). weight 는 위계와 함께 무거워지고, lineHeight 는 반대로 줄어든다 (body 1.55 → display 1.08).

default fg: `display ~ lead` 와 `body` 는 `semantic.fg`, `caption` 과 `overline` 만 `semantic.fgMuted`.

별도 직교 축 두 종:

| 축 | 키 | 값 | 용도 |
|---|---|---|---|
| `text.weight` | `normal` · `medium` · `semibold` · `bold` | 400 · 500 · 600 · 700 | variant 위에 weight 만 override |
| `text.tracking` | `tight` · `wide` | 0.02em · 0.06em | Badge · Kbd · Table header 라벨 chrome (variant 내장 tracking 과 직교) |

TS 경로: `tokens.text.variant.{variant}.{size|weight|lineHeight|tracking}` · `tokens.text.weight.{key}` · `tokens.text.tracking.{tight|wide}`.

## Layout

레이아웃 토큰은 Box 가 forward 하는 prop 어휘와 직결된다. zIndex tier · width/height 의 intent 키워드 · inset · tilt · chrome 상수 · Section breath 가 한 자리에 모인다.

### zIndex tier

| tier | 값 | 용도 |
|---|---:|---|
| `base` | 0 | 기본 자리 |
| `raised` | 10 | hover/elev |
| `sticky` | 20 | sticky header · TableOfContents |
| `overlay` | 30 | Popover · Tooltip · Dropdown |
| `modal` | 40 | Modal · Drawer · CommandPalette |
| `toast` | 50 | Toast region |

TS 경로: `tokens.layout.z.{base|raised|sticky|overlay|modal|toast}`.

### Width · Height intent

ladder 와 직교한 keyword 자리. Box 의 `width` · `height` · `minWidth` · `maxWidth` · `minHeight` 가 ladder size 또는 intent 키워드를 받는다.

| 키워드 | width | height |
|---|---|---|
| `full` | 100% | 100% |
| `auto` | auto | auto |
| `fit` | fit-content | fit-content |
| `min` | min-content | min-content |
| `max` | max-content | max-content |
| `screen` | 100vw | 100vh |

추가로 `"0"` 키가 모든 width / height 자리에서 사용 가능하다. flex item 의 min-width safety net 용도가 일차적이지만 타입은 전 자리에서 허용한다.

TS 경로: `tokens.layout.widthIntent.{key}` · `tokens.layout.heightIntent.{key}`.

### Inset

position 자리잡기용. `padding.layout` ladder 와 같은 어휘를 재사용한다.

`LAYOUT_INSET_KEYS = ["0", "xs", "sm", "md", "lg", "xl"]`. 값은 `padding.layout` 의 rem 환산 (또는 `"0"` 의 0rem).

### Tilt (rotation)

3 단 크기 × 부호. 데코 배치 (editorial 도판 · 카드 살짝 기울임) 전용.

| 키 | 값 |
|---|---:|
| `xs` · `-xs` | 1deg · −1deg |
| `sm` · `-sm` | 2deg · −2deg |
| `md` · `-md` | 3deg · −3deg |

직접 degree literal 로 들어간다. var indirection 없음.

### Chrome (컴포넌트 내부 전용)

Box 의 prop 으로 노출되지 않는다. 각 컴포넌트가 자기 size 에 맞춰 내부에서 참조한다.

| 키 | 값 | 사용처 |
|---|---|---|
| `appShellHeaderHeight` | 64px (4rem) | AppFrame header row |
| `sidebarWidth` | 240px (15rem) | Sidebar · AppFrame desktop rail |
| `modalMaxWidth` | 600px (37.5rem) | Modal 기본 폭 |
| `docsContentMaxWidth` | 672px (42rem) | Docs prose column |
| `sectionContainerMaxWidth` | 1152px (72rem) | Section inner container |
| `tooltipMaxWidth` | 320px (20rem) | Tooltip 최대 폭 |

TS 경로: `tokens.layout.chrome.{key}`.

### Section breath

`Section` 템플릿 전용. Marketing / Landing 의 한 호흡 자리이며 64px padding + 64px gap. Box 의 어떤 prop 으로도 노출되지 않는다.

| 키 | 값 |
|---|---|
| `padding` | 64px (4rem) |
| `gap` | 64px (4rem) |

TS 경로: `tokens.layout.section.{padding|gap}`.

### Breakpoints

3 단. mobile 은 base 이며 min-width 가 없다.

| 키 | min-width | 클래스 prefix |
|---|---|---|
| `mobile` | — (base) | — |
| `tablet` | 768px | `tablet-` |
| `desktop` | 1280px | `desktop-` |

`ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>`. 모든 Box-level layout prop 과 Primitive 의 display-mode prop (`align · justify · wrap` · `columns · rows · rowGap · columnGap`) 이 이 타입을 받는다.

## How to use

```ts
tokens.shapes.height.md.interaction  // "var(--studio-ui-shape-height-md-interaction)"
tokens.shapes.radius.interaction     // 단일
tokens.shapes.radius.layout.md       // 3 단
tokens.shapes.shadow.sm
tokens.text.variant.body.size
tokens.layout.z.modal
tokens.layout.chrome.sidebarWidth
```

대부분의 컴포넌트는 raw 토큰을 손에 쥘 일이 없다. `<Button size="md">` · `<Card radius="md">` · `<Box width="lg">` 가 위 표의 자리를 알아서 채운다.

## Next

- [Foundations / Shape](../foundations/shape.md) · [Foundations / Layout](../foundations/layout.md)
- [Developer Docs / Tokens](/developer-docs/tokens)
