---
title: Tokens
section: Tokens
status: draft
---

# Tokens

모든 시각 값의 정본 카탈로그다. 같은 숫자가 두 곳에 적히지 않도록, 시스템의 모든 값은 여기(도메인별 하위 문서)에 단 한 번 정의된다. [Foundations](../foundations/color.md) 가 개념을, 이 섹션이 값을 답한다.

**여기서 다루지 않는 것** — 토큰 아키텍처(L0~L3 codegen · palette 격리 · vanilla-extract emit)는 [Developer Docs / Tokens](../overview/tour-guide.md). 각 시스템의 개념·책임은 [Foundations](../foundations/color.md).

## Access via the tokens object

컴포넌트는 raw `var(--…)` 문자열을 쓰지 않는다. `@studio-ui/web` 가 export 하는 `tokens` 객체로만 접근한다.

```ts
import { tokens } from '@studio-ui/web';

tokens.color.semantic.fg            // "var(--studio-ui-semantic-fg)"
tokens.shapes.height.md.interaction // "var(--studio-ui-shape-height-md-interaction)"
tokens.motion.state.duration        // "160ms"
```

트리 모양이 TypeScript autocomplete 로 노출되므로 raw `var()` 를 손으로 적을 여지 자체가 없다 (절대 규칙 1·2).

## Domains

| 도메인 | 무엇 |
|---|---|
| [Color](./color.md) | semantic · surface · interaction overlay · accent OKLCH · status |
| [Shape](./shape.md) | ShapeSizes ladder · radius · shadow · constants · atom intrinsic · typography · layout |
| [Motion](./motion.md) | duration · easing · loop · semantic role |

## The rem unit

모든 shape·text size 토큰은 rem 단위다 (base 16px). browser 나 OS 의 폰트 크기를 키우면 시스템 전체가 비례 확대된다 (접근성 자동). 각 문서는 가독성을 위해 px 환산을 병기하지만, 코드 값은 rem 이다.

## The anchor principle

`md` 값이 시스템 anchor 다. 시각 차이는 절대값 차이가 아니라 비율 차이로 인지되므로, 단계 간격은 값이 커질수록 함께 커진다 (convex curve). 정체성에 강하게 묶인 축(radius · typography)일수록 곡선이 가파르다.

## When a value changes

값을 바꾸면 정본은 이 섹션 한 곳만 갱신한다. Foundations 문서는 개념을 지탱하는 anchor 상수만 인라인하고 "정본 Tokens" 각주를 단다.

## Next

- [Tokens / Color](./color.md) · [Tokens / Shape](./shape.md) · [Tokens / Motion](./motion.md)
