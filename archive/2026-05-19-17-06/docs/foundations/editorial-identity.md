---
title: Using the Editorial Identity
section: Foundations
status: draft
---

# Using the Editorial Identity

Modern Editorial & Quiet Cream 을 실전에서 어떻게 쓰는지를 다룬다. 왜 이 정체성인지의 배경은 [Philosophy](../overview/philosophy.md), 정확한 값은 [Tokens](../tokens/README.md) 가 맡는다.

## Restraint

editorial 은 "강조는 드물고 분명하게" 다. 한 화면에 accent 색이 여러 번 등장하면 강조의 의미가 무너진다.

- 한 뷰에 1 차 액션(primary solid)은 보통 하나다. 나머지는 `ghost` · `outline`.
- 상태가 아닌 장식 목적으로 accent 를 칠하지 않는다. 색이 비어 보이는 것이 cream 의 기본값이다.
- 강조하되 비명 지르지 않아야 하는 자리(Alert · Banner · 선택된 Chip)는 `tonal` 이다 — solid 가 아니다.

## Surface depth

깊이는 그림자가 아니라 surface level 로 표현한다.

- 페이지 바깥은 `canvas`, 안으로 들어갈수록 `subtle`(recessed) · `elevated`(raised).
- 떠 있는 느낌이 필요하면 `elevated` + `shadow="sm"`. 그림자를 깊이의 주 수단으로 쓰지 않는다.
- dark 모드에서도 같은 어휘를 쓴다 — inversion 은 시스템이 처리한다.

## Typography rhythm

- 본문은 `body`(차분한 인격). 큰 글씨로 주의를 끌지 않는다.
- 위계는 `variant` 로만 — 같은 variant 안에서 임의로 weight 를 키우지 않는다.
- `display` 는 marketing masthead 한 자리용이다. 문서 제목에 쓰지 않는다.

## Common mistakes

- accent 를 배경 전반에 깐다 → 무채 surface 위에 적게.
- 모든 버튼을 primary solid 로 → 1 차만 solid.
- 그림자를 여러 단계로 쌓아 깊이를 만든다 → surface level 로.

규범 형태의 짧은 점검은 [Do / Don't](../get-started/do-and-dont.md).

## Next

- 왜 이 정체성인가 → [Philosophy](../overview/philosophy.md)
- 값 → [Tokens / Color](../tokens/color.md)
