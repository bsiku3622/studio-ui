---
title: Color
section: Foundations
status: draft
---

# Color

Color 시스템은 컴포넌트가 화면에 사용하는 모든 색을 정의한다. palette · semantic · accent · surface · variant · status · light/dark 전환까지, 색에 관한 모든 결정이 여기서 한 번에 닫힌다. 다른 시스템은 Color 의 토큰을 읽기만 한다.

패키지는 `studio-ui` 에 있다. OKLCH 는 지각 기반 색 공간이고, brand 정체성은 medium 에 묶이지 않는다. 그래서 Color 는 screen 이든 projector 든 동일한 정의를 공유한다.

## Mental model

Color 는 세 축으로 정의된다. 셋이 직교한다.

| 축 | 값 | 의미 |
|---|---|---|
| `color` | `SurfaceColors` · `AccentColors` · `"primary"` | 어떤 색인가 |
| `variant` | `solid · tonal · plain · outline · ghost` | 어떤 강도로 입히는가 |
| `status` | `default · error · warning · success · info` | 기능적 상태 — default 외에는 색을 status 색으로 교체 |

컴포넌트는 이 셋만 정한다. 같은 `color="terracotta"` 라도 `variant` 가 다르면 면의 강도가 달라지고, `status="error"` 가 붙으면 palette 색이 status 색으로 교체된다.

수치 정본은 [Tokens / Color](../tokens/color.md) 에 있다. 여기서는 anchor 와 작동 방식만 다룬다.

## Surface 와 Accent

색의 출처는 둘로 갈린다.

- **Surface** — 4 자리 (`canvas · subtle · elevated · overlay`). 배경 면의 깊이를 만든다. 무채에 가까운 warm cream/neutral 톤. tonal · plain 은 적용되지 않는다. 이미 옅은 톤이 정체성이라 더 옅게 만들 여지가 없다.
- **Accent** — 8 색 (`terracotta · rust · mustard · sage · mauve · teal · sky · stone`) + `primary` alias. 채도 있는 강조 색. 적게, 결정적으로 등장한다.

산문에서는 surface 를 level, accent 를 color 로 부른다. 컴포넌트 prop 은 둘 다 `color` 한 자리로 받는다 (`<Box color="canvas">` 와 `<Box color="terracotta">` 가 같은 prop 을 공유). 시스템이 내부에서 분기한다.

## Variant — 강도 ladder

`variant` 5 종은 약→강 한 방향의 강도 ladder 다.

- `solid` — 면 전체를 accent 색으로 채운다. 1 차 액션 · primary CTA.
- `tonal` — 옅은 톤 + border. 부드러운 강조. Alert · Banner · 선택된 Chip 의 자리.
- `plain` — `tonal` 과 같은 면색이되 border 가 없다. Badge · Tag · Chip 의 default.
- `outline` — 면은 비우고 border 만 입힌다. 2 차 액션.
- `ghost` — 글자만 남긴다. 3 차 액션 · 정적 컨테이너의 hover.

`tonal` 과 `plain` 의 차이는 border 한 줄뿐이다. tonal 은 outline 이 있는 plain 이라고 읽어도 된다. `tonal` 의 border 슬롯은 accent slot 300 이 전담한다. 200 과 400 사이 자리에 손으로 튜닝된 자리다.

Surface scope 는 5 종 중 `solid · outline · ghost` 만 받는다. surface 는 그 자체가 면이므로 tonal · plain 이 의미를 갖지 못한다.

## Slot 7 단

accent 한 색은 100→700 의 7 슬롯을 갖는다. slot 깊이는 양 끝(밝은 100 · 어두운 700) 사이에서 hover · active 의 한 단계 swap 을 만드는 어휘다.

| variant | bg | bgHover | bgActive | fg | border |
|---|---|---|---|---|---|
| solid | 500 | 600 | 700 | canvas | — |
| tonal | 100 | 200 | 200 | 600 | 300 |
| plain | 100 | 200 | 200 | 600 | — |
| outline | — | 100 | 100 | 600 | 400 |
| ghost | — | 100 | 100 | 600 | — |

7 단의 절대 OKLCH 값은 hand-tuned 다. 단일 generator 로 derive 하지 않는다. yellow 는 더 밝아야 하고 neutral chroma 는 0 에 가까워야 한다는 정체성 제약이 있어, 슬롯·색 페어마다 L · C 가 따로 굳어진다.

## Hover — slot-shift 와 overlay

같은 `:hover` 라도 어떤 면 위인가에 따라 메커니즘이 다르다.

- **Accent slot-shift** — 채도 있는 색이 한 단계 깊어진다 (`500 → 600`). 브라우저가 두 OKLCH 사이를 보간해 chroma 가 유지된 더 진한 색을 만든다. RGB 보간이라면 중간에 회색이 끼지만, OKLCH 보간에서는 그렇지 않다.
- **Surface overlay** — 무채 면 위에 warm rgba overlay layer 를 합성한다. light 모드는 coffee tone (RGB 40, 30, 20), dark 모드는 cream tone (RGB 255, 245, 230). 두 모드 모두 인터랙션 순간에 cream 톤이 흐른다.

두 hover 의 시간 차이는 [Motion](./motion.md) 이, 발동 조건은 [Interaction](./interaction.md) 이 답한다.

## Status — 의미와 색의 묶음

기본 매핑은 `error → rust · warning → mustard · success → sage · info → sky` 다. `info` 가 `primary` 와 분리된 색인 점이 핵심 결정이다. primary 가 어떤 색이든 info 는 늘 sky 의 차가운 톤이라, "안내" 와 "brand 강조" 가 같은 시야에서 섞이지 않는다.

`status` 는 `color` 와 직교한다. `<Tag color="rust">` 의 rust 는 palette 색이지 status=error 가 아니다. status modifier 가 붙은 element 가 focus 되면 ring 의 색만 status 색으로 교체된다. 두께 · 위치는 그대로다.

기본 매핑은 [Theming](./theming.md) 의 `statusColors` 로 앱 단위에서 override 한다.

## primary alias

`primary` 는 사용자가 고른 한 accent 색의 alias 다. `StudioUIProvider` 의 `primaryColor` 가 `--studio-ui-accent-primary-{slot}` 을 가리키게 한다. brand 정체성은 primary 가 어디에 등장하는가로 만들어진다. 너무 적게 등장하면 무채로 보이고, 너무 많이 등장하면 강조의 의미가 무너진다.

`Button` 1 차 액션 · focus ring · nav active · checked state · ProgressBar · 차트 1 차 라인. primary 의 공식 등장 위치는 시스템 안에서 정해져 있다.

## light 와 dark

light 의 글자색이 dark 의 배경이 되는 inversion 톤이다. light bg `#fbfaf7` 와 dark bg `#1a1a1a` 가 양 끝이고, 글자는 dark 에서도 warm cream 을 유지해 정체성이 글자에 남는다. 인터랙션 overlay 가 순흑 · 순백 alpha 가 아니라 warm rgba 인 이유도 같다. neutral dark 면에서도 인터랙션 순간 cream 톤이 살아 있어야 한다.

전환은 `[data-theme=dark]` 한 줄로 일어난다. accent slot 의 L 은 dark 에서 mode-wide (색에 무관), C 는 light × per-slot ratio 다. 한 곳에서 모든 색이 동시에 뒤집힌다.

## Next

- [Tokens / Color](../tokens/color.md)
- [Motion](./motion.md)
- [Interaction](./interaction.md)
- [Theming](./theming.md)
