---
title: Do / Don't
section: Get Started
status: draft
---

# Do / Don't

## Goal

시스템을 올바르게 쓰는 규범을 한 페이지로 모은다. 각 항목은 Do / Don't 한 쌍과 한 줄 근거다. 근거의 더 깊은 자리는 [Philosophy](../overview/philosophy.md) 와 [Theory](../overview/theory.md) 에 있다.

규칙은 다섯 자리로 갈린다: Color · Shape · Layers · Accessibility · Extending.

## Color

| Do | Don't | 왜 |
|---|---|---|
| 의미 prop 으로 색을 정한다 — `<Button color="primary" variant="solid" status="error">` | raw hex · `var(--…)` literal · inline style 로 색을 직접 주입한다 | 토큰이 유일한 정의 위치. 절대 규칙 1. |
| status 는 의미로 쓴다 — `status="error"` | 빨강을 표현하려고 `color="rust"` 로 status 를 흉내 낸다 | `color` 와 `status` 는 직교한다. status 가 의미 (error 인가) 를 맡고, accent 색은 디자인 톤이다. |
| dark 모드 색은 Provider 의 `isDark` 가 결정한다 | 컴포넌트마다 dark 분기를 직접 적는다 | mode 전환은 `documentElement[data-theme]` 한 곳에서만 일어난다. |

## Shape & size

| Do | Don't | 왜 |
|---|---|---|
| `size` 하나로 형태를 맡긴다 | 임의 px 값으로 padding · radius · gap 을 박는다 | size 가 padding · radius · fontSize · gap 을 묶어 ladder 한 단계로 결정한다. |
| 정밀 조정은 `padding · paddingX · paddingY · radius · gap · measure` 6 개 override 중 하나만 바꾼다 | 컴포넌트마다 margin 을 단다 | 시스템에 `margin` prop 은 없다. 간격은 부모의 `gap` 또는 자기의 `padding`. |
| 한 화면의 같은 종류 컴포넌트는 같은 size 로 둔다 | 위계적 의도 없이 Button 들을 md · lg · sm 으로 섞는다 | ShapeSizes ladder 는 *위계 vocabulary* 다. 같은 자리는 같은 단계. |

## Layers

| Do | Don't | 왜 |
|---|---|---|
| Molecule 이상은 Primitive · Atom 합성으로만 만든다 | Molecule 이상에서 `div · span · p · button · input` 을 직접 렌더한다 | raw HTML 은 Primitive 자유, Atom root 1 회만 허용. 절대 규칙 3. |
| clickable 요소는 `as="button"` 또는 `as="a"` | `<Box onClick>` 으로 클릭을 단다 | 키보드 사용자가 접근하지 못한다. focus · role 도 누락된다. |
| 의미 컨테이너는 `as="section"` · `as="main"` · `as="header"` | 의미 태그 없이 `<div>` 만 쌓는다 | screen reader 가 페이지 구조를 잃는다. |

## Accessibility

| Do | Don't | 왜 |
|---|---|---|
| 색에 텍스트 또는 아이콘을 함께 둔다 — `status="error"` + 메시지 | 색만으로 의미를 전달한다 | 색약 사용자가 의미를 놓친다. |
| `Text` 의 `as` 로 의미 위계를 정한다 — `variant="h2" as="h1"` | 시각 위계를 그대로 의미 태그로 쓴다 | 페이지의 H1 유일성과 시각 톤이 어긋날 수 있다. `variant` 와 `as` 는 직교. |
| form 필드는 `TextField` · `Form.Field` 처럼 label 이 묶이는 Molecule 로 쓴다 | `Field` atom 을 label 없이 그대로 둔다 | 보조 기술이 input 의 이름을 찾지 못한다. |

자세한 규범은 [Foundations / Accessibility](../foundations/accessibility.md) 에 있다.

## Extending

| Do | Don't | 왜 |
|---|---|---|
| 시스템으로 표현이 안 되면 layer 또는 토큰을 *확장* 한다 | 로컬 스타일 · inline css · 임시방편으로 우회한다 | 절대 규칙 4 — 확장, 우회 금지. 우회는 시스템을 죽인다. |
| 같은 요구가 두 번 나오면 Molecule 또는 Component 로 추출한다 | 같은 합성을 페이지마다 반복한다 | 합성 반복은 layer 가 부족하다는 신호다. |
| 변경의 이유는 [Theory](../overview/theory.md) 와 정합인지 확인 후 적는다 | theory 와 별개로 컴포넌트만 고친다 | 코드와 이론이 따로 놀면 이론이 죽는다. |

## Next steps

- 근거 — [Philosophy](../overview/philosophy.md) · [Theory](../overview/theory.md)
- 컴포넌트 카탈로그 — [Library](../library/overview.md)
- 시스템 토대 — [Foundations / Color](../foundations/color.md)
