---
title: Tokens / Color
section: Tokens
status: draft
---

# Tokens / Color

모든 색 값의 정본이다. 색의 의미·역할·dark 모드 inversion 모델은 [Foundations / Color](../foundations/color.md), L0~L3 codegen · vanilla-extract emit 메커니즘은 [Developer Docs / Tokens](/developer-docs/tokens) 가 맡는다.

Color 토큰은 다섯 자리로 나뉜다: semantic · surface · interaction overlay · accent (OKLCH ladder) · status. semantic · surface · interaction · system 은 literal hex/rgba 다. accent 만 OKLCH 로 정의되며, 8 색 × 7 slot × 2 모드 = 112 값을 hand-tune 한다. status 는 accent 의 별칭이다.

## Semantic

literal hex 다. palette 에서 derive 하지 않는다. 6 key × 2 모드. dark `fg` 가 light `bg` 의 색조를 그대로 잇는 inversion 모델이다. Modern Editorial & Quiet Cream 정체성의 warm cream 톤이 양쪽 모드에서 유지된다.

| 키 | light | dark | 용도 |
|---|---|---|---|
| `bg` | `#faf9f7` | `#1a1a1a` | 페이지 · body 배경 |
| `fg` | `#1a1a1a` | `#ede8e0` | 본문 텍스트 |
| `fgMuted` | `#8a8580` | `#9b918a` | placeholder · helper · caption · overline |
| `fgDisabled` | `#bfbab3` | `#4a423c` | disabled 텍스트 |
| `border` | `#e5e1da` | `#2c2c2c` | 일반 border (warm hairline rule) |
| `borderStrong` | `#d8d2c7` | `#3a3a3a` | 강조 border (hover · status) |

TS 경로: `tokens.color.semantic.{bg|fg|fgMuted|fgDisabled|border|borderStrong}`.

## Surface

4 level. canvas 가 가장 바깥, overlay 가 가장 위. 모든 컴포넌트의 `color` prop 에 surface key 를 직접 넣을 수 있다.

| level | light | dark | 용도 |
|---|---|---|---|
| `canvas` | `#faf9f7` | `#1a1a1a` | 페이지 가장 바깥 surface (warm cream) |
| `subtle` | `#f2efea` | `#141414` | recessed (sidebar · table head · section bg) |
| `elevated` | `#ffffff` | `#242424` | raised (Card · Modal · Popover) — cream canvas 위로 white 가 떠오름 |
| `overlay` | `rgba(40, 30, 20, 0.5)` | `rgba(0, 0, 0, 0.7)` | modal 위 dim 막 |

TS 경로: `tokens.color.surface.{canvas|subtle|elevated|overlay}`.

## Interaction overlay

hover · active · selected · dim 상태에서 surface 위에 깔리는 warm rgba 4 종이다. 순흑 · 순백 alpha 를 피해 cream / warm cream undertone 을 보존한다. light 는 warm coffee `(40, 30, 20)`, dark 는 warm cream `(255, 245, 230)` 을 RGB 베이스로 쓴다.

| 키 | light | dark | 발동 |
|---|---|---|---|
| `overlayHover` | `rgba(40, 30, 20, 0.04)` | `rgba(255, 245, 230, 0.04)` | Surface hover (`motion.hover` 80ms) |
| `overlayActive` | `rgba(40, 30, 20, 0.08)` | `rgba(255, 245, 230, 0.08)` | Surface press · active |
| `overlaySelected` | `rgba(40, 30, 20, 0.06)` | `rgba(255, 245, 230, 0.06)` | row · cell · NavItem selected |
| `overlayDim` | `rgba(40, 30, 20, 0.4)` | `rgba(255, 245, 230, 0.4)` | placeholder · 정적 muted |

alpha ladder 는 `hover (0.04) < selected (0.06) < active (0.08) < dim (0.4)`. TS 경로: `tokens.color.interaction.{overlayHover|overlayActive|overlaySelected|overlayDim}`.

## System

mode-independent. 2 키.

| 키 | 값 | 종류 | 용도 |
|---|---|---|---|
| `disabledOpacity` | `0.5` | literal | disabled · loading opacity |
| `borderFocus` | → `accent.primary.500` | path alias | focus ring 색 |

`borderFocus` 는 고정 색이 아니라 primary accent 를 가리키는 alias 다. primary 가 바뀌면 focus ring 도 따라 바뀐다.

TS 경로: `tokens.color.system.{disabledOpacity|borderFocus}`.

## Font

mode-independent. 3 키. `display` 는 editorial face 이며 `Text variant="display"` 한 자리에만 적용된다. `mono` 는 code · Kbd 와 **chrome 라벨**(`overline` variant · table header · TOC · Calendar 요일)에 적용된다 — Modern Editorial 시그니처. `mono` 스택 끝에 Pretendard 가 있어 *한·영 하이브리드* 로 작동한다: 영문 chrome 은 JetBrains Mono, mono 글리프 없는 한글은 Pretendard 로 빠진다. 그 외 본문 텍스트는 sans 를 상속한다 (영문 Bricolage/Pretendard, 한글 Pretendard fallback).

| 키 | 값 |
|---|---|
| `sans` | `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |
| `mono` | `'JetBrains Mono', 'SF Mono', Menlo, Consolas, 'Pretendard Variable', Pretendard, monospace` |
| `display` | `'Bricolage Grotesque', 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |

TS 경로: `tokens.font.{sans|mono|display}`.

## Palette seeds

accent 8 색의 hue 와 max chroma anchor. C500 은 각 색의 perceptual 최대 chroma 이며 slot 500 의 출발점이다.

| color | H | C500 |
|---|---:|---:|
| terracotta | 30 | 0.165 |
| rust | 18 | 0.155 |
| mustard | 75 | 0.140 |
| sage | 130 | 0.110 |
| mauve | 340 | 0.115 |
| teal | 200 | 0.115 |
| sky | 235 | 0.080 |
| stone | 75 | 0.010 |

`AccentColors = PaletteColors | "primary"`. `"primary"` 는 Provider 가 런타임에 다른 색의 별칭으로 재바인딩하는 자리다.

## Accent OKLCH

8 색 × 7 slot × 2 모드. slot 은 `100 · 200 · 300 · 400 · 500 · 600 · 700`. `300` 은 `tonal` variant 의 border 전용 칸으로, 200 과 400 사이 hand-tune 값이다. 각 색은 추가로 `canvas` 별칭을 가지며 `var(--studio-ui-semantic-bg)` 로 푼다.

### Hue (mode 공통)

palette seeds 표의 H 와 동일. 모드가 바뀌어도 hue 는 고정된다.

### Light mode — L · C (slot 100~700)

| color | 100 | 200 | 300 | 400 | 500 | 600 | 700 |
|---|---|---|---|---|---|---|---|
| terracotta | 0.95 0.022 | 0.90 0.045 | 0.81 0.082 | 0.72 0.118 | **0.56 0.165** | 0.46 0.158 | 0.36 0.130 |
| rust | 0.95 0.022 | 0.90 0.045 | 0.80 0.080 | 0.70 0.115 | **0.54 0.155** | 0.44 0.150 | 0.34 0.125 |
| mustard | 0.96 0.024 | 0.92 0.048 | 0.85 0.079 | 0.78 0.110 | **0.66 0.140** | 0.54 0.135 | 0.40 0.115 |
| sage | 0.95 0.020 | 0.91 0.040 | 0.825 0.063 | 0.74 0.085 | **0.60 0.110** | 0.48 0.105 | 0.36 0.085 |
| mauve | 0.95 0.022 | 0.91 0.045 | 0.825 0.068 | 0.74 0.090 | **0.62 0.115** | 0.50 0.110 | 0.38 0.090 |
| teal | 0.95 0.022 | 0.91 0.045 | 0.815 0.068 | 0.72 0.090 | **0.56 0.115** | 0.44 0.110 | 0.32 0.088 |
| sky | 0.95 0.018 | 0.91 0.035 | 0.825 0.048 | 0.74 0.060 | **0.60 0.080** | 0.48 0.078 | 0.36 0.063 |
| stone | 0.94 0.006 | 0.88 0.008 | 0.79 0.009 | 0.70 0.010 | **0.55 0.010** | 0.42 0.010 | 0.28 0.008 |

slot 500 의 L 은 색마다 다르다 (mustard 0.66, stone 0.55). 단일 generator 로 균질화할 수 없으므로 perceptual lightness 를 색마다 hand-tune 한다. 이것이 cream 정체성의 핵심 결정이다.

### Dark mode — 도출 식

dark 의 L 은 *모드 공통* 이다. 슬롯 N 의 lightness 는 색과 무관하게 같다. C 는 light 값을 슬롯별 비율로 곱한다 (round-3).

| slot | dark L | dark C ratio |
|---|---:|---:|
| 100 | 0.28 | × 1.82 |
| 200 | 0.38 | × 1.51 |
| 300 | 0.43 | × 1.305 |
| 400 | 0.48 | × 1.10 |
| 500 | 0.66 | × 0.96 |
| 600 | 0.78 | × 0.79 |
| 700 | 0.90 | × 0.46 |

예: terracotta dark 500 은 `L = 0.66`, `C = 0.165 × 0.96 = 0.158` → `oklch(0.66 0.158 30)`. 같은 식이 8 색에 적용되어 112 값이 자동으로 일관성을 갖는다.

### Variant profile

5 variant × accent (`solid · tonal · plain · outline · ghost`). 각 자리는 slot 번호 또는 surface var 로 푼다.

| variant | bg | bgHover | bgActive | fg | border |
|---|---|---|---|---|---|
| `solid` | 500 | 600 | 700 | `accent-{color}-canvas` | transparent |
| `tonal` | 100 | 200 | 200 | 600 | 300 |
| `plain` | 100 | 200 | 200 | 600 | transparent |
| `outline` | transparent | 100 | 100 | 600 | 400 |
| `ghost` | transparent | 100 | 100 | 600 | transparent |

surface scope 는 `solid · outline · ghost` 만 받는다. surface level 에는 `tonal · plain` 의 의미가 없다. surface variant 는 bg 가 `surface-{level}` 또는 transparent 로, fg/border 는 semantic 토큰으로 푼다.

TS 경로: `tokens.color.accent.{color}.s100` ~ `s700` 와 `tokens.color.accent.{color}.canvas`. TS object key 는 식별자로 읽히게 `s` prefix 를 붙이지만, CSS var 이름은 그대로 숫자 (`--studio-ui-accent-terracotta-500`).

## Status

5 종 (`default · error · warning · success · info`). `default` 는 색 변조 없음이다. accent 그대로 흐른다. 나머지 4 종은 accent 의 별칭이다.

| status | accent | 의미 |
|---|---|---|
| `error` | `rust` | 더 진한 빨강 — terracotta 와 의도적 분리 |
| `warning` | `mustard` | 황토 |
| `success` | `sage` | 흙냄새 나는 녹 |
| `info` | `sky` | 차가운 슬레이트 — primary 와 의도적 분리 |

status 도 7 slot ladder 를 공유한다 (`canvas` 별칭은 없음). `StudioUIProvider` 의 `statusColors` prop 으로 매핑을 앱 단위로 재정의할 수 있다.

TS 경로: `tokens.color.status.{error|warning|success|info}.s100` ~ `s700`.

## How to use

```ts
tokens.color.semantic.fg            // "var(--studio-ui-semantic-fg)"
tokens.color.surface.elevated       // "var(--studio-ui-surface-elevated)"
tokens.color.accent.primary.s500    // "var(--studio-ui-accent-primary-500)"
tokens.color.status.error.s400      // "var(--studio-ui-status-error-400)"
```

`color` prop 으로 surface · accent 키를 직접 넘기는 컴포넌트는 raw 토큰을 손에 쥘 일이 없다. `<Button color="primary" variant="solid">` 가 위 표의 자리를 알아서 채운다.

## Next

- [Foundations / Color](../foundations/color.md)
- [Developer Docs / Tokens](/developer-docs/tokens)
