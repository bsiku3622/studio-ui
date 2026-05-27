---
title: Philosophy
section: Overview
status: draft
---

# Philosophy

Studio UI 는 Studio Baeks 의 첫 번째 디자인 시스템으로, Modern Editorial, Quiet Cream 이라는 정체성 위에 세워져 있다. Studio Baeks 가 만드는 도구 · 문서 · 대시보드 류의 웹앱을 한 시각 언어 안에서 일관되고 빠르게 만드는 것이 목적이다.

Studio UI 는 두 갈래의 정체성 위에 서 있다.

- **시각적 정체성** — Modern Editorial & Quiet Cream. 무엇으로 보이는가.
- **경험적 정체성** — Beautiful DX. 어떻게 만들고 쓰는가.

둘 다 같은 사고의 산물이다 — 흔들 수 있는 것을 굳혀 결정을 없앤다. 정체성이 깨지면 일관성이 개별 작성자의 머리로 옮겨가고, 일주일 뒤 같은 사람이 같은 컴포넌트를 만들어도 다른 결정을 내린다.

## 시각적 정체성 — Modern Editorial & Quiet Cream

- **Modern Editorial** — 한 권의 잡지처럼 강조는 드물고 분명하게. 장식 대신 위계를. 활판의 무게를 덜어낸 현대적인 Editorial.
- **Quiet Cream** — 차가운 순백 대신 종이결의 따뜻함. 무거운 검정 대신 온기있는 짙은 회색. 눈을 편안하게 하는 조용한 Cream.

이 정체성은 끌 수 없다. primary 8 색 변경과 다크모드 토글은 지원하지만, 정체성 자체를 바꾸거나 다른 시스템으로 갈아끼우는 것은 지원하지 않는다. 다른 medium (먼 시야의 PPT · projector 등) 은 자기 정체성을 가진 자기 패키지의 영역이다.

정체성을 실전에서 어떻게 쓰는지는 [Foundations / Editorial Identity](../foundations/editorial-identity.md) 에 있다. 여기서는 왜 그렇게 정했는지까지 다룬다.

## 경험적 정체성 — Beautiful DX

"빠르게" 의 실체는 사용하는 사람의 DX 다. 매번 padding 을 정하고 색을 고르는 결정을 없애면, 같은 시간에 더 많은 화면이 같은 품질로 나온다. 이 경험은 두 철학으로 굳는다.

### Token-first

색 · 간격 · 모서리 · 글자 크기 · 그림자 · 시간 — 모든 시각 값은 한 곳에 정의된다. TypeScript 상수로 한 번 선언된 값이 CSS 변수와 정적 CSS 로 compile 되고, 컴포넌트는 그 결과를 참조하기만 한다. 컴포넌트가 값을 만들지 않는다.

이 철학이 가져오는 것은 다음과 같다.

- **변경의 한 점** — primary 색을 바꾸려면 토큰 한 줄을 고친다. 컴포넌트 수십 개를 뒤지지 않는다.
- **반복 결정의 종식** — 누구도 padding 값을 새로 정하지 않는다. `tokens.shapes.padding.md` 한 줄로 끝난다.
- **검증 가능성** — 모든 시각 값이 한 모듈에 있으니, 무엇이 시스템에 속하고 무엇이 밖인지 자동으로 분명해진다.

raw hex · `var(--xxx)` literal · inline style 을 통한 색 · 크기 · 시간 주입은 시스템 차원에서 막혀 있다. 토큰을 거치지 않은 값은 시스템 밖이다.

### Minimize choice

컴포넌트 prop 을 의미와 형태로 가른다.

- **의미** — 이 버튼이 무엇인가. 색은 무엇이고, 강도는 어느 정도이며, 상태는 무엇인가. 사용하는 사람이 정한다.
- **형태** — 이 버튼이 어떻게 생겼는가. padding 은 얼마이고 모서리는 몇 px 인가. 시스템이 `size` 한 prop 으로 일괄 정한다.

이 분리 덕에 같은 `size="md"` Button 은 어제도 오늘도 다음 달에도 같은 모양으로 떨어진다. 결정의 자유도를 줄인 만큼 일관성을 얻는다. 모든 API 결정은 "사용하는 사람이 골라야 할 것이 줄었는가" 로 평가한다.

> 두 철학을 코드 차원에서 강제하는 절대 규칙 5 가 있다. 규약의 정본은 [Theory](./theory.md) 다. 같은 본문을 여기 복제하지 않는다 — 한 곳에서만 정의하는 것이 곧 Token-first 철학이다.

## Next

- 이 철학이 모델이 된 모습 → [Theory](./theory.md)
- 정체성을 쓰는 법 → [Foundations / Editorial Identity](../foundations/editorial-identity.md)
- 바로 설치 → [Get Started / Install](../get-started/install.md)
