# Philosophy

Studio UI는 두 가지 약속 위에 서 있다. 이 두 약속이 시스템 전체의 출발점이며, 컴포넌트 하나의 모양부터 패키지 경계까지 모든 결정의 근거가 된다.

1. **모든 시각 결정은 토큰에서 온다** — raw hex, 임의 spacing, ad-hoc sizing은 허용하지 않는다. 컴포넌트가 자체적으로 값을 만들어내지 않는다.
2. **선택지를 최소로 줄인다** — 한 컴포넌트의 결정은 `color`, `size`, `variant`, `status` 같은 의미 차원의 prop에 한정한다. shadow, padding, radius, fontSize 같은 형태 값은 `size` 한 prop으로 시스템이 일괄 결정한다.

이 두 약속이 깨지면 시스템이 시스템이 아니게 된다. 일관성이 개별 컴포넌트 작성자의 머리로 이전되고, 결국 일주일 뒤 같은 사람이 같은 컴포넌트를 만들어도 다른 결정을 내리게 된다.

## Token-first

Studio UI의 모든 시각 값 — 색, 간격, 모서리, 글자 크기, 그림자, 시간 — 은 **단 한 곳**에 정의된다. TypeScript 상수로 한 번 선언된 값이 CSS 변수와 정적 CSS 클래스로 compile 되며, 컴포넌트는 그 결과를 참조하기만 한다.

이 약속이 가져오는 것은 다음과 같다.

- **변경의 한 점** — primary 색을 바꾸려면 토큰 한 줄을 고친다. 컴포넌트 코드 60 개를 뒤지지 않는다.
- **반복 결정의 종식** — 누구도 padding 값을 새로 결정하지 않는다. `tokens.shapes.padding.md` 한 줄로 한다.
- **검증의 가능성** — 시스템 안의 **모든** 시각 값이 한 모듈에 있으므로, 무엇이 시스템에 속하고 무엇이 속하지 않는지가 자동으로 분명해진다.

raw hex, CSS 변수 literal (`var(--xxx)`), inline style을 통한 색·크기·시간 주입은 시스템 차원에서 막혀 있다. 토큰을 거치지 않고 만든 값은 **시스템 밖**에 있다.

## Semantic vs Form

Studio UI가 컴포넌트 prop을 가르는 방식은 **의미**와 **형태**의 분리다.

- **의미 차원** — 이 버튼이 어떤 의미인가. 색은 무엇인가, 강도는 어느 정도인가, 상태는 무엇인가. 이 결정은 컴포넌트를 쓰는 사람이 내린다.
- **형태 차원** — 이 버튼이 어떻게 생겼는가. padding은 얼마인가, 모서리는 몇 px인가, 글자 크기는 얼마인가. 이 결정은 시스템이 `size` 한 prop으로 일괄 내린다.

이 분리가 있기 때문에 같은 `size="md"` Button은 어제도 오늘도 다음 달에도 정확히 같은 모양으로 떨어진다. 만드는 사람이 매번 padding을 결정하지 않아도 되며, 결정의 자유도를 줄인 만큼 일관성을 얻는다.

## Five Hard Rules

위의 두 약속을 코드 차원에서 강제하는 5 가지 규칙이다. 컴포넌트 기여자는 모두 이 규칙을 따른다.

### 1. TS 토큰만 사용한다

raw hex, CSS 변수 literal, inline style을 통한 색·크기·시간 직접 주입은 금지된다. TS 상수가 모든 값의 유일한 정의 위치다. 컴포넌트는 `tokens.color.X.Y`, `tokens.shapes.height.md` 같은 참조 객체를 통해서만 토큰에 접근한다.

### 2. CSS 클래스만 적용한다

런타임 컴포넌트는 `resolveXxxClass()`가 반환한 className만 적용한다. inline style을 통한 토큰 값 주입은 금지된다.

### 3. Primitive 이상에서는 raw HTML을 렌더링하지 않는다

Molecule 이상의 레이어는 `div`, `span`, `p`, `button`, `input` 같은 raw HTML 태그를 직접 렌더링하지 않는다. Primitive 또는 Atom으로 합성한다. Atom은 자기 root 태그에 한해 raw HTML을 한 번만 허용한다.

### 4. 확장하되 우회하지 않는다

요구사항이 시스템으로 표현되지 않을 경우, 로컬 스타일이나 임시방편으로 해결하지 않는다. 레이어 또는 토큰을 확장하여 시스템 안에서 답을 만든다.

### 5. Palette는 격리된다

`tokens/palette.ts`와 `tokens/accent-slots.ts`의 값 자체는 codegen된 모듈만 import한다. resolver, provider, 컴포넌트가 이를 직접 import하면 빌드가 실패한다.

## Two Axes

위의 약속과 규칙을 **어디에** 적용할지 정해주는 두 축이 있다. 시스템 (무엇을 결정하는가) 과 레이어 (어디에 사는가).

**5 시스템 (Quint)** — Color · Shape · Motion · Interaction · Layout. 각 시스템은 **유일하게** 책임지는 결정의 종류가 있다. Color는 색만, Motion은 시간만. 협업의 방향은 일방향이라, 한 시스템이 다른 시스템의 내부를 모른다.

**6 레이어** — Tokens → Primitives → Atoms → Molecules → Components → Templates. 각 레이어는 자기보다 아래 레이어만 사용한다. 어디에 무엇이 들어가는지가 미리 정해져 있다.

두 축의 deep dive 는 [Theory](./theory.md) 에 있다. Philosophy 가 "왜 그런 약속을 했나" 라면, Theory 는 "그 약속이 어떻게 코드에 박혀 있나" 다.

## Next

- 설치하고 첫 컴포넌트 띄우기 → [Start → Install](./start/install.md)
- 5 시스템과 레이어의 deep dive → [Theory](./theory.md)
