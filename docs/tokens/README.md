---
title: Tokens
section: Tokens
status: draft
---

# Tokens

시스템의 모든 시각 수치가 한 곳에 모인 정본 (SSOT) 카탈로그다. 색·간격·모서리·시간 등 컴포넌트가 참조하는 모든 값은 이 섹션의 도메인별 하위 문서에 단 한 번 정의된다. [Foundations](../foundations/color.md) 가 개념을 설명한다면, 이 섹션은 그 개념이 실제로 어떤 숫자인지 답한다.

토큰 아키텍처 (L0~L3 codegen · palette 격리 · vanilla-extract emit) 는 [Developer Docs / Tokens](/developer-docs/tokens), 각 시스템의 책임 분배는 [Foundations](../foundations/color.md) 에서 다룬다.

## Domains

토큰은 세 도메인으로 나뉜다. 도메인은 *값이 어떻게 노출되는가* 로 가른다.

| 도메인 | 정본 | 노출 방식 |
|---|---|---|
| [Color](./color.md) | semantic · surface · interaction overlay · accent OKLCH · status | CSS var (`--studio-ui-…`) |
| [Shape](./shape.md) | ShapeSizes ladder · radius · shadow · constants · atom intrinsic · typography · layout | CSS var |
| [Motion](./motion.md) | duration · easing · loop · semantic role | 정적 값 (var 아님) |

Color 와 Shape 는 CSS var 라 Provider 가 런타임에 바꿀 수 있다. Motion 만 정적 값이라 런타임 테마 전환의 대상이 아니다.

## Access via the tokens object

컴포넌트는 raw `var(--…)` 문자열을 손으로 적지 않는다. `studio-ui` 가 export 하는 `tokens` 객체로만 접근한다. TS autocomplete 가 트리 모양 그대로 노출하므로 키 경로 외울 일이 없다.

```ts
import { tokens } from '@studio-baeks/studio-ui';

tokens.color.semantic.fg              // "var(--studio-ui-semantic-fg)"
tokens.shapes.height.md.interaction   // "var(--studio-ui-shape-height-md-interaction)"
tokens.motion.state.duration          // "160ms"
```

raw `var()` literal · raw hex · inline style 로 토큰 값을 직접 주입하지 않는다. 절대 규칙 1·2 다.

## The rem unit

모든 shape · text size 토큰은 rem (base 16px) 이다. browser 또는 OS 의 폰트 크기를 키우면 시스템 전체가 비례 확대된다. 접근성 동작이 토큰 단계에서 자동으로 보장된다.

각 도메인 문서는 가독성을 위해 px 환산을 병기한다. 코드의 값은 항상 rem 이다.

## The anchor principle

5 단 ladder 의 `md` 가 시스템 anchor 다. 컴포넌트의 default size 가 `md` 에 앉으며, 다른 단계는 anchor 로부터의 비율로 정의된다. 시각 차이는 절대값이 아니라 비율로 인지되므로, 단계 간격은 값이 커질수록 함께 커진다 (convex curve).

정체성에 강하게 묶인 축 (radius · typography) 일수록 곡선이 가파르고, interactive chrome 처럼 위계 변동이 작은 축은 평탄하다. 5 단계의 절대값 자체가 Modern Editorial & Quiet Cream 의 한 호흡이다.

## When a value changes

수치를 바꾸면 이 섹션의 도메인 문서만 갱신한다. Foundations 문서는 개념을 지탱하는 anchor 상수만 인라인하고, 표 전수는 인용 링크로 보낸다. 같은 숫자가 두 곳에 적히지 않는다.

## Next

- [Tokens / Color](./color.md) · [Tokens / Shape](./shape.md) · [Tokens / Motion](./motion.md)
