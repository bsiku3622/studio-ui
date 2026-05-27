---
title: Philosophy
section: Overview
status: draft
---

# Philosophy

Studio UI 는 Studio Baeks 의 첫 번째 디자인 시스템이다. 도구 · 문서 · 대시보드형 웹앱을 한 시각 언어로 묶기 위해 만들었다. 컴포넌트가 무엇으로 보이고 어떻게 만들어지는지, 두 자리의 결정을 모두 시스템이 굳혀둔다.

이 페이지는 결정의 *이유* 를 다룬다. 그 이유가 모델로 굳어진 모습은 [Theory](./theory.md), 코드 차원에서 굳어진 자리는 [Foundations](../foundations/color.md) 와 [Tokens](../tokens/README.md) 다.

## Two identities

Studio UI 는 두 갈래의 정체성 위에 서 있다.

- **시각 정체성** — Modern Editorial & Quiet Cream. *무엇으로 보이는가*.
- **경험 정체성** — Beautiful DX. *어떻게 만들고 쓰는가*.

둘은 같은 생각의 두 얼굴이다. 흔들 수 있는 자리를 시스템 안에서 굳히고, 매번 새로 결정해야 하는 일을 줄인다. 정체성이 깨지면 일관성은 개별 작성자의 기억에 의존하게 된다. 그러면 일주일 뒤 같은 사람이 같은 컴포넌트를 만들어도 다른 결정을 내린다.

## Modern Editorial & Quiet Cream

시각 정체성은 두 어휘로 응축된다.

- **Modern Editorial** — 한 권의 잡지처럼 강조는 드물고 분명하게. 장식 대신 위계. 활판의 무게를 덜어낸 현대적인 Editorial.
- **Quiet Cream** — 차가운 순백 대신 종이결의 따뜻함. 무거운 검정 대신 온기 있는 짙은 회색. 눈을 편안하게 하는 조용한 Cream.

이 정체성은 끌 수 없다. primary 8 색 변경과 dark 모드 토글은 지원하지만, 정체성 자체를 교체하거나 다른 시스템으로 갈아끼우는 길은 두지 않았다. 이유는 단순하다. medium 이 다르면 시야 거리와 출력 방식이 달라지므로, PPT 나 projector 는 자기 정체성을 가진 별도 패키지의 영역이다. `studio-ui` 은 *screen* 이라는 한 medium 만 맡는다.

정체성을 실전에서 어떻게 쓰는지는 [Foundations / Editorial Identity](../foundations/editorial-identity.md). 여기서는 *왜 이 자리를 굳혔는가* 까지만 답한다.

## Beautiful DX

빠르게 만든다는 말의 실체는 사용하는 사람의 DX 다. 매번 padding 을 정하고 색을 고르는 일이 사라지면, 같은 시간에 더 많은 화면을 같은 품질로 만들 수 있다. 이 경험은 두 원칙 위에서 굳어진다.

### Token-first

모든 시각 값은 한 곳에 정의된다. 색 · 간격 · 모서리 · 글자 크기 · 그림자 · 시간이 그 자리다. TypeScript 상수로 한 번 선언된 값이 CSS 변수와 정적 CSS 로 compile 되고, 컴포넌트는 그 결과를 참조한다. 컴포넌트가 값을 만들지 않는다.

원칙이 만드는 효과는 세 가지다.

- **변경의 한 점** — primary 색을 바꾸려면 토큰 한 줄만 고친다. 컴포넌트 수십 개를 뒤지지 않는다.
- **반복 결정의 종식** — 누구도 padding 값을 새로 정하지 않는다. `tokens.shapes.padding.md` 한 줄로 끝난다.
- **검증 가능성** — 모든 시각 값이 한 모듈에 있으니, 무엇이 시스템에 속하고 무엇이 밖인지 자동으로 분명해진다.

raw hex · `var(...)` literal · inline style 을 통한 색 · 크기 · 시간 주입은 시스템 차원에서 막는다. 토큰을 거치지 않은 값은 시스템 밖이다.

### Minimize choice

컴포넌트 prop 은 의미와 형태로 가른다.

- **의미** — 이 버튼이 무엇인가. 색은 무엇이고, 강도는 어느 정도이며, 상태는 무엇인가. 사용하는 사람이 정한다.
- **형태** — 이 버튼이 어떻게 생겼는가. padding 은 얼마이고 모서리는 몇 px 인가. 시스템이 `size` 하나로 일괄 정한다.

이 분리 덕분에 같은 `size="md"` Button 은 어제도 오늘도 다음 달에도 같은 모양으로 나온다. 결정의 자유도를 줄인 만큼 일관성을 얻는다. 모든 API 결정은 *사용하는 사람이 골라야 할 것이 줄었는가* 로 평가한다.

> 두 원칙을 코드 차원에서 강제하는 절대 규칙 5 는 [Theory](./theory.md) 가 정본이다. 한 곳에서만 정의하는 것이 곧 Token-first 의 자기 적용이다.

## Next

- [Theory](./theory.md)
- [Foundations / Editorial Identity](../foundations/editorial-identity.md)
- [Get Started / Install](../get-started/install.md)
