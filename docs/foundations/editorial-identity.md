---
title: Using the Editorial Identity
section: Foundations
status: draft
---

# Using the Editorial Identity

Modern Editorial & Quiet Cream 은 Studio UI 의 시각 정체성이다. warm cream 의 light, neutral 의 dark, 그 위에 적게 등장하는 채도. 잡지 한 권의 호흡을 화면에 옮긴 자리다. 이 문서는 그 정체성을 실전에서 어떻게 쓰는지를 다룬다. 정체성의 *왜* 는 [Philosophy](../overview/philosophy.md), 정확한 값은 [Tokens](../tokens/README.md) 가 맡는다.

## 한 줄로 요약하면

> 강조는 드물고 분명하게, 면은 옅고 깊게, 글자는 차분하게.

이 문장이 곧 컴포넌트 선택의 가이드다. 어느 자리에서 흔들릴 때 이 한 줄로 돌아간다.

## Restraint — 강조는 드물게

editorial 에서 강조는 자주 등장하는 장식이 아니다. accent 색이 한 화면에 여러 번 등장하면 강조 자체의 의미가 무너진다.

- 한 view 에 1 차 액션 (`primary solid`) 은 보통 하나다. 나머지는 `ghost · outline`.
- 상태가 아닌 장식 목적으로 accent 를 칠하지 않는다. 색이 비어 보이는 것이 cream 의 default 다.
- 강조는 필요하지만 튀면 안 되는 자리 (Alert · Banner · 선택된 Chip) 는 `tonal` 이다. solid 가 아니다.

cream 의 정체성은 *말하지 않는 자리* 에 있다. 채워야 할 강조보다 비울 수 있는 강조를 먼저 본다.

## Surface depth — 깊이는 면으로

깊이를 그림자가 아니라 surface level 로 표현한다.

- 페이지 바깥은 `canvas`. 안으로 들어갈수록 `subtle` (recessed) · `elevated` (raised) 로 옮긴다.
- 떠 있는 느낌이 필요한 자리 (Card · Modal · Dropdown) 는 `elevated` + `shadow="sm"` 의 조합이다.
- 그림자만으로 깊이를 만들지 않는다. 그림자는 surface level 의 보조 역할이다.

dark 모드에서도 같은 어휘를 쓴다. inversion 은 시스템이 처리하므로, 사용자는 `canvas → subtle → elevated` 의 동일한 의미를 양 모드에서 그대로 쓴다.

## Typography rhythm — 글자의 차분함

- 본문은 `body`. 차분한 인격이 default 다.
- 위계는 `variant` 한 prop 으로만 만든다. 같은 variant 안에서 임의로 `weight` 를 키우지 않는다.
- `display` 는 marketing masthead 한 자리용이다. 문서 제목이나 카드 헤더에 쓰지 않는다.
- heading-tier 의 viewport 적응은 `clamp` 가 자동으로 처리한다. 별도 prop 분기가 필요 없다.

display 폰트 (Bricolage Grotesque) 는 `display` variant 에만 적용된다. 나머지는 sans 패밀리를 공유한다. editorial 의 호흡은 *display 의 자리* 와 *display 가 아닌 자리* 의 대비에서 만들어진다.

## Color choreography — 색의 안무

primary 가 등장하는 자리는 시스템 안에서 정해져 있다.

- Button 1 차 액션의 `solid`
- focus ring 색
- nav item 의 active 상태
- Checkbox · Radio · Switch 의 checked
- ProgressBar · ProgressRing 의 채워진 부분
- 차트의 1 차 라인

이 자리들이 한 화면에 모두 등장하면 primary 가 너무 많다. 어떤 자리를 비울지 결정해야 한다. 반대로 한 자리도 등장하지 않으면 brand 정체성이 무채 surface 에 묻힌다.

accent 8 색 (terracotta · rust · mustard · sage · mauve · teal · sky · stone) 은 status 와 chart 시리즈에 주로 등장한다. 장식적 색칠 용도가 아니다.

## Surface texture — 패턴은 데코 자리

`Box texture` prop 은 `dots · grid · lines` 3 종을 받는다. semantic.border 색의 ink 로 textureCell (14px) 주기로 그려진다. editorial 도판 · empty state · landing section 의 배경 같은 데코 자리에서 쓴다.

기능 grid (`Plot` · `LineChart` 의 격자) 와 겹치지 않는다. texture 는 표면의 호흡이지 데이터의 격자가 아니다.

## Brand marks — 브랜드 자산의 자리

브랜드 자산은 두 갈래로 나뉜다 — *시스템 컴포넌트로 들어온 워드마크* 두 종과, *정적 SVG 자산으로 남은 SB 모노그램*. 둘의 책임이 다르다.

워드마크는 atom 이다. `StudioBaeksLogo` 는 부모 브랜드(`Studio Baeks.`) 의 단일 형태고, `StudioUILogo` 는 디자인 시스템 자체의 워드마크에 `type` 으로 세 형태(`default · npm · npm-inline`) 를 골라 쓴다. 두 atom 모두 `variant` 는 일반 `Text` 와 *같은 9 단 어휘* 다 — `tokens.text.variant[v].size` 를 그대로 재사용하므로 `h4` 로 부른 워드마크와 옆에 둔 `h4` 텍스트는 같은 크기로 묶인다. 자세한 prop 시그니처는 [Library / Atoms / Brand](../library/atoms.md#brand) 에 있다.

마크 디자인 자체(Bricolage · weight 450 ↔ 800 · `letter-spacing: -0.045em` · terracotta 정원 마침표) 는 app 의 어떤 prop 으로도 바꿀 수 없다. 마침표 색은 `tokens.color.accent.terracotta.s500` 로 *고정* — 사용자가 `StudioUIProvider primaryColor` 를 다른 accent 로 바꿔도 마침표는 항상 terracotta. 브랜드 정체성과 앱 정체성을 분리하기 위한 자리다.

`section` 슬롯은 마크 뒤에 muted 라벨(`Docs` · `Demo` · `Playground` 등 chrome 의 섹션 표시)을 끼울 수 있는 자리다. 같은 Bricolage · 같은 tracking 으로 렌더되어 마크의 한 부분처럼 보인다. 외부에서 합성하면 tracking 이 일치하지 않으므로 *이 자리에서만* 표현된다.

SB 1:1 모노그램은 atom 이 아니라 정적 SVG 자산(`app/public/favicon.svg`) 이다. S(terracotta) + B(ink) 라이어드 모노그램으로, **사용 자리는 favicon 하나뿐**이다. 다른 자리(avatar · app icon · 마케팅 그래픽)에서 인용하지 않는다. 이렇게 좁힌 이유는 작은 자리(16~32px)의 favicon 으로 튜닝된 형태이기 때문 — 큰 자리에서 쓰면 마크의 결이 달라진다.

README hero · OG card 같은 마케팅 자산은 `workspace/scripts/banner/*.html` 에서 정의해 `pnpm banners` 로 1× / 2× PNG 를 export 한다. 이 자산들은 시스템 토큰을 *값으로* 박아 정의돼 있어서 디자인 바꾼 뒤 다시 export 해 같은 자리에 덮는다.

브랜드 자산 전수 · 사용 자리 · 변경 시 동기화 자리는 [`reports/2026-05-25-00-21-brand-logos-inventory.md`](../../reports/2026-05-25-00-21-brand-logos-inventory.md) 에 정본으로 모여있다.

## Next

- [Philosophy](../overview/philosophy.md)
- [Tokens / Color](../tokens/color.md)
- [Get Started / Do and Don't](../get-started/do-and-dont.md)
