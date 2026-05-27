---
title: Tokens / Color
section: Tokens
status: draft
---

# Tokens / Color

모든 색 값의 정본이다. 개념·의미는 [Foundations / Color](../foundations/color.md), L0~L3 codegen·emit 은 [Developer Docs / Tokens](../overview/tour-guide.md) 가 맡는다.

## Semantic

literal hex 다. palette 에서 derive 하지 않는다. 6 키 × 2 mode. dark bg 는 light fg(`#1a1a1a`) 그대로인 inversion 모델이다.

| 키 | light | dark | 용도 |
|---|---|---|---|
| `bg` | `#faf9f7` | `#1a1a1a` | 페이지·body 배경 |
| `fg` | `#1a1a1a` | `#ede8e0` | 본문 텍스트 (dark 에서도 warm cream) |
| `fgMuted` | `#8a8580` | `#9b918a` | placeholder · helper · caption · overline |
| `fgDisabled` | `#bfbab3` | `#4a423c` | disabled 텍스트 |
| `border` | `#e5e1da` | `#2c2c2c` | 일반 border |
| `borderStrong` | `#cfcabf` | `#3a3a3a` | 강조 border (hover · status) |

## Surface

| Level | light | dark | 용도 |
|---|---|---|---|
| `canvas` | `#faf9f7` | `#1a1a1a` | 가장 바깥 |
| `subtle` | `#f2efea` | `#141414` | recessed (sidebar · table head) |
| `elevated` | `#fdfcfa` | `#242424` | raised (card · modal) |
| `overlay` | `rgba(40,30,20,0.5)` | `rgba(0,0,0,0.7)` | modal 위 반투명 |

## Interaction overlay

warm rgba 다. 순흑·순백 alpha 를 회피해 cream/warm cream 정체성을 보존한다.

| 키 | light | dark | 발동 |
|---|---|---|---|
| `overlayHover` | `rgba(40,30,20,0.04)` | `rgba(255,245,230,0.04)` | Surface hover (`motion.hover` 80ms) |
| `overlayActive` | `rgba(40,30,20,0.08)` | `rgba(255,245,230,0.08)` | Surface active |
| `overlaySelected` | `rgba(40,30,20,0.06)` | `rgba(255,245,230,0.06)` | row·cell selected |
| `overlayDim` | `rgba(40,30,20,0.4)` | `rgba(255,245,230,0.4)` | placeholder · 정적 muted |

light `(40,30,20)` 은 warm coffee undertone, dark `(255,245,230)` 은 warm cream undertone. alpha ladder 는 hover < selected < active < dim.

## System

mode-independent.

| 키 | 값 | 종류 | 용도 |
|---|---|---|---|
| `disabledOpacity` | `0.5` | literal | disabled · loading opacity |
| `borderFocus` | → `accent.primary.500` | path alias | focus ring 색 |

`borderFocus` 는 `["accent","primary","500"]` path 배열로 정의되고 codegen 이 `var(--studio-ui-accent-primary-500)` 으로 푼다 (CSS var literal 을 값 파일에 두지 않는다 — 절대 규칙 1).

## Font

mode-independent.

| 키 | 값 |
|---|---|
| `sans` | `'Pretendard Variable', Pretendard, -apple-system, …, sans-serif` |
| `mono` | `'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace` |
| `display` | `'Bricolage Grotesque', 'Pretendard Variable', …, sans-serif` |

`display` 는 editorial face — `display` variant 한 자리만 적용한다. h1 이하·로고성 제목은 sans. 영문은 Bricolage, 한글은 글리프 부재로 Pretendard 자동 fallback.

## Accent OKLCH

8 색 × 7 slot × 2 mode = 112 값. cream-tuned. `300` 은 `tonal.border` 전용 칸 (색별 200↔400 국소 중점).

### Hue (mode 공통)

| color | H | | color | H |
|---|---:|---|---|---:|
| terracotta | 30 | | mauve | 340 |
| rust | 18 | | teal | 200 |
| mustard | 75 | | sky | 235 |
| sage | 130 | | stone | 75 |

### Light mode — L · C (slot 100/200/300/400/500/600/700)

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

slot 500 의 L 이 색마다 다르다 (mustard 0.66, stone 0.55). 단일 generator 로 균질화가 불가능해 perceptual lightness 를 색마다 hand-tune 한다 — 이것이 cream 정체성의 핵심 결정이다.

### Dark mode — 도출 식

mode 공통 L (slot 고정): 100=0.28 · 200=0.38 · 300=0.43 · 400=0.48 · 500=0.66 · 600=0.78 · 700=0.90.
C 는 light 대비 비율: 100=×1.82 · 200=×1.51 · 300=×1.305 · 400=×1.10 · 500=×0.96 · 600=×0.79 · 700=×0.46.

빌드 시 `buildDarkLC()` 가 light LC × ratio 를 계산해 round-3 한다. 예 — terracotta dark 500: L=0.66, C=0.165×0.96=0.158 → `oklch(0.66 0.158 30)`. 같은 식을 8 색에 적용해 112 값이 자동으로 일관성을 갖는다.

## Status mapping

| status | accent | 의미 |
|---|---|---|
| `error` | `rust` | 더 진한 빨강 |
| `warning` | `mustard` | 황토 |
| `success` | `sage` | 흙냄새 나는 녹 |
| `info` | `sky` | 차가운 슬레이트 — primary 와 의도적으로 분리 |

## How to use

```ts
tokens.color.semantic.fg            // "var(--studio-ui-semantic-fg)"
tokens.color.surface.elevated       // "var(--studio-ui-surface-elevated)"
tokens.color.accent.primary.s500    // "var(--studio-ui-accent-primary-500)"
tokens.color.status.error.s400      // "var(--studio-ui-status-error-400)"
```

## Next

- 개념·의미 → [Foundations / Color](../foundations/color.md)
- emit·codegen → [Developer Docs / Tokens](../overview/tour-guide.md)
