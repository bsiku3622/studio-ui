---
title: Shape
section: Foundations
status: draft
---

# Shape

Shape 시스템은 컴포넌트의 형태 값을 다룬다. 모서리 · 그림자 · 여백 · 간격 · interactive 높이 · container 크기 · chrome text 크기 · 작은 시각 요소 (Icon · Dot) 크기 · 글자의 시각 속성 · 전역 기하 상수가 모두 한 시스템에 묶인다.

패키지는 `studio-ui` 에 있다. shape 값은 시야 거리와 스케일에 강하게 의존한다. 30cm 시야의 screen body 13px 와 projector body 32px 는 같은 시스템일 수 없다. medium 별 패키지가 각자의 ladder 를 가져야 정직하다.

## Mental model

Shape 가 다루는 것은 "내 모양" 이다. 색은 Color, 시간은 Motion, 위치는 Layout 이 맡고, Shape 는 형태 값만 답한다.

| 다루는 것 | 다루지 않는 것 |
|---|---|
| radius · padding · gap · height · width · fontSize · dot · measure · shadow · texture · 글자 속성 | 색 (border 색 포함) · 시간 · 위치 · disabled boolean |

수치 정본은 [Tokens / Shape](../tokens/shape.md) 에 있다. 여기서는 ladder 의 구조와 그 구조가 왜 이렇게 굳어졌는지를 다룬다.

## 5 단 ladder · ratio bucket

모든 size 어휘는 `xs · sm · md · lg · xl` 5 단을 공유한다. 각 축은 둘 중 하나의 곡선을 따른다. 제각각 값을 갖는 자리를 줄이기 위한 결정이다.

| bucket | 성격 | 해당 축 |
|---|---|---|
| **tight** | 5 단이 미세 위계 — chrome 은 차분하게 변한다 | `height.interaction · padding.interaction · fontSize · dot` |
| **loose** | 양 끝이 실제로 쓰인다 — 컨테이너 · 간격은 진짜 크게 변한다 | `height.layout · width · padding.layout · gap · measure` |
| **standalone** | ratio 와 무관한 자기 값 | `shadow` |

anchor 는 `md` 다. Button · Field · NavItem 같은 default 컴포넌트가 `md` 에 앉으므로, `height.interaction.md = 2rem` (32px) 은 시스템 전체의 고정점이다. 다른 단의 비율도 이 기준에서 결정된다.

## Intent split

같은 ladder 단계라도 interactive chrome 과 block container 는 자릿수가 다르다. Button 의 `md` 와 Card 의 `md` 는 같은 이름이지만 같은 값일 수 없다. 그래서 `height · width · padding` 축은 `axis.size.intent` 로 갈라진다.

```
tokens.shapes.height.md.interaction   // 2rem  (Button height)
tokens.shapes.height.md.layout         // 9rem  (block height)
tokens.shapes.padding.md.interaction   // 0.75rem
tokens.shapes.padding.md.layout        // 1rem
```

`gap · fontSize · dot · measure` 는 분기가 불필요해 flat 이다.

`radius` 는 비대칭으로 split 된다. interactive chrome 에서는 size 차이가 시각적으로 드러나지 않아 단일 값 (`radius.interaction = 6px`), container surface 에서는 차이가 드러나 3 단 (`radius.layout.sm · md · lg`). "작은 선택일수록 안 보이면 ladder 를 없앤다" 가 그 원칙이다. 최소 선택 원칙이 토큰 차원에 적용된 자리다.

`shadow` 는 3 step standalone (`sm · md · lg`). ratio 와 무관하고, scale 과도 직교한다.

## Typography

글자의 시각 속성은 3 축이 직교한다.

- **variant** — 컨텐츠 위계. `display · h1 · h2 · h3 · h4 · lead · body · caption · overline` 9 단. 한 prop 이 size · weight · lineHeight · tracking · default color 를 한 번에 정한다. heading-tier 는 `clamp(min, vw, max)` 로 viewport 에 자동 적응하고, 위계는 모든 viewport 에서 유지된다. body · caption · overline 은 fixed.
- **weight** — `normal · medium · semibold · bold` 4 단. variant 내장 weight 와 직교, `Text` 의 `weight` prop 으로 override.
- **tracking** — `tight · wide`. variant 내장값에 더해 Badge · Kbd · Table header 같은 chrome atom 내부에서 적용된다. `<Text>` 에 직접 거는 prop 은 없다.

`<Text>` 가 단일 어휘다. 시각 위계는 `variant`, 의미 태그는 `as` 가 자리이며 둘은 직교한다. `caption · overline` 만 자동 `fgMuted`, `overline` 만 자동 `uppercase` 다. 폰트 패밀리도 variant 가 정한다: `display` 는 editorial display (Bricolage Grotesque), `overline` 은 mono (JetBrains Mono — chrome 라벨 시그니처. 한글은 Pretendard fallback 으로 빠지는 한·영 하이브리드), 나머지는 모두 sans 다.

chrome 컴포넌트 (`Button · Field · Dropdown · SearchInput`) 의 내부 텍스트는 `tokens.shapes.fontSize.{size}` ladder 를 따로 쓴다. text variant 와 직교하는 chrome text 축이다.

## Component-level size

5 단은 각 컴포넌트가 자기 자연스러운 단계에 default 로 앉는 위계 어휘다. App 단위 toggle 이 아니다.

- `Button` default = `md`
- `Chip` default = `sm`
- `Badge` default = `xs`
- `IconButton` default = `md`
- `Tag` default = `sm`

`size` 가 컴포넌트의 단계 선택 자리다. 정밀 조정은 6 개 override prop 으로 한다.

```
padding · paddingX · paddingY · radius · gap · measure
```

`radius` 만 `RadiusLayoutSize` (`sm · md · lg`) 3 단을 받고, 나머지는 `ShapeSizes` (`xs · sm · md · lg · xl`) 5 단을 받는다. height · dot · shadow 는 시스템 내부다. 컴포넌트가 자기 size 로 결정한다. 사용자가 손댈 수 없다.

`Box` 는 6 개 override 외에 `shadow` 와 `texture` 도 받는다. 이 둘은 Shape 의 standalone facet 이다 (`shadow: sm · md · lg`, `texture: dots · grid · lines`).

## Small visual elements

`Avatar` 는 `height.interaction` 5 단을 그대로 쓴다. 자기 size 토큰을 새로 만들지 않는다. `Dot` 은 `dot` axis 5 단을 쓴다. `IconBox` 는 Avatar 의 사각 사촌으로, 역시 `height.interaction` 을 공유한다. standalone 자리를 의도적으로 줄여 ladder 가 닿는 면적을 넓힌다.

## Next

- [Tokens / Shape](../tokens/shape.md)
- [Layout](./layout.md)
- [Responsive](./responsive.md)
