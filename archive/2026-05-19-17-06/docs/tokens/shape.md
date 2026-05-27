---
title: Tokens / Shape
section: Tokens
status: draft
---

# Tokens / Shape

모든 형태·타이포그래피·레이아웃 수치의 정본이다. 개념은 [Foundations / Shape](../foundations/shape.md) · [Foundations / Layout](../foundations/layout.md), emit·codegen 은 [Developer Docs](../overview/tour-guide.md) 가 맡는다. 모든 size 토큰은 rem (base 16px) — px 는 가독성용 병기다.

## ShapeSizes ladder

각 5 단 축은 ratio bucket 으로 곡선이 정해진다. loose = rung ×1.5, span ×5. tight = rung ×1.12, span ×1.57. ratio 는 intent 의 함수다 (interaction → tight, layout → loose). anchor(md)는 컴포넌트 default 라 동결.

| axis · intent | bucket | xs | sm | md (anchor) | lg | xl | 용도 |
|---|---|---|---|---|---|---|---|
| `height · interaction` | tight | 26px | 28px | **32px** | 36px | 40px | Button · Field · NavItem chrome · Avatar |
| `height · layout` | loose | 64px | 96px | **144px** | 216px | 320px | Card · Modal · Drawer container |
| `width · layout` | loose | 72px | 108px | **160px** | 240px | 360px | column · narrow container |
| `padding · interaction` | tight | 10px | 11px | **12px** | 13px | 15px | Button · Field · Chip 가로/세로 |
| `padding · layout` | loose | 8px | 12px | **16px** | 24px | 36px | block container uniform |
| `gap` | loose | 8px | 12px | **16px** | 24px | 36px | flex · grid 간격 |
| `fontSize` | tight | 11px | 12px | **13px** | 15px | 17px | chrome text (Button/Field/Dropdown) |
| `dot` | tight | 13px | 14px | **16px** | 18px | 20px | Icon · Dot · Spinner · ProgressRing |
| `measure` | loose | 448px | 512px | **608px** | 672px | 736px | prose 줄길이 (Box `measure` → max-width) |

(rem 환산: 26px=1.625rem, 32px=2rem, 144px=9rem, 13px=0.8125rem 등 — base 16px.)

## Radius — 비대칭 split

interactive chrome 에선 size 차이가 안 보이고 layout surface 에선 보이므로 비대칭으로 split.

| intent · key | 값 | 용도 |
|---|---|---|
| `interaction` | 6px (0.375rem) | 모든 interactive chrome (단일) — Button·Field·Chip·NavItem·Kbd·Code·Checkbox·IconButton·Badge·Menu·Calendar·CommandPalette input |
| `layout.sm` | 10px | 작은 surface (Tooltip · NotificationCenter) |
| `layout.md` | 14px | Card · Modal · Popover · Toast · CodeBlock · FilterPanel ◀ anchor |
| `layout.lg` | 18px | 큰 Marketing card · CommandPalette panel |

Button 만 size 별 fontWeight ladder 를 더 탄다 — xs/sm/md=500(medium floor) · lg=600 · xl=700 (강조 요소라 큰 chrome 일수록 무거운 글자). Field/Dropdown/SearchInput 은 input value 영역이라 weight 변동 없음(400).

## Shadow — 3 levels

scale 무관. 컴포넌트 위계로 한 단계 선택.

| level | 값 | 용도 |
|---|---|---|
| `sm` | `0 2px 4px rgba(0,0,0,0.06)` | StatCard 등 card-elev |
| `md` | `0 4px 8px rgba(0,0,0,0.08)` | hover 떠오름 |
| `lg` | `0 8px 16px rgba(0,0,0,0.10)` | Modal · Dropdown |

## Constants

`:root` 에 한 번 emit, override 경로 없음.

| 키 | 값 | 이유 |
|---|---|---|
| `borderWidth` | 1px | hairline 표준 |
| `focusRingWidth` | 2px | borderWidth × 2 |
| `focusRingOffset` | 2px | outside-focus outline-offset |
| `iconStrokeWidth` | 2px | Lucide·Phosphor 표준 |
| `pillRadius` | 999px | Chip 알약 |
| `overlayBlur` | 2px | Modal·Drawer backdrop blur |
| `textureCell` | 14px | surface texture 반복 주기 |

## Atom intrinsic

5 단 ladder 가 안 맞는 atom 의 고정값.

| 키 | 값 | | 키 | 값 |
|---|---|---|---|---|
| `checkbox` | 16px | | `kbdHeight` | 18px |
| `radio` | 16px | | `kbdPaddingX` | 5px |
| `toggleWidth` | 32px | | `radioDot` | 8px |
| `toggleHeight` | 18px | | `progressBarHeight` | 6px |
| `toggleThumb` | 14px | | `badgePaddingX` | 8px |
| `spinnerBorderWidth` | 2px | | | |

## Typography

9 variant × 4 속성. heading-tier(display~h4)는 clamp, lead/body/caption/overline 은 fixed.

| variant | size (desktop max · mobile min) | weight | lineHeight | tracking | transform |
|---|---|---:|---:|---:|---|
| `display` | `clamp(3rem, 9vw, 7rem)` · 48–112px | 900 | 1.15 | -0.02em | — |
| `h1` | `clamp(1.75rem, 4vw, 2.75rem)` · 28–44px | 700 | 1.14 | -0.015em | — |
| `h2` | `clamp(1.25rem, 2.5vw, 1.5rem)` · 20–24px | 700 | 1.3 | -0.015em | — |
| `h3` | `clamp(1.125rem, 2vw, 1.25rem)` · 18–20px | 700 | 1.3 | -0.015em | — |
| `h4` | `clamp(1rem, 1.5vw, 1.125rem)` · 16–18px | 700 | 1.35 | -0.01em | — |
| `lead` | 16px | 400 | 1.6 | 0 | — |
| `body` | 14px ◀ default | 500 | 1.5 | 0 | — |
| `caption` | 13px | 500 | 1.5 | 0 | — |
| `overline` | 11px | 600 | 1.5 | 0.08em | uppercase |

clamp min = 한 단계 작은 variant 의 desktop max (mobile 위계 안전장치). `display` 만 editorial face 이고, "min = 작은 variant max" 연속 규칙도 의도적으로 깬다(min 48px > h1 max 44px — 잡지 표지급 anchor). weight 는 위계와 함께 무거워지고, lineHeight 는 반대(body 1.5 → display 1.15). default fg: display~lead/body=`fg`, caption·overline=`fgMuted`.

별도 직교 축 — **weight** `{normal:400, medium:500, semibold:600, bold:700}`, **tracking** `{tight:0.02em, wide:0.06em}` (Badge·Kbd·Table header 같은 작은 chrome 라벨용 — variant 내장 tracking 과 직교).

## Layout

| zIndex tier | 값 | | width·layout | height·layout |
|---|---:|---|---|---|
| `base` | 0 | | xs 72px | xs 64px |
| `raised` | 10 | | sm 108px | sm 96px |
| `sticky` | 20 | | md 160px | md 144px |
| `overlay` | 30 | | lg 240px | lg 216px |
| `modal` | 40 | | xl 360px | xl 320px |
| `toast` | 50 | | | |

tilt: `xs/sm/md` = 1/2/3° (시계), `-xs/-sm/-md` = −1/−2/−3° (반시계).

chrome (컴포넌트 내부 전용 — prop 노출 안 함): `appShellHeaderHeight` 64px · `sidebarWidth` 240px · `modalMaxWidth` 600px · `docsContentMaxWidth` 672px · `sectionContainerMaxWidth` 1152px · `tooltipMaxWidth` 320px. section (Section template 전용): `padding` 96px · `gap` 96px.

inset 값 어휘는 padding ladder 재사용 + `"0"`. breakpoint: mobile <768px(base) · tablet 768~1279 · desktop ≥1280.

## How to use

```ts
tokens.shapes.height.md.interaction  // "var(--studio-ui-shape-height-md-interaction)"
tokens.shapes.radius.interaction     // 단일
tokens.shapes.radius.layout.md       // 3 단
tokens.shapes.shadow.sm
tokens.text.variant.body.size
```

## Next

- 개념 → [Foundations / Shape](../foundations/shape.md) · [Foundations / Layout](../foundations/layout.md)
- emit·codegen → [Developer Docs / Tokens](../overview/tour-guide.md)
