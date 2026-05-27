# Learning

쉽게 풀어쓴 시스템 설명이다. 디자인 결정의 왜 를 따라가는 교육용 문서다. 정확한 spec은 `docs/` 의 각 시스템 문서를 참고한다.

이 문서는 네 시스템 (Shape, Color, Motion, Interaction) 의 핵심 통찰 을 같은 톤으로 묶는다. 값 이 아닌 결정 방식 으로 시스템을 자르는 패턴이 네 곳 모두에 흐른다.

---

## 공통 통찰 — 시스템을 결정 방식 으로 자른다

상상해보자. 디자인 시스템 없이 컴포넌트를 만든다면 — 버튼 하나 만들 때마다 개발자가 직접 결정해야 한다.

> "padding은 8px일까 12px일까? gap은 4px? 6px? border-radius는 6px? 8px? hover 색은? 시간은 200ms? 150ms?"

10명이 만들면 10개의 다른 버튼이 나온다. 한 사람이 만들어도 일주일 뒤엔 다른 결정을 한다. 결과: **일관성 붕괴.**

해결책은 "값들의 메뉴" 를 미리 정해놓고, 개발자가 거기서 고르게 하는 것이다. 카페 메뉴처럼, small / medium / large 중에서 고른다. 직접 ml 단위로 적지 않는다.

이 "메뉴" 가 바로 **토큰** 이다. Studio UI는 토큰을 5 시스템 으로 나눈다 (Color, Shape, Motion, Interaction, Layout). 각 시스템의 분류 기준은 "무슨 속성인가" (color? padding? hover?) 가 아니라 **"이 값은 어떻게 결정되는가"** 다.

이것이 **축 (axis)** 의 개념이다. 같은 통찰이 다섯 시스템에 흐른다.

---

## Shape System

### 출발점 — 형태값을 묶는 단위는 무엇인가

Shape System은 모양과 관련된 모든 값 을 다룬다. radius, padding, gap, height, 글자 크기, 두께, 줄간격, 너비 의도, 그림자, 상수 등이 모두 들어 있다. 도구나 자 같은 서로 다른 본성의 값들이 한 시스템에 들어오는 이유는 모두 형태값 이라는 같은 본질을 공유하기 때문이다.

Shape의 분류 기준은 **5 개 축** 이다.

| 축 | 무엇을 다루는가 | 결정 방식 |
|----|---------------|-----------|
| **Geometric** | 박스의 기하 (radius, padding, gap, height 등) | size에 따라 변함 |
| **Shadow** | 그림자 깊이 | level 3 종 (sm/md/lg, scale 무관) |
| **Typography** | 글자의 모양 (size, weight 등) | variant별 고정 |
| **Width · Height** | 너비 / 높이 | 의도에 따라 (`full`, `auto`, `fit` 등) |
| **Constants** | 고정 상수 (border 두께 등) | 변하지 않음 |

각 축은 결정 방식이 다르므로 다른 자료구조 를 가진다. 같이 묶으면 오히려 어색하다.

### 5 단 ladder의 새 framing — 컴포넌트 위계 vocabulary

`xs`, `sm`, `md`, `lg`, `xl` 5 단은 App 단위 사이즈 모드 가 아니다. 이전 설계에선 그렇게 썼다. `appScale="md"` 같은 Provider prop으로 앱 전체의 size를 한 번에 바꿨다. 그런데 그 결정이 cream/editorial의 한 호흡 정체성 을 약화시킨다는 깨달음이 있었다.

**현재 framing** — 5 단은 컴포넌트가 자기 자연스러운 단계에 default로 앉는 위계 vocabulary 다.

- Button = `md` (32px height) — 일반 액션
- Chip = `sm` (28px) — 작은 인터랙티브
- Badge = `xs` (22px) — 비-인터랙티브 라벨
- Hero CTA = `xl` (48px) — 큰 강조

사용자가 `<Button size="lg">` 처럼 다른 단계 를 선택할 수 있지만, 한 화면에 다른 size의 같은 카테고리 컴포넌트가 섞이면 일관성이 깨진다. size 선택은 위계적 의도 가 있을 때만 한다.

### 자료구조의 transpose

이전 설계는 `Scales × ShapeKeys` 2D 표 (5 × 9 = 45 셀) 였다.

```
         radius  padding  gap  height ...
xs       3       6        4    22
sm       4       10       6    28
md       6       16       8    32
lg       10      24       12   40
xl       16      32       16   48
```

현재는 key가 root, 각 key가 자기 5 단 ladder 다.

```ts
SHAPE_VALUES = {
  height: { xs: "1.375rem", sm: "1.75rem", md: "2rem", lg: "2.5rem", xl: "3rem" },
  padding: { xs: "0.375rem", sm: "0.625rem", md: "1rem", ... },
  // ...
}
```

같은 정보지만 코드에서 사용하는 모양 이 다르다. `tokens.shapes.height.md` 처럼 key부터 시작 해 size를 끝에 두는 형태다. 컴포넌트가 자기 height의 한 단계 를 고르는 사용 패턴과 일치한다.

### rem 단위 — 접근성 자동 작동

모든 size 토큰은 **rem 단위** 다 (base 16px). px가 아닌 이유는, 사용자가 browser나 OS의 폰트 크기를 키우면 시스템 전체 가 비례 확대되기 때문이다. 접근성 기본 작동 이다. px로 박혀 있으면 사용자가 폰트를 키워도 컴포넌트는 그대로다.

### Width · Height — "scale 무관, 의도가 곧 값"

여기가 흥미로운 지점이다. width는 size에 따라 변하는 값 이 아니다. Button이 md size일 때의 표준 너비? 그런 건 없다. 텍스트 길이로 결정된다.

하지만 width에는 정형화된 **의도 (intent)** 가 있다.

- "이 박스를 부모 가득 채워" → `full` (100%)
- "내용에 맞춰" → `auto`
- "내용 정확히" → `fit` (fit-content)

이 의도들의 vocabulary와 그 CSS 값을 Shape System이 소유한다. 자료구조는 1D다 (intent → 값).

Height도 같은 패턴이다. 단 한 가지 더, `screen` (`100vh`, 화면 가득) 이 있다. width에선 viewport-full이 흔치 않지만 height에선 흔하다 (hero section 등).

### height가 두 축에 있는 이유

여기서 개념적 깊이가 한 단계 더 들어간다.

`height` 가 Geometric (5 단 ladder) 에도 있고 Height intent 축에도 있다. 같은 CSS 속성인데 왜 두 군데일까?

답은 **결정 방식이 다르기 때문** 이다.

- **interactive 컴포넌트의 height** (Button, Input, Toggle 등) — 컴포넌트 위계의 일부다. 시스템이 "Button at `md` = 32px" 같은 canonical 값을 정한다.
- **container의 height** (Box, Section, Card) — 위계의 일부가 아니다. 의도 다. "이 섹션은 화면 가득 채워" 또는 "이 카드는 내용에 맞춰" 같은 것이다.

같은 단어 (`height`) 지만 완전히 다른 결정 이다. 그래서 다른 축에 들어간다.

원칙은 다음과 같다. **토큰은 "값" 이 아니라 "결정 방식" 으로 분류한다.**

### Shadow의 단순화 — level 만으로 충분

이전 설계는 5 scale × 3 level = 15 값 이었다. 즉 xs의 shadowSm과 xl의 shadowSm이 다른 값 이었다. cream-faithful 후엔 전역 3 levels (sm/md/lg) 로 단순화됐다. 깊이는 의미 (card-elev / hover / Modal) 로 결정되지, size와 함께 변할 필요가 없다.

### 빌드 → 런타임 흐름

```
[빌드 타임]
SHAPE_VALUES · TEXT_VALUES 등 VALUES 트리
        │
        ├─→ theme.css.ts (walkValues + pathToCssVar)
        │       └─ globals.css (CSS var 정의 + helper class)
        │
        └─→ tokens.ts (buildVarTree)
                └─ tokens.shapes.height.md = "var(--studio-ui-shape-height-md)"

[런타임]
1. Component의 정적 CSS가 tokens를 참조한다 (`tokens.shapes.height.md`)
   → height: var(--studio-ui-shape-height-md)
   → 자동으로 globals.css의 값 (2rem) 적용

2. <Box padding="md"> 같은 prop 사용 시
   → resolveShapeClass가 className "studio-ui-shape-padding-md"를 만들고
   → CSS가 padding: var(--studio-ui-shape-padding-md) 적용
```

핵심: **컴포넌트는 값을 계산하지 않는다.** 클래스 이름만 결정한다. 값 결정은 시스템이 빌드 타임에 다 끝낸다.

---

## Color System

### 왜 색만으로 한 시스템이 되는가

색은 4 갈래의 결정 이 한 곳에 모인다. 색의 정의 (palette), 의미 부여 (semantic / accent / surface), 변주 (variant · status), 모드 전환 (light / dark) 이다. 이 네 갈래가 분리되면 일관성이 깨지고, 한 시스템 안에 묶이면 모드 전환·status·hover가 한 번에 결정된다.

### Palette — 8 색의 의도

Studio Baeks의 정체성은 **warm cream + neutral dark** 다. light 면이 종이결 (`#faf9f7`) 이고, dark 면이 light 글자색이 면이 되는 inversion (`#1a1a1a`) 이다. 8 색 palette (terracotta, rust, mustard, sage, mauve, teal, sky, stone) 가 이 두 톤 위에 적게, 결정적으로 등장한다.

색을 8 개로 제한 한 이유는 이렇다. 너무 적으면 표현이 빈약하고, 너무 많으면 어떤 색을 골라야 할지 의 결정이 다시 사용자에게 온다. 8 색이 cream/editorial 정체성 + status 매핑 (error/warning/success/info) 을 동시에 만족하는 균형점이다.

### Slot — 색의 강도 ladder

각 색은 6 단 slot (`100`, `200`, `400`, `500`, `600`, `700`) 으로 펼쳐진다. 11 단이 아닌 6 단인 이유는, variant 4 종 × `bg / bgHover / bgActive / fg / border` 조합이 도달하는 step이 정확히 이 6 단계이기 때문이다. `50`, `300`, `800`, `900` 은 시각 강도 ladder에 불필요한 칸 이다.

### OKLCH — 색의 균질성

각 slot의 색은 **OKLCH** 색공간으로 정의된다 (RGB hex가 아니다). OKLCH는 perceptual 이다. 같은 L 값이면 눈에 같은 밝기로 보인다. 이게 왜 중요한가.

- terracotta-500 (`L 0.56`) 과 sage-500 (`L 0.60`) 이 비슷한 밝기로 보인다.
- yellow (mustard) 는 perceptual로 더 밝게 보이므로 `L 0.66` 으로 약간 높게 잡는다. 시각 균형을 맞추기 위함이다.
- neutral (stone) 은 chroma가 거의 0이다. 무채다.

단일 generator로 8 색을 모두 derive하면 yellow가 어둡게 보이거나 stone이 칙칙해진다. per-color hand-tuned 가 정답이다.

### Variant — 강도 ladder

같은 색을 얼마나 강하게 입히는가의 결정이다.

| variant | 시각 | 쓰임 |
|---|---|---|
| `solid` | 면을 색으로 채우고, 글자는 canvas 색 | 1차 액션, 강조 |
| `tonal` | 옅은 톤 bg + 진한 톤 fg | Alert, Banner, Chip — 강조하되 비명을 안 지름 |
| `outline` | 테두리만 색 | 보조 액션 |
| `ghost` | 글자만 색 | 가장 약함 — 부가 정보 |

4 종이 강도 ladder 를 채운다. 한 칸이 빠지면 "너무 강함" / "너무 약함" 두 극단으로 갈라진다.

### Slot-shift hover — 색의 깊이 변화

`solid` Button의 hover는 어떻게 일어나는가? 단순히 opacity 깎기 도, brightness filter 도 아니다. **slot 한 단계 깊어진다**.

```
.studio-ui-accent-terracotta-solid          → bg: var(--accent-terracotta-500)
.studio-ui-is-interactive.[...]-solid:hover → bg: var(--accent-terracotta-600)
```

`terracotta-500 (0.56 0.165 30)` → `terracotta-600 (0.46 0.158 30)` 으로 바뀐다. 브라우저가 두 OKLCH 사이를 160ms 동안 보간한다 (Motion 시스템). chroma가 유지된 더 진한 빨강 으로 부드럽게 전환된다.

RGB 보간이었다면 hover 중간에 회색 끼는 빨강 이 잠깐 비친다. OKLCH 보간은 순한 빨강이 점점 깊어지는 시각이다. cream의 부드러움 정체성이다.

### Surface vs Accent — hover 메커니즘이 다른 이유

Surface (canvas / subtle / elevated — 무채면) 의 hover는 slot-shift 가 아니다. 무채면에 slot-shift를 적용하면 색이 거의 안 변한다. 대신 **`linear-gradient` 으로 overlay layer를 깐다**.

```css
.studio-ui-is-interactive.studio-ui-surface-elevated-solid:hover {
  background-image: linear-gradient(
    rgba(40, 30, 20, 0.04),
    rgba(40, 30, 20, 0.04)
  );
}
```

CSS spec의 painting order에 따라, `background-color` 위에 `background-image` 가 자동 합성된다. 반투명 layer 가 위에 깔린 느낌이다.

두 hover가 시간이 다른 점도 정체성이다.

- Surface hover (overlay) = **80ms** — 짧고 표층적이다.
- Accent hover (slot-shift) = **160ms** — 깊은 색 변화다.

빠른 alpha 페이드와 천천한 색 변화의 대비 가 cream의 부드러움이다.

### Status focus — 색만 다른 같은 ring

이전 설계에선 status (error/warning/success/info) 가 focus되면 border-width 1 → 2px 으로 두꺼워졌다. 그런데 그게 layout shift 를 만들었다. cream-faithful 후엔 **base focus ring의 색만 status 색으로 교체** 한다.

```css
.studio-ui-status-error:focus-visible {
  --studio-ui-system-border-focus: var(--studio-ui-status-error-500);
}
```

`outline` 메커니즘은 동일하고, 두께도 동일하며, 위치도 동일하다. 색만 다르다. 모든 focus가 같은 시각이고, status만 색의 의미를 더한다.

---

## Motion System

### 시간이 작은 시스템인 이유

Motion은 네 시스템 중 가장 작다. 14 개 토큰이 전부다 (duration 5 + easing 3 + semantic 6). 시간은 색·형태처럼 다축 결정이 필요하지 않다. 얼마나 오래 와 어떤 곡선 만 답하면 된다.

### 2 레이어 — Primitive + Semantic

| 레이어 | 무엇 | 예 |
|---|---|---|
| **Primitive** | 원시 ms · cubic-bezier 값 | `fast = 80ms`, `base = 160ms`, `standard = cubic-bezier(0.4, 0, 0.2, 1)` |
| **Semantic** | 인터랙션 카테고리 매핑 | `motion.hover = {fast, standard}`, `motion.state = {base, standard}` |

**컴포넌트는 반드시 Semantic만 참조한다.** Primitive 직접 사용은 금지된다.

### 왜 Semantic을 강제하는가

Primitive 직접 참조를 허용하면 컴포넌트마다 매번 결정해야 한다. "hover에 fast인가 instant인가" 같은 결정 말이다. 디자인 일관성을 시스템 밖 (개별 컴포넌트 작성자의 머리) 으로 옮기는 일이다.

Semantic 한 층을 끼우면 "이 인터랙션이 어떤 시간 성격인가" 의 결정이 시스템 안에서 한 번 끝난다. Button bg 변화 = `motion.state`, Modal 진입 = `motion.enter` 식이다. 다음 사람이 와도 같은 결정을 내린다.

### enter · exit의 비대칭

`enter` 는 `decelerate` (끝 부드러움) 이고, `exit` 는 `accelerate` (시작 부드러움) 다. 사용자 시야로 들어오는 요소는 천천히 안착해야 자연스럽고, 빠져나가는 요소는 빠르게 떠나야 흐름을 막지 않는다. 같은 시간 (`moderate` 240ms) 이지만 곡선이 반대다.

자연스러움은 대칭이 아닌 적절한 비대칭 에서 온다.

### 빌드 타임 인라인 — CSS var가 없는 이유

Motion은 다른 시스템과 다르다. **globals.css에 var가 emit되지 않는다**. atom의 `.css.ts` 가 빌드 시 ms · cubic-bezier 문자열로 인라인 한다.

왜 인라인인가?

- 색·형태는 Provider가 런타임에 다시 가리키는 메커니즘이 필요하다 (`primaryColor` prop 등). CSS var로 살아 있어야 한다.
- 시간은 앱 단위로 바뀌지 않는다. `motion.hover` 의 80ms는 어디서나 80ms다. 런타임 override 인센티브가 없다.

CSS 결과만 보면 컴포넌트의 `transition: background-color 160ms cubic-bezier(...)` 가 그냥 박혀 있다. 브라우저가 var 해석 없이 결과를 바로 본다. 네 시스템 중 가장 단순한 런타임이다.

### reduced-motion — 단 하나의 예외

`prefers-reduced-motion: reduce` 만 CSS 차원이어야 한다 (OS 설정 변경에 즉시 반응해야 한다). 전 transition · animation duration을 거의 0으로 만든다.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration:  0.01ms !important;
  }
}
```

컴포넌트 개별 대응이 불필요하다. theme.css.ts의 한 블록이 책임진다.

---

## Interaction System

### 왜 quint의 한 축인가

Color, Shape, Motion은 각자의 토큰을 정의 한다. Interaction은 다르다. 다른 시스템의 토큰을 언제, 어떤 element에서 발동시킬지 결정한다. 토큰 자체를 정의하지 않으므로 trinity가 아닌 quad 의 네 번째 축이다 (다섯 번째 시스템 Layout — 공간상의 위치 — 도 비슷한 메타 결정이지만, 시간 축 모달 인 Interaction과 달리 공간 축 을 담당한다).

다루는 4 mechanism은 다음과 같다.

- Hover / Active (`.is-interactive` opt-in)
- Focus
- Disabled / Loading
- Status Focus

### `.is-interactive` opt-in — 정적 vs 인터랙티브의 구분

문제는 다음과 같다. Stat card 같은 정적 surface 위에 마우스를 올렸을 때 색이 흔들리면 어색하다.

이전 구현은 `.studio-ui-accent-{color}-{variant}:hover` 를 모든 element 에 깔았다. 정적이든 인터랙티브든 hover 시 색이 변했다.

해결은 복합 selector 다. 두 클래스가 같이 부착된 element만 발동한다.

```css
.studio-ui-accent-terracotta-solid                              { /* base — 항상 */ }
.studio-ui-is-interactive.studio-ui-accent-terracotta-solid:hover { /* opt-in 시만 */ }
```

`Button`, `Field`, `IconButton`, `Chip`, `NavItem`, `Switch` 같은 인터랙티브 atom은 root className에 `studio-ui-is-interactive` 를 자동 부착한다. `Box`, `Stack`, `Inline` 등 Primitive와 marker atom (`Icon`, `Spinner`, `Avatar`, `Badge`, `Dot` 등) 은 부착하지 않는다.

cream의 인터랙티브한 컴포넌트 vs 정적 컴포넌트 구분이 그대로 코드 layer에 매핑된다.

### Focus ring — inside vs outside 두 가지 위치

focus 표현은 `outline` 속성으로 한다. 두 가지 위치 컨벤션이다.

```ts
// border 있는 컴포넌트 (Button, Field, Tabs)
focusRingInside = {
  outline: "2px solid var(--system-border-focus)",
  outlineOffset: "calc(-1 * var(--shape-border-width))",  // -1px — border 위에 정확히
};

// 작은 visible chrome (Checkbox, Switch, Chip, NavItem)
focusRingOutside = {
  outline: "2px solid var(--system-border-focus)",
  outlineOffset: "2px",  // 2px — 바깥으로 띄움
};
```

inside ring은 border 위치에 정확히 그려져 chrome 변동이 0 이다. outside ring은 바깥으로 떠 chrome과 분리 된다.

### Status Focus — 색만 다른 같은 ring

위 Color System § Status focus와 같은 결정이다.

이전: `outline: none; border-width: 2px;` → layout shift 발생
현재: `--studio-ui-system-border-focus` var override → 색만 다름, 메커니즘 동일

```css
.studio-ui-status-error:focus-visible {
  --studio-ui-system-border-focus: var(--studio-ui-status-error-500);
}
```

base focus와 status focus가 같은 outline 룰 을 쓴다. atom별로 status focus를 따로 처리할 필요가 없다. var만 다른 값을 가리키면 끝이다.

### Disabled / Loading — 같은 declaration, 다른 className

```css
.studio-ui-interaction-disabled,
.studio-ui-interaction-loading {
  opacity: 0.5;
  pointer-events: none;
}
```

완전히 같은 declaration 인데 분리해서 emit한 이유는 다음과 같다. DevTools에서 `.studio-ui-interaction-loading` 이 보이면 왜 비활성인지 즉시 알 수 있다 (네트워크 대기 중). 같은 클래스로 묶었다면 그 신호가 사라진다.

이것이 시스템의 작은 친절 이다. 같은 효과인데 디버깅 가능성 을 추가하기 위한 분리다.

### 협업 방향 — 일방향

Interaction은 다른 시스템 토큰을 읽기만 한다. 자신은 토큰을 노출하지 않는다.

- Color → hover 색 (overlay 또는 slot-shift), focus 색, status 색
- Shape → focus ring 두께, offset
- Motion → hover, focus, press, state 전환 시간

발동 게이트 역할이다. 결정의 교차점 에 별도 책임이 있다는 통찰이 4 번째 시스템을 만들었다.

---

## 한 줄 요약

> 시스템은 **"브라우저에 그려지는 모든 시각적 결정"** 을 **"결정 방식"** 에 따라 5 시스템과 각 시스템의 축으로 나눠 단일 소유한다. 개발자는 메뉴에서 고르고, 시스템이 일관성을 보장한다.

핵심 통찰을 정리하면 다음과 같다.

1. 토큰은 "속성" 이 아니라 **"결정 방식"** 으로 분류한다 (= 축)
2. 같은 속성도 결정 방식이 다르면 다른 축이다 (height의 dual 구조)
3. 값을 정의하지 않고 결정의 교차점에 책임이 있는 시스템도 있다 (Interaction)
4. 컴포넌트는 값 계산을 안 하고 클래스 이름만 결정한다
5. token으로 다룰 것과 prop으로 다룰 것의 경계가 명확하다
6. level / intent / role 같은 vocabulary가 size나 ms 같은 값 보다 우선이다. 사용자는 의미를 고른다.
