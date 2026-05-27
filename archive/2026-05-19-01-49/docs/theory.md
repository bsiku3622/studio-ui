# Theory

이 문서는 Studio UI 시스템의 왜 를 다룬다. 시스템이 무엇을 약속하는지, 그 약속이 어디서 출발해 어디로 흐르는지를 한 곳에 모은다. 구체적인 수치는 [Values](./reference/values.md), 구체적인 구현은 [Spec](./reference/spec.md), 시스템별 결정은 [Systems](./systems/color.md) 의 5 개 문서가 담당한다.

---

## 1. 시스템 목적

Studio UI는 Studio Baeks 브랜드의 시각 정체성 안에서 문서·대시보드·도구 류의 웹앱을 일관되고 신속하게 만들기 위해 존재한다. 다음 두 약속이 시스템의 출발점이다.

1. **모든 시각 결정은 토큰에서 온다** — raw hex, 임의 spacing, ad-hoc sizing은 금지된다. 컴포넌트가 값을 만들어내지 않는다.
2. **개발자가 선택해야 하는 것을 최소로 줄인다** — 한 컴포넌트의 결정은 `color`, `size`, `variant`, `status` 같은 의미 차원의 prop만 다룬다. shadow, padding, radius, fontSize 같은 형태 값은 `size` 한 prop으로 시스템이 일괄 결정한다.

두 약속이 깨지면 시스템이 시스템이 아니게 된다. 일관성이 개별 컴포넌트 작성자의 머리로 옮겨가고, 일주일 뒤 같은 사람이 같은 컴포넌트를 만들어도 다른 결정을 내리게 된다.

---

## 2. Studio Baeks 정체성 — Cream / Editorial

Studio UI의 시각 정체성은 warm cream과 neutral dark 두 톤으로 요약된다. light 모드 배경은 차갑지 않은 종이결 (`#faf9f7`) 이며, dark 모드 배경은 검정도 cream coffee도 아닌 light 모드의 글자색을 그대로 면으로 사용한 (`#1a1a1a`) inversion 톤이다. 글자와 인터랙션 overlay는 dark 모드에서도 warm cream tone을 유지해 정체성이 글자에 남는다. 8 색 palette가 이 두 톤 위에 적게, 결정적으로 등장한다.

| 측면 | 결정 |
|---|---|
| 톤 | light: warm cream / dark: neutral 짙은 회색 (`#1a1a1a`) + warm cream 글자. 검정·순백·차가운 회색 회피. |
| Palette 8 색 | terracotta · rust · mustard · sage · mauve · teal · sky · stone |
| Default primary | `terracotta` — 8 색 중 하나로 사용자가 변경 가능 |
| 폰트 | Pretendard Variable (sans) · JetBrains Mono (mono) · Bricolage Grotesque (display — editorial face, **display variant 한 자리만**. 한글은 Pretendard fallback) |
| 적합한 분야 | 도구·문서·대시보드 (body 13px의 Notion-스러운 인격) |

cream 톤이 결정되면 다음 결과가 따라온다.

- semantic / surface 색은 literal hex로 박힌다. palette에서 derive하지 않는다. generator의 평균 색조로 cream의 따뜻함이 깎이지 않게 하기 위함이다.
- interaction overlay는 warm rgba를 사용한다 (`rgba(40, 30, 20, 0.04)` light · `rgba(255, 245, 230, 0.04)` dark). 순흑·순백 alpha가 차가운 어색함을 만들기 때문이다.
- 8 accent 색의 OKLCH slot 값은 per-color hand-tuned다. 예를 들어 yellow는 perceptual로 더 밝아 보이도록 L=0.66 으로 낮췄고, neutral chroma는 0.010으로 잡았다. 단일 generator로는 이 균질성이 만들어지지 않는다.

자세한 톤 결정 이유는 [Values § 3](./reference/values.md) 에 있다.

---

## 3. 5 시스템 (quint)

시스템은 5 가지로 갈라진다. 각자 유일하게 책임지는 결정의 종류가 다르다. 추가로 medium 의존성에 따라 패키지가 갈라진다. `@studio-ui/core` 는 medium-agnostic, `@studio-ui/web` 는 medium-specific (= screen) 이다.

### medium 의 정의

medium 은 물리적 출력 매체 + 시야 거리 + input 양식 의 한 묶음이다. PPT/projector (3m 거리, remote input) 와 print (정적 출력) 는 web 과 본질이 다른 영역 — 별도 medium = 별도 패키지의 영역 (예: 미래의 `@studio-ui/ppt`).

**web mobile 은 같은 medium 의 viewport variant 다.** desktop web 과 같은 browser, 같은 web spec, 같은 input (touch 가 추가될 뿐), 작은 viewport 만 다르다. 별도 medium 이 아닌 같은 web medium 안 자연 적응. 사용자가 같은 URL 로 접근하므로 시스템은 한 묶음으로 응답 한다.

**Viewport parity.** mobile · tablet · desktop 의 3 viewport 는 같은 1급 시민. 어느 것도 시스템의 default 가 아니며, 시스템은 어떤 viewport 에서 시작해도 자연스러운 답을 갖는다. 첫 SaaS 앱이 모바일 primary 든 데스크탑 primary 든 같은 시스템 으로 답해야 한다.

이 결정의 결과:
- 모바일 전용 패키지 (`@studio-ui/mobile`) 없음. `@studio-ui/web` 가 세 viewport 다 책임진다.
- viewport 적응의 4 가지 메커니즘:
  - **Text variant 의 `clamp()`** — 글자 크기의 단조 변이 (mobile→desktop). Heading variants (display~h4) 가 clamp 자리.
  - **Layout 의 `flex/grid wrap`** — 자연 자식 reflow.
  - **Viewport-agnostic 어휘 컴포넌트** — Dock 같은 사례 (모든 viewport 에서 자기 역할).
  - **Layout prop 의 `ResponsiveValue<T>`** — `width={{ mobile: "full", tablet: "lg" }}` 같은 형태. 모든 Layoutable prop 이 `T | Partial<Record<Breakpoint, T>>` 받음. cascading min-width 메커니즘 — 단일 값은 모든 viewport, 객체 값은 필요한 breakpoint 만 override.
- Breakpoint 어휘 — `mobile (< 768px) · tablet (768~1279px) · desktop (≥ 1280px)`. 의미 중심 (디바이스), 절대값은 학생 앱 + SaaS dashboard 의 실용 범위.
- Heading variant 의 size 정체성 은 desktop fixed = clamp max, mobile fixed = clamp min 으로 자연 적응 (정체성의 핵심은 비율과 호흡, 절대값 자체가 아님).
- body 13px 의 Notion-스러운 인격 은 desktop 기준 결정 — mobile 에서는 14px (touchable 가독성). `TEXT_VARIANT_RESPONSIVE.body` 가 tablet+ 에서 13px 로 `@media` override (CSS var 없이 variant class 안에서).

| 시스템 | 책임 | 안 다루는 것 | 패키지 |
|---|---|---|---|
| **Color** | 색의 정의, 의미 부여, variant, 모드 전환 | 형태, 시간, boolean 상태 | `core` (medium-agnostic — OKLCH가 perceptual + brand) |
| **Shape** | 컴포넌트의 자기 모양 — 모서리(radius), 그림자, 여백(padding), 간격(gap), interactive height + container height/width, chrome text 크기, 글자의 시각 속성(variant·weight·tracking), 작은 시각 요소(Icon·Dot) 크기 | 색, 시간, 공간상의 위치(좌표) | `web` (medium-specific — screen 30cm 시야에 튜닝됨. PPT/projector는 자기 shape를 갖는다) |
| **Motion** | transition · animation의 길이, 곡선, 의미 매핑 | 무엇이 변하는지 (Color/Shape가 답한다) | `core` (medium-agnostic — 인터랙션 시간 감각은 medium 영향이 적다) |
| **Interaction** | hover, focus, disabled, loading의 발동 조건 | 색, 시간 (Color/Motion의 토큰을 읽기만 한다) | 분산 — 발동 조건 (`.is-interactive`, `disabled/loading` className) 은 `core`, atom의 자동 부착은 `web` |
| **Layout** | 컴포넌트의 공간상의 위치 — width, height, position, inset, zIndex, tilt (자기 기울기), colSpan (부모 Grid 자리), grow/shrink/selfAlign, clip/scroll, srOnly (자기 출현), display-mode (flex/grid), 자식 배치 (align, justify, wrap, columns, rows) | 모양 (Shape의 padding, radius 등), 색, 시간 | `web` (medium-specific — 공간 결정은 viewport에 종속. PPT slide는 자기 layout을 갖는다) |

trinity도 quad도 아닌 quint인 이유는 다음과 같다. Interaction과 Layout이 모두 다른 시스템의 결과를 어디에, 언제 적용할지 라는 메타 결정이지만, 답하는 질문이 다르다.

- **Interaction** — 상태로서의 발동 조건 (hover, focus, disabled, loading 같은 시간 축의 모달)
- **Layout** — 공간상의 위치 결정 (이 element가 viewport 안 어느 좌표·크기에 사는가)

Shape와 Layout의 분리는 가장 자주 헷갈리는 부분이다. 값 어휘는 공유될 수 있지만 질문이 다르다. `padding="md"` 는 Shape (내 모양) 이고, `inset="md"` 는 Layout (내 위치) 이다. 값은 같은 ladder일 수 있어도, 노출되는 prop의 책임은 별개다. 자세한 내용은 [Systems → Layout](./systems/layout.md) 에 있다.

협업의 방향은 일방향이다. 위 표의 받는 시스템이 주는 시스템의 토큰을 읽는다. 거꾸로는 없다. Color가 Motion을 모르고, Motion이 Color를 모른다. 패키지 차원에서도 일방향이다. `web → core` 만 허용되고, `core → web` 은 없다. layer (Tokens → Primitives → Atoms 등) 와 패키지 경계는 직교이므로 layer 정합성을 깨지 않는다.

### 값 어휘와 prop 책임의 분리

시스템 간 prop responsibility는 분리되지만, 값 어휘는 공유될 수 있다. Layout의 `inset` prop은 Shape의 ShapeSizes ladder를 값으로 빌리고, Layout의 `gap` prop (Stack/Inline/Grid의 container 책임) 도 Shape의 gap 토큰을 값으로 빌린다. 어휘는 한 곳에서만 정의하고, 책임은 시스템 경계로 분리한다.

---

## 4. 레이어 계층 (Tokens → Primitives → ... → Templates)

코드 단위에서 시스템은 6 layer로 쌓인다. 각 layer는 자기보다 아래 layer만 사용한다.

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

| Layer | 책임 | raw HTML 허용 | 거주 |
|---|---|---|---|
| **Tokens** | TS 상수. CSS var · 정적 CSS로 compile. 모든 색·크기·모션 값의 유일한 정의 위치 | — | `core` (color · motion · system · font) + `web` (shape · text · layout) |
| **Primitives** | `Box`, `Stack`, `Inline`, `Grid`, `Text` — 5 개 고정 (`Heading` 은 `Text` 로 흡수 — variant ⟂ `as` 태그) | ✓ (유일한 raw HTML 허용 레이어) | `web` |
| **Atoms** | 단일 인터랙션 / 표시 단위. Button, Field, Checkbox, Icon, Spinner, Avatar, Badge, Chip, NavItem, IconButton 등 | △ (root tag 1 회만 허용) | `web` |
| **Molecules** | Primitive + Atom 조합. Card, StatCard, TextField, AlertBanner, Tabs | ✗ | `web` |
| **Components** | Molecule + Atom 조합. 복잡한 상태 소유 가능. Modal, Sidebar, Table | ✗ | `web` |
| **Templates** | 레이아웃 전용. 컨텐츠 직접 소유 금지. *Frame 3 아키타입 (`AppFrame` · `PageFrame` · `FocusFrame`) + `Section` 컨텐츠 단위 | ✗ | `web` |

핵심 약속은 다음과 같다.

- **Tokens 이상 어디에서도 hex · CSS var literal 직접 사용 금지** — `tokens` 객체 (`tokens.color.semantic.fg` 등) 로만 참조한다.
- **Primitive 이상 raw HTML 금지** — `div`, `span`, `p`, `button`, `input` 직접 렌더 금지. 불가능해 보인다면 상위 레이어 또는 시스템 API가 불완전한 것이다. 로컬 hack 대신 시스템을 확장한다 (절대 규칙 4).
- **Atom의 root tag 1 회 raw 허용** — `<button>` (Button), `<input>` (Field) 등. atom 안의 다른 element는 Primitive 또는 다른 Atom으로 합성한다.

layer와 패키지 경계는 직교다. `web` 패키지 안에서 Primitives, Atoms, Molecules, Components, Templates가 모두 산다. `core` 패키지는 Tokens (color · motion · system · font) 만 갖는다.

---

## 5. 토큰 layer 아키텍처 (개요)

토큰은 4 layer로 쌓인다. 각 layer는 자기 위 layer만 본다.

```
L0 — palette (type registry)
      └ PaletteColors = "terracotta" | ... | "stone" (8 색 union)
      └ accent-slots.ts — per-color × per-mode literal OKLCH 보유 (codegen-only)

L1 — semantic / interaction / system / font (literal, mode-aware)
      └ semantic 6 키 (bg / fg / fgMuted / fgDisabled / border / borderStrong)
      └ interaction overlay 4 키 (hover / active / selected / dim)
      └ system (disabledOpacity + borderFocus alias)
      └ font (sans / mono / display)

L2 — accent slots / surface slots
      └ accent slot — 8 색 × 7 slot (100/200/300/400/500/600/700) literal OKLCH per mode (300 은 tonal.border 전용)
      └ surface — 4 levels (canvas / subtle / elevated / overlay) literal hex per mode

L3 — variant profile · resolveColorClassnames
      └ AccentColorProfile (4 variant × bg/bgHover/bgActive/fg/border)
      └ SurfaceColorProfile (3 variant — solid/outline/ghost, tonal 미적용)
      └ Status modifier
```

L0의 값은 codegen만 본다. L1 ~ L3는 PaletteColors 타입만 본다. 절대 규칙 5 (Palette 격리) 의 기계적 강제다.

상세는 [Systems → Color § 4](./systems/color.md) 에 있다. shape, motion, interaction layer는 각자 자기 시스템 문서에 정리돼 있다.

---

## 6. 컴포넌트 합성식

컴포넌트의 시각 결과는 5 시스템의 곱이다.

```
App       = isDark × primaryColor × statusColors                     (Provider, 1 회)
Component = Color(color × variant × status)
          × Shape(size + 개별 padding/radius/gap/shadow)
          × Motion(role)
          × Interaction(disabled/loading + .is-interactive opt-in)
          × Layout(width/height · position/inset/zIndex/tilt · grow/shrink/selfAlign · clip/scroll · srOnly)
```

각 시스템의 입력은 다음과 같다.

- **Color** — `<Button color="primary" variant="solid" status="error">` 의 3 prop
- **Shape** — 컴포넌트의 `size` (자기 위계 ladder에서 한 단계 선택) + `padding`, `paddingX`, `paddingY`, `radius`, `gap` 개별 override + Box의 `shadow`
- **Motion** — atom의 정적 CSS가 빌드 시 `motionTokens.{role}` 을 ms · cubic-bezier로 인라인한다
- **Interaction** — atom이 `studio-ui-is-interactive` 클래스를 자동 부착하고, `disabled` / `loading` prop으로 modifier를 부착한다
- **Layout** — Box가 forward하는 layout prop의 합집합. `width`, `height`, `minWidth`, `maxWidth`, `minHeight` (intent + ladder), `position`, `inset`, `insetTop/Right/Bottom/Left`, `zIndex` (tier), `tilt` (회전 — 자기 자리 가족), `colSpan` (부모 Grid 에서 차지할 column 수 — grid 자식 자리), `grow`, `shrink`, `selfAlign`, `clip`, `scroll`. display-mode 권한 (`align`, `justify`, `wrap`, `columns`, `rows`, `rowGap`, `columnGap`) 은 Stack/Inline/Grid의 자기 정체성에 한정되며 forward되지 않는다.

이 식 안에서 결정해야 할 것은 컴포넌트마다 위의 prop뿐이다. 색 hex도, 시간 ms도, raw CSS 위치값도 만질 일이 없다.

이 곱의 따름정리: **`.css.ts` 는 구조만 소유한다.** Color (`color × variant × status`) 는 `resolveColorClassnames` 가 className으로 소유하고, `.css.ts` 는 layout · 치수 · radius · font weight 같은 *구조* 만 담는다. `.css.ts` 가 색 기본값 (bg / fg / border / hover / active) 을 직접 박으면 Color 시스템의 소유권을 침범한 것이며 (절대 규칙 2 위반), 그 색은 `resolveColorClassnames` 가 부르는 variant로 표현해야 한다. 인터랙티브 atom의 default도 예외 없다 — 예: 선택형 마커는 non-active = `surface canvas outline/ghost`, active = `accent primary tonal` 로 resolver가 부른다 (자세히는 [Color § 4](./systems/color.md) · [Interaction § 5](./systems/interaction.md)). 여러 `.css.ts` 가 공유하는 *구조* 보일러플레이트는 `web/internal/recipes.ts` 의 StyleRule / builder로 추출하되 **의미 단위 클러스터만** 추출한다 (미세 2 줄 반복은 가독성을 위해 그대로 둔다).

---

## 7. ShapeSizes — 컴포넌트 위계 vocabulary (App-level toggle이 아니다)

5 단 ladder (`xs`, `sm`, `md`, `lg`, `xl`) 는 App 단위 size toggle이 아니다. **각 컴포넌트가 자기 자연스러운 단계에 default로 앉는 위계 vocabulary** 다.

| 컴포넌트 | default size | 의미 |
|---|---|---|
| Button | `md` | 일반 액션 — 32px height (anchor 동결) |
| Chip | `sm` | 작은 인터랙티브 마커 — 28px height |
| Badge | `xs` | 비-인터랙티브 라벨 — 26px height |
| Card · Section | (자체 padding) | block-level 컨테이너 |
| 큰 CTA | `xl` | 강조 액션 — 40px height |

Marketing/잡지 표지의 압도적 한 호흡 (96px section padding 등) 은 ShapeSizes ladder 가 아니라 **layout-level scale** (`tokens.layout.section`) 로 격리. Section template 만 직접 호출하고, 일반 컴포넌트 prop ladder 는 5단 어휘로 유지.

### intent split — 같은 size, 다른 의미

같은 ladder 단계라도 *interactive chrome* 과 *block container* 는 자릿수가 다르다. Button md(32px)와 Card md(144px)는 둘 다 "md" 지만 같은 값일 수 없다. 그래서 `height`·`width`·`padding` 축은 `axis.size.intent` 로 갈라진다 — `tokens.shapes.height.md.interaction` (chrome) vs `.layout` (container). `gap`·`fontSize`·`dot` 은 intent 분기가 불필요해 flat 이다.

### ratio bucket — ladder 곡선의 단일 출처

5 단 축은 *둘 중 하나* 의 곡선만 쓴다. "지 알아서 값 갖는 자리" 를 최소화하기 위함이다.

- **loose** (rung ×1.5, span ×5) — 극단이 실제로 쓰이는 축. 컨테이너·간격은 진짜 크게 변한다.
- **tight** (rung ×1.12, span ×1.57) — 5 단이 미세 위계인 축. chrome 은 차분하게 변한다 (큰 CTA 도 40px — calm 인격).

**ratio 는 intent 의 함수다** — interaction → tight, layout → loose. intent split 축은 자동 결정되고, flat 축만 성격으로 배정 (fontSize·dot = chrome → tight, gap = 큰 변동 → loose). anchor (md) 는 컴포넌트 default 로 동결, layout-size 축 (height·width 의 layout) 은 컴포넌트 default 가 없어 endpoint-driven. ratio 가 안 맞는 자리 (shadow) 만 standalone hand-set. 이 비대칭의 한 사례가 `radius` — interactive chrome 에선 size 차이가 안 보여 단일 6px, container surface 에선 보여 3 단.

(`interaction`/`layout` 은 작업용 가칭 — 어휘 확정 시 이 문서와 [Shape System](./systems/shape.md) 을 함께 갱신한다.)

사용자는 `<Button size="lg">` 처럼 다른 단계를 선택할 수 있다. 단 한 화면에 같은 카테고리의 컴포넌트가 다른 size로 섞이면 일관성이 깨진다. size 선택은 위계적 의도가 있을 때만 한다.

**App-level scale toggle은 없다.** 이전 설계의 `appScale` Provider prop은 폐기됐다. cream/editorial의 한 호흡 미적 정체성은 각 단계의 절대값으로 한 번 굳어져 있고, 그것을 앱 단위로 흔드는 단일 prop은 정체성을 약화시킨다. 다른 medium (PPT/projector의 3~5m 시야 등) 은 자기 패키지의 자기 shape를 갖는다 (예: 미래의 `@studio-ui/ppt`).

**모든 size 토큰은 rem 단위다.** base 16px. browser 또는 OS의 폰트 크기를 키우면 시스템 전체가 비례 확대된다 (접근성 기본 작동).

---

## 8. Provider의 결정 단위

Provider는 값을 만들지 않는다. globals.css에 이미 깔린 var의 포인터를 다시 가리키거나 `<html>` attribute를 토글할 뿐이다.

| Prop | 효과 | 적용 위치 |
|---|---|---|
| `isDark` | `[data-theme=dark]` attribute 토글 | `<html>` |
| `primaryColor` | `--studio-ui-accent-primary-{slot}` 6 var + `--studio-ui-system-border-focus` 를 선택 색에 alias | `<html>` inline style |
| `statusColors` | `--studio-ui-status-{status}-{slot}` 부분 override | `<html>` inline style |

Provider는 **DOM wrapper를 만들지 않는다**. `<>{children}</>` 만 반환하고, `document.documentElement.style.setProperty` 로 side-effect를 일으킨다. App root의 layout에 영향이 0이다.

자세한 동작은 [Spec § 5](./reference/spec.md) 에 있다.

---

## 9. 빌드 / 런타임 분리

```
[빌드 타임]
  tokens/*.ts ─┬─→ vanilla-extract (.css.ts)
              │     └ core/styles/theme.css.ts  → globals.css (color · motion · system · font)
              │     └ web/styles/theme.css.ts   → globals.css (shape · text)
              │     └ atom/*.css.ts             → atom CSS (motion 값 인라인)
              │
              ├─→ tokens/helpers.ts (walkValues + buildVarTree)
              │     ├─ theme.css.ts가 walk → CSS var 정의
              │     └─ tokens.ts가 build → tokens.shapes.height.md.interaction = "var(...)" 참조 객체
              │
              └─→ resolvers/*.ts (타입만 import)

[런타임]
  Provider mount
    ├─ <html data-theme>
    └─ <html>.style — primary alias + statusColors override

  Component render
    └─ resolveXxxClass(props) → className 문자열
       → className 부착 → 브라우저가 이미 파싱한 CSS 룰 적용
```

핵심은 다음과 같다.

- **값 계산은 빌드에서 끝난다** — palette OKLCH, shape rem 값, motion ms 모두 빌드 시 정적 CSS에 박힌다.
- **JS 번들에는 토큰 값이 거의 없다** — `motionTokens` 객체는 vanilla-extract가 dead-code-eliminate한다. 색·형태는 처음부터 CSS var로만 존재한다.
- **한 곳의 VALUES 트리에서 두 산출물이 자동 도출된다** — `walkValues` 가 globals.css의 var 정의를 만들고, `buildVarTree` 가 `tokens.X.Y` 참조 객체를 만든다. 이름이 기계적으로 일치한다. 코드 어디서도 raw `var(...)` 문자열을 쓰지 않는다.
- **런타임은 클래스 이름 문자열만 결정한다** — resolver 5 종 모두 순수 함수다.

`vanilla-extract + Vite` 를 쓰는 이유는 이 그림의 기계적 실현이다. 자세한 도구 결정은 [Stacks](./reference/stacks.md) 에 있다.

---

## 10. 절대 규칙 5

1. **TS 토큰만** — raw hex, CSS var literal, inline style을 통한 색·크기·시간 직접 주입을 금지한다. TS 상수가 유일한 정의 위치다. 컴포넌트는 `tokens.color.X.Y`, `tokens.shapes.height.md.interaction` 같은 참조 객체로만 접근한다.
2. **CSS 클래스만** — 런타임 컴포넌트는 `resolveXxxClass()` 결과 className만 적용한다. inline style로 토큰 값 주입은 금지된다.
3. **Primitive 이상 raw HTML 금지** — Molecule부터는 `div`, `span`, `p`, `button`, `input` 직접 렌더가 금지된다. Primitive 또는 Atom으로 합성한다. Atom은 자기 root에 한해 raw HTML을 1 회 허용한다.
4. **확장, 우회 금지** — 요구사항이 시스템으로 표현되지 않을 경우 layer 또는 토큰을 확장한다. 로컬 스타일로 해결하지 않는다.
5. **Palette 격리** — `tokens/palette.ts` 와 `tokens/accent-slots.ts` 의 값은 codegen한 모듈만 import한다. resolver, provider, 컴포넌트가 직접 import할 경우 빌드가 fail한다 (eslint `no-restricted-imports` 강제 + 패키지 인터페이스 차단).

이 5 규칙은 시스템 약속의 최소 집합 이다. 한 줄을 빼면 어떤 약속이 명시적으로 깨진다.

---

## 11. 이론 동기화

API, naming, 레이어 소유권, 토큰 구조가 바뀌면 같은 작업에서 이 문서와 5 system 문서를 함께 갱신한다. 코드와 이론이 따로 놀면 이론이 죽는다. 결국 누구도 보지 않는 헌장이 되어, 일관성을 강제하는 유일한 합의가 사라진다.
