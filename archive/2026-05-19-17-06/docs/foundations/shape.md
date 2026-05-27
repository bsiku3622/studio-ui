---
title: Shape
section: Foundations
status: draft
---

# Shape — System

> 거주 패키지 `@studio-ui/web` (medium-specific — 30cm 시야의 screen 에 튜닝된 ladder. PPT/projector 는 자기 shape 를 갖는다).

Shape 시스템은 컴포넌트가 차지하는 **모든 형태 값**을 단독으로 책임진다 — 모서리·그림자·여백·간격·interactive 높이·container 크기·chrome text 크기·작은 시각요소(Icon·Dot) 크기·글자의 시각 속성·전역 기하 상수.

**여기서 다루지 않는 것** — 색(border 색은 Color)·시간(Motion)·boolean 상태(Interaction). rem ladder·OKLCH·atom intrinsic 등 수치 전수는 [Tokens / Shape](../tokens/shape.md). emit/codegen 구현은 [Developer Docs / Tokens · Build System](../overview/tour-guide.md).

**왜 web 에 사는가** — shape 값은 시각 거리·스케일에 결정적으로 의존한다 (web body 13px ↔ PPT body 32px). core(medium-agnostic)가 shape 를 들면 다른 medium 패키지가 못 쓰게 되어 정직성이 깨진다.

## Ratio buckets

5 단(`xs·sm·md·lg·xl`) 축은 둘 중 하나의 곡선만 쓴다. "지 알아서 값 갖는 자리"를 최소화하기 위함이다.

| bucket | 성격 |
|---|---|
| **loose** | 극단이 실제로 쓰이는 축 — 컨테이너·간격은 진짜 크게 변한다 |
| **tight** | 5 단이 미세 위계인 축 — chrome 은 차분하게 변한다 (큰 CTA 도 calm) |
| **standalone** | ratio 안 맞아 자기 값 (shadow) |

ratio 는 intent 의 함수다 — `interaction` intent → tight, `layout` intent → loose. intent split 있는 축은 자동 결정, flat 축만 성격으로 배정(fontSize·dot=chrome→tight, gap=큰 변동→loose). anchor(md)는 컴포넌트 default 라 동결한다 (`height.interaction.md` = Button 등). 구체 비율·절대값은 [Tokens / Shape](../tokens/shape.md).

## Intent split

같은 ladder 단계라도 interactive chrome 과 block container 는 자릿수가 다르다 — Button md 와 Card md 는 같은 "md" 지만 같은 값일 수 없다. 그래서 `height·width·padding` 축은 `axis.size.intent` 로 갈라진다 (`tokens.shapes.height.md.interaction` vs `.layout`). `gap·fontSize·dot` 은 분기가 불필요해 flat.

`radius` 는 비대칭 split — interactive chrome 에선 size 차이가 안 보여 단일값, container surface 에선 보여 3 단(sm/md/lg). "작은 선택일수록 안 보이면 ladder 를 없앤다"가 최소 선택 원칙의 적용이다. `shadow` 는 ratio 와 무관한 standalone 3 level (scale 무관).

## Typography

글자의 시각 속성. 3 축이 직교한다.

- **variant** — 컨텐츠 위계 (`display·h1~h4·lead·body·caption·overline`). 한 prop 이 size·weight·lineHeight·tracking·default color 를 한 번에 정한다. heading-tier 는 viewport `clamp()` (desktop=max, mobile=min — 위계는 모든 viewport 유지), body/caption/overline 은 fixed.
- **weight** — `normal·medium·semibold·bold`. variant 내장 weight 와 직교, Text `weight` prop 이 override.
- **tracking** — `tight·wide`. Badge·Kbd·Table header 같은 작은 chrome 라벨 자리.

`<Text>` 가 단일 어휘다. 시각 위계(`variant`) ⟂ 의미 태그(`as`). `caption·overline` 만 자동 `fgMuted`, `overline` 만 자동 `uppercase`. 절대값은 [Tokens / Shape](../tokens/shape.md).

## Component-level size

5 단은 각 컴포넌트가 자기 자연스러운 단계에 default 로 앉는 위계 어휘다 (Button=md, Chip=sm, Badge=xs). App 단위 toggle 이 아니다. `<Button size="lg">` 로 다른 단계를 고를 수 있지만 한 화면에 같은 종류가 다른 size 로 섞이면 일관성이 깨진다. 정밀 조정은 override 6 prop(`padding·paddingX·paddingY·radius·gap·measure`)으로 한 속성만 다른 단계로 덮는다. height·icon·shadow 는 시스템 내부 — 컴포넌트가 자기 size 로 결정한다 (최소 선택).

## Small visual elements

`Avatar` 는 `height.interaction`(5 단)을, `Dot` 은 `dot` axis(5 단)를 그대로 쓴다 — 자기 토큰 ladder 를 새로 만들지 않는다 (standalone 자리 최소화).

## Rationale

ratio bucket·intent split·radius 비대칭은 전부 "값을 자기 알아서 갖는 자리"를 줄여 Modern Editorial & Quiet Cream 의 한 호흡을 한 번에 굳히려는 결정이다. 정체성의 배경은 [Philosophy](../overview/philosophy.md).

## Next

- 값 전수 → [Tokens / Shape](../tokens/shape.md)
- 모델 → [Theory](../overview/theory.md)
- Shape ⟂ Layout 분리 → [Layout](./layout.md)
