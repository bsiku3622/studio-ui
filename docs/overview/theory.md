---
title: Theory
section: Overview
status: draft
---

# Theory

Studio UI 의 개념 모델을 정의한다. 무엇을 시스템으로 보고, 어떤 책임을 어디에 두는지를 정의한다. 이 문서가 정본 (SSOT) 이다. *왜 이렇게 설계했는가* 는 [Philosophy](./philosophy.md), *codegen · vanilla-extract · resolver · emit pass · build/runtime* 같은 구현 청사진은 [Developer Docs](/developer-docs) 가 맡는다.

## Identity

시각 정체성은 **Modern Editorial & Quiet Cream** 이다. light 모드 배경은 종이결의 따뜻한 크림 (`#faf9f7`), dark 모드 배경은 검정이 아니라 light 의 글자색을 면으로 쓴 짙은 회색 (`#1a1a1a`) 이다. 글자와 인터랙션 overlay 는 dark 에서도 warm cream tone 을 유지해 정체성이 글자에 남는다. 8 색 palette 는 이 두 톤 위에 적게, 결정적으로 등장한다.

| 측면 | 결정 |
|---|---|
| 톤 | light: warm cream / dark: 짙은 회색 + warm cream 글자. 검정 · 순백 · 차가운 회색 회피 |
| Palette 8 색 | terracotta · rust · mustard · sage · mauve · teal · sky · stone |
| Default primary | `terracotta` (8 색 중 변경 가능) |
| 폰트 | Pretendard Variable (sans) · JetBrains Mono (mono) · Bricolage Grotesque (display) |
| 적합한 분야 | 도구 · 문서 · 대시보드 (body 14px 의 차분한 인격) |

위 hex 와 px 는 개념을 지탱하는 anchor 상수다. 8 색 OKLCH slot · surface hex · overlay rgba 의 수치 정본은 [Tokens / Color](../tokens/color.md) 가 가진다. 왜 이 정체성인가는 [Philosophy](./philosophy.md).

## The five systems

시스템은 다섯 가지로 나뉜다. 각자 다른 종류의 결정을 맡고, 협업은 일방향이다. 받는 시스템은 주는 시스템의 토큰을 *읽기만* 한다.

| 시스템 | 책임 | 안 다루는 것 | 패키지 |
|---|---|---|---|
| **Color** | 색의 정의 · 의미 · variant · 모드 전환 | 형태 · 시간 · boolean 상태 | `core` |
| **Shape** | 자기 모양 — radius · shadow · padding · gap · height · width · chrome text · typography · 작은 시각 요소 | 색 · 시간 · 공간상 위치 | `web` |
| **Motion** | transition · animation 의 길이 · 곡선 · 의미 (role) | 무엇이 변하는지 (Color/Shape 의 자리) | `core` |
| **Interaction** | hover · focus · disabled · loading 의 발동 조건 | 색 · 시간 (Color/Motion 토큰 읽기만) | 분산 |
| **Layout** | 공간상 위치 — width/height · position/inset/zIndex · tilt · colSpan · grow/shrink · clip/scroll · srOnly · 자식 배치 | 모양 · 색 · 시간 | `web` |

trinity 나 quad 가 아니라 quint 인 이유가 있다. Interaction 과 Layout 은 둘 다 *다른 시스템의 결과를 어디에 · 언제 적용할지* 를 다루지만 질문이 다르다. Interaction 은 시간 축의 상태와 발동 조건을, Layout 은 공간 축의 위치를 다룬다.

Shape 와 Layout 의 분리는 가장 자주 헷갈리는 자리다. `padding="md"` 는 Shape (내 모양), `inset="md"` 는 Layout (내 위치) 이다. 값 어휘 (ShapeSizes ladder) 는 공유되어도 prop 의 책임은 별개다.

### medium 과 viewport

medium 은 물리적 출력 · 시야 거리 · input 양식을 묶은 단위다. PPT · projector · print 는 web 과 본질이 다른 medium 이므로 별도 패키지의 영역이다. 반면 web 의 mobile 은 같은 medium 안의 viewport variant 다. `studio-ui` 은 mobile · tablet · desktop 세 viewport 를 한 묶음으로 다룬다. 셋은 같은 1 급 시민이고, 어느 것도 시스템의 default 가 아니다 (viewport parity).

## The six layers

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

각 레이어는 자기보다 아래만 사용한다.

| Layer | 책임 | raw HTML | 거주 |
|---|---|---|---|
| **Tokens** | 모든 색 · 크기 · 모션 값의 유일한 정의 위치 | — | `core` + `web` |
| **Primitives** | `Box · Stack · Inline · Grid · Text` — raw HTML 을 렌더하는 유일 레이어 | ✓ | `web` |
| **Atoms** | 단일 인터랙션 / 표시 단위 (30 종) | △ (root tag 1 회) | `web` |
| **Molecules** | Primitive + Atom 합성 (22 종) | ✗ | `web` |
| **Components** | 복잡한 상태 소유 가능 (19 종) | ✗ | `web` |
| **Templates** | 레이아웃 전용. 컨텐츠 직접 소유 금지 (4 종) | ✗ | `web` |

레이어와 패키지 경계는 직교한다. `web` 안에 Primitives ~ Templates 가 있고, `core` 는 Tokens 의 일부 (medium-agnostic 한 Color · Motion · System · Font) 와 resolver 일부만 갖는다. 의존 방향은 `web → core` 만 허용한다. 어느 레이어에서 만들지의 실전 길잡이는 [Library / Layers](../library/layers.md).

## Token layers (L0–L3)

토큰은 4 layer 로 쌓인다. 각 layer 는 자기 위 layer 만 본다.

```
L0 — palette (type registry) · accent-slots (per-color × mode literal OKLCH, codegen 전용)
L1 — semantic / interaction / system / font (literal, mode-aware)
L2 — accent slots / surface slots
L3 — variant profile · resolveColorClassnames
```

L0 의 raw 값은 codegen 단계에서만 쓰이고, L1 ~ L3 는 PaletteColors 타입만 참조한다. 절대 규칙 5 (Palette 격리) 가 이 layering 에서 나온다. 이 구조를 emit · codegen 하는 방법은 [Developer Docs](/developer-docs) 가 다룬다.

## Composition formula

컴포넌트의 시각 결과는 5 시스템의 곱이다.

```
App       = isDark × primaryColor × statusColors                  (Provider, 1 회)
Component = Color(color × variant × status)
          × Shape(size + 개별 padding/paddingX/paddingY/radius/gap/measure + Box 의 shadow/texture)
          × Motion(role)
          × Interaction(disabled/loading + .is-interactive opt-in)
          × Layout(width/height · position/inset/zIndex · tilt · grow/shrink/selfAlign/colSpan · clip/scroll · srOnly)
```

이 식 안에서 정할 것은 컴포넌트마다 위 prop 뿐이다. 색 hex · 시간 ms · raw 위치값을 만질 일이 없다.

## ShapeSizes ladder

5 단 ladder (`xs · sm · md · lg · xl`) 는 App 단위 size toggle 이 아니다. 각 컴포넌트가 자기 자연스러운 단계에 default 로 앉는 위계 어휘다: Button=md, Chip=sm, Badge=xs.

Modern Editorial & Quiet Cream 의 한 호흡 미적 정체성은 각 단계의 절대값으로 한 번 굳어져 있다. App-level scale toggle 은 없다. 같은 ladder 단계라도 interactive chrome 과 block container 는 자릿수가 달라 `axis.size.intent` 로 갈라진다. Button md 의 height 32px 와 Card md 의 height 144px 가 그 차이다. 절대값 · ratio bucket · intent split 의 수치 정본은 [Tokens / Shape](../tokens/shape.md). 모든 size 토큰은 rem (base 16px) 이라 browser 나 OS 의 폰트 크기를 키우면 비례 확대된다.

## The five hard rules

두 철학을 코드 차원에서 강제하는 최소 집합이다. 이 다섯 가지가 규약의 정본이며, Philosophy 등 다른 문서는 링크만 둔다.

1. **TS 토큰만** — raw hex · CSS var literal · inline style 의 색 · 크기 · 시간 직접 주입 금지. TS 상수가 유일한 정의 위치. 컴포넌트는 `tokens.color.X.Y` · `tokens.shapes.height.md.interaction` 같은 참조 객체로만 접근한다.
2. **CSS 클래스만** — 런타임 컴포넌트의 스타일은 생성된 className 으로 적용된다. inline style 로 토큰 값을 주입하지 않는다.
3. **Primitive 이상 raw HTML 금지** — Molecule 부터 `div · span · p · button · input` 직접 렌더 금지. Primitive 또는 Atom 으로 합성한다. Atom 은 자기 root 에 한해 raw 1 회.
4. **확장, 우회 금지** — 요구가 시스템으로 표현 안 되면 layer 나 토큰을 확장한다. 로컬 스타일로 해결하지 않는다.
5. **Palette 격리** — `tokens/palette.ts · tokens/accent-slots.ts` 의 raw 값은 codegen 단계에서만 참조된다. resolver · provider · 컴포넌트는 이 파일을 직접 import 하지 않는다.

이 규칙이 어떻게 강제되는가, 즉 lint 규칙 · 빌드 차단 · 패키지 export 경계는 [Developer Docs](/developer-docs) 가 정본이다.

### `style` prop 의 escape-hatch 경계

`Box` · `Text` 를 포함한 모든 컴포넌트는 `style` prop 을 받아 DOM 으로 통과시킨다. 시스템은 이 자리를 닫지 않는다. 런타임에 결정되는 좌표 (Popover 의 `top/left`), 사용자 데이터로 들어오는 column 폭 (`<col style={{ width: userWidth }}>`) 처럼 className 으로 미리 굳힐 수 없는 *구조적 · 동적* CSS 의 자리가 필요하기 때문이다. 다만 한 가지는 막힌다. **`tokens.X.Y` 같은 토큰값을 `style` 에 넣는 것** 은 규칙 1 · 2 위반이다. 토큰값은 형태 prop 으로만 적용한다.

## Next

- [Philosophy](./philosophy.md)
- [Foundations](../foundations/color.md)
- [Library / Layers](../library/layers.md)
