---
title: Color
section: Foundations
status: draft
---

# Color — System

> 거주 패키지 `@studio-ui/core` (medium-agnostic — OKLCH 가 perceptual + brand 정체성이라 medium 무관).

Color 시스템은 컴포넌트가 화면에 칠하는 **모든 색**을 단독으로 책임진다 — 색의 정의(palette), 의미 부여(semantic·accent·surface), 변주(variant·status), 모드 전환(light/dark).

**여기서 다루지 않는 것** — 형태(radius·padding)·시간(transition)·boolean 상태(disabled)는 다른 시스템. 모든 OKLCH/hex/overlay 값 전수표는 [Tokens / Color](../tokens/color.md). L0~L3 codegen·resolver·emit 구현은 [Developer Docs / Architecture · Tokens · Styling](../overview/tour-guide.md). 색이 다른 시스템과 만나는 지점은 하나뿐 — 다른 시스템이 Color 의 토큰을 읽기만 한다.

## The three axes

| 축 | 값 | 의미 |
|---|---|---|
| `color` | `SurfaceColors` · `AccentColors` · `"primary"` | 무슨 색인가 |
| `variant` | `solid · tonal · plain · outline · ghost` | 어떤 강도로 입히는가 (강도 ladder) |
| `status` | `default · error · warning · success · info` | 기능적 상태. default 외엔 색을 status 색으로 교체 |

variant 5 종이 강도 ladder 다 — `solid` 면을 채우고, `tonal` 옅은 톤 + 경계로 부드럽게, `plain` 같은 옅은 톤이되 경계 없이, `outline` 테두리만, `ghost` 글자만. `tonal` 과 `plain` 은 같은 면색이고 차이는 *border 유무* 뿐 — `tonal` 이 outline 있는 버전이다 (Badge·Tag·Chip 의 default 가 `plain`). "강조하되 비명 지르지 않는" 컴포넌트(Alert·Banner·Chip)는 `tonal`/`plain` 의 영역이다. 한 칸이 빠지면 "너무 강함"과 "너무 약함" 두 극단으로 갈라진다.

## Surface and accent

- **Surface** 4 종 (`canvas · subtle · elevated · overlay`) — 배경 면의 깊이. 무채에 가까운 cream/neutral. `tonal` 이 적용되지 않는다. 이미 옅은 톤이 정체성이라 더 옅게 만들 여지가 없다.
- **Accent** 8 색 (`terracotta · rust · mustard · sage · mauve · teal · sky · stone`) + `primary` alias — 채도 있는 강조. 적게, 결정적으로 등장한다.

산문에서 surface 를 level, accent 를 color 로 부르지만 컴포넌트 prop 은 둘 다 `color` 한 prop 으로 받는다 (`<Box color="canvas">` · `<Box color="terracotta">`). 시스템이 자동으로 분기한다.

## Mode switching

light 의 글자색이 dark 의 배경이 되는 inversion 톤이다. light bg `#faf9f7` ↔ dark bg `#1a1a1a`, 글자는 dark 에서도 warm cream 을 유지해 정체성이 글자에 남는다. 인터랙션 overlay 는 순흑/순백 alpha 대신 warm rgba 를 쓴다 — neutral dark 면에서도 인터랙션 순간에 cream 향이 돈다.

> 위 hex 는 개념을 지탱하는 anchor 상수다. 8 색 × slot OKLCH·surface hex·overlay rgba·dark 도출식의 전수는 [Tokens / Color](../tokens/color.md) 가 정본이다. 이 면들이 왜 literal 로 박히고 generator 로 derive 하지 않는지(yellow 는 더 밝아 보여야, neutral chroma 는 거의 0) — 그것이 cream 정체성의 핵심 결정이다.

## Hover: slot-shift, not compositing

Accent 의 hover/active 는 overlay 합성이 아니라 **slot 깊이 한 단계 swap** 이다 (`terracotta-500 → -600`). browser 가 두 OKLCH 사이를 보간해 chroma 가 유지된 더 진한 색을 만든다 — RGB 보간이었다면 끼는 회색이 OKLCH 보간에선 없다. Surface 의 hover 는 다르다 — warm overlay 의 linear-gradient layer 합성이다. 두 hover 의 시간 차이는 [Motion](./motion.md) 이, 발동 조건은 [Interaction](./interaction.md) 이 답한다.

## Status

기본 매핑은 `error→rust · warning→mustard · success→sage · info→sky`. **`info` 가 primary 와 분리된 색**인 것이 핵심 결정이다 — primary 가 어떤 색이든 info 는 늘 sky 의 차가운 톤이라 "안내"와 "brand 강조"가 섞이지 않는다. 사용자는 `<StudioUIProvider statusColors={{ info: 'stone' }}>` 로 override 할 수 있고, status 가 자기 var 를 가지므로 모든 사용처(AlertBanner·StatusIcon·Field error·focus ring)가 일관되게 반응한다. `color` prop 은 status 와 직교한다 — `<Tag color="rust">` 의 rust 는 팔레트 색 자체이지 status=error 가 아니다.

## The primary alias

`primary` 는 사용자가 고른 한 AccentColor 의 alias 다. Provider 의 `primaryColor` 가 `--studio-ui-accent-primary-{slot}` 를 가리키게 한다. brand 정체성은 primary 가 어디에 등장하는가로 만들어진다 — 너무 적으면 무채로 보이고, 너무 많으면 강조 의미가 무너진다 (Button 1 차 액션 · focus ring · nav active · checked · progress · 차트 1 차 라인 등 공식 등장 위치가 정해져 있다).

## Rationale

색을 derive 하지 않고 literal 로 박는 것, overlay 를 warm rgba 로 두는 것, status info 를 primary 와 떼는 것 — 전부 Modern Editorial & Quiet Cream 정체성을 generator 의 평균값이 깎지 않게 하기 위한 결정이다. 정체성의 배경은 [Philosophy](../overview/philosophy.md).

## Next

- 값 전수 → [Tokens / Color](../tokens/color.md)
- 모델에서의 위치 → [Theory](../overview/theory.md)
- hover 시간 · 발동 → [Motion](./motion.md) · [Interaction](./interaction.md)
