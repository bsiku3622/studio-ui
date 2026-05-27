---
title: Theory
section: Overview
status: draft
---

# Theory

이 문서는 시스템의 개념 모델 그 자체다. "무엇이 시스템인가" 의 정의이며, 모델에 대해서는 이 문서가 정본(SSOT)이다. 왜 이렇게 믿는지는 [Philosophy](./philosophy.md), 어떻게 구현되는지(codegen · vanilla-extract · resolver · build/runtime · 토큰 emit)는 [Developer Docs / Architecture · Tokens](./tour-guide.md) 가 맡는다.

## Identity

Studio UI 의 시각적 정체성은 **Modern Editorial & Quiet Cream** 이다. light 모드 배경은 종이결의 따뜻한 크림(`#faf9f7`), dark 모드 배경은 검정이 아니라 light 의 글자색을 면으로 쓴 짙은 회색(`#1a1a1a`)이다. 글자와 인터랙션 overlay 는 dark 에서도 warm cream tone 을 유지해 정체성이 글자에 남는다. 8 색 palette 가 이 두 톤 위에 적게, 결정적으로 등장한다.

| 측면 | 결정 |
|---|---|
| 톤 | light: warm cream / dark: 짙은 회색 + warm cream 글자. 검정 · 순백 · 차가운 회색 회피 |
| Palette 8 색 | terracotta · rust · mustard · sage · mauve · teal · sky · stone |
| Default primary | `terracotta` (8 색 중 변경 가능) |
| 폰트 | Pretendard Variable (sans) · JetBrains Mono (mono) · Bricolage Grotesque (display) |
| 적합한 분야 | 도구 · 문서 · 대시보드 (body 13px 의 차분한 인격) |

> 위 hex · px 는 개념을 지탱하는 anchor 상수다. 정체성 결정의 모든 수치(8 색 OKLCH slot · surface hex · overlay rgba)는 [Tokens / Color](../tokens/color.md) 가 정본이다. 왜 이 정체성인가는 [Philosophy](./philosophy.md).

## The five systems

시스템은 5 가지로 갈라진다. 각자 유일하게 책임지는 결정의 종류가 다르다. 협업은 일방향 — 받는 시스템이 주는 시스템의 토큰을 읽기만 한다. 거꾸로는 없다.

| 시스템 | 책임 | 안 다루는 것 | 패키지 |
|---|---|---|---|
| **Color** | 색의 정의 · 의미 · variant · 모드 전환 | 형태 · 시간 · boolean 상태 | `core` |
| **Shape** | 자기 모양 — radius · shadow · padding · gap · height/width · chrome text · typography · 작은 시각요소 | 색 · 시간 · 공간상 위치 | `web` |
| **Motion** | transition · animation 의 길이 · 곡선 · 의미(role) | 무엇이 변하는지 (Color/Shape) | `core` |
| **Interaction** | hover · focus · disabled · loading 의 발동 조건 | 색 · 시간 (Color/Motion 토큰 읽기만) | 분산 |
| **Layout** | 공간상 위치 — width/height · position/inset/zIndex · tilt · colSpan · grow/shrink · clip/scroll · srOnly · 자식 배치 | 모양 · 색 · 시간 | `web` |

trinity · quad 가 아니라 quint 인 이유는 다음과 같다. Interaction 과 Layout 둘 다 "다른 시스템의 결과를 어디에 · 언제 적용할지" 의 메타 결정이지만 질문이 다르다. Interaction 은 시간 축의 상태(발동 조건), Layout 은 공간 축의 위치다. Shape 와 Layout 의 분리가 가장 자주 헷갈린다 — `padding="md"` 는 Shape(내 모양), `inset="md"` 는 Layout(내 위치)이다. 값 어휘(ShapeSizes ladder)는 공유될 수 있어도 prop 의 책임은 별개다.

**medium 과 viewport.** medium 은 물리적 출력 + 시야 거리 + input 양식의 한 묶음이다. PPT · projector · print 는 web 과 본질이 다른 별도 medium = 별도 패키지의 영역이다. 단 web mobile 은 같은 medium 의 viewport variant 다 — `@studio-ui/web` 가 mobile · tablet · desktop 세 viewport 를 한 묶음으로 책임진다. 셋은 같은 1급 시민이고 어느 것도 시스템의 default 가 아니다 (viewport parity).

## The six layers

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

각 레이어는 자기보다 아래만 사용한다.

| Layer | 책임 | raw HTML | 거주 |
|---|---|---|---|
| **Tokens** | 모든 색 · 크기 · 모션 값의 유일한 정의 위치 | — | `core` + `web` |
| **Primitives** | `Box · Stack · Inline · Grid · Text` — raw HTML 을 렌더하는 유일 레이어 | ✓ | `web` |
| **Atoms** | 단일 인터랙션/표시 단위 | △ (root tag 1 회) | `web` |
| **Molecules** | Primitive + Atom 합성 | ✗ | `web` |
| **Components** | 복잡한 상태 소유 가능 | ✗ | `web` |
| **Templates** | 레이아웃 전용. 컨텐츠 직접 소유 금지 | ✗ | `web` |

레이어와 패키지 경계는 직교다 — `web` 안에 Primitives~Templates 가 다 살고, `core` 는 Tokens 일부만 갖는다. 의존 방향은 `web → core` 만 허용된다. 어느 레이어에서 만들지의 실전 길잡이는 [Library / Layers](../library/layers.md) 에 있다.

## Token layers (L0–L3)

토큰은 4 layer 로 쌓인다. 각 layer 는 자기 위 layer 만 본다.

```
L0 — palette (type registry) · accent-slots (per-color×mode literal OKLCH, codegen 전용)
L1 — semantic / interaction / system / font (literal, mode-aware)
L2 — accent slots / surface slots
L3 — variant profile · resolveColorClassnames
```

L0 의 값은 codegen 만 본다. L1~L3 는 PaletteColors 타입만 본다 — 이것이 절대 규칙 5(Palette 격리)의 기계적 강제다. 이 구조가 모델이다. 구조를 emit · codegen 하는 방법은 [Developer Docs / Tokens](./tour-guide.md) 가 다룬다.

## Composition formula

컴포넌트의 시각 결과는 5 시스템의 곱이다.

```
App       = isDark × primaryColor × statusColors                  (Provider, 1 회)
Component = Color(color × variant × status)
          × Shape(size + 개별 padding/paddingX/paddingY/radius/gap + Box 의 shadow)
          × Motion(role)
          × Interaction(disabled/loading + .is-interactive opt-in)
          × Layout(width/height · position/inset/zIndex · grow/shrink/selfAlign · clip/scroll · srOnly)
```

이 식 안에서 정할 것은 컴포넌트마다 위 prop 뿐이다. 색 hex · 시간 ms · raw 위치값을 만질 일이 없다.

따름정리 — `.css.ts` 는 구조만 소유한다. Color(`color × variant × status`)는 `resolveColorClassnames` 가 className 으로 소유하고, `.css.ts` 는 layout · 치수 · radius · weight 같은 구조만 담는다. `.css.ts` 가 색 기본값을 직접 박으면 Color 시스템의 소유권 침범이며 절대 규칙 2 위반이다.

## ShapeSizes

5 단 ladder(`xs · sm · md · lg · xl`)는 App 단위 size toggle 이 아니다. 각 컴포넌트가 자기 자연스러운 단계에 default 로 앉는 위계 어휘다 (Button=md, Chip=sm, Badge=xs). 사용하는 사람은 `size` 로 다른 단계를 고를 수 있지만, 한 화면에 같은 종류가 다른 size 로 섞이면 일관성이 깨진다.

Modern Editorial & Quiet Cream 의 한 호흡 미적 정체성은 각 단계의 절대값으로 한 번 굳어져 있다. App-level scale toggle 은 없다. 같은 ladder 단계라도 interactive chrome 과 block container 는 자릿수가 달라 `axis.size.intent` 로 갈라진다 (Button md 32px ≠ Card md). 절대값 · ratio bucket · intent split 의 수치 정본은 [Tokens / Shape](../tokens/shape.md). 모든 size 토큰은 rem (base 16px) 이라 browser/OS 폰트 크기를 키우면 비례 확대된다.

## The five hard rules

두 철학을 코드 차원에서 강제하는 최소 집합이다. 이 다섯이 규약의 정본이며, Philosophy 등 다른 문서는 링크만 둔다.

1. **TS 토큰만** — raw hex · CSS var literal · inline style 의 색 · 크기 · 시간 직접 주입 금지. TS 상수가 유일한 정의 위치. 컴포넌트는 `tokens.color.X.Y` · `tokens.shapes.height.md` 같은 참조 객체로만 접근한다.
2. **CSS 클래스만** — 런타임 컴포넌트는 `resolveXxxClass()` 결과 className 만 적용한다. inline style 로 토큰 값 주입 금지.
3. **Primitive 이상 raw HTML 금지** — Molecule 부터 `div · span · p · button · input` 직접 렌더 금지. Primitive/Atom 으로 합성한다. Atom 은 자기 root 에 한해 raw 1 회.
4. **확장, 우회 금지** — 요구가 시스템으로 표현 안 되면 layer/토큰을 확장한다. 로컬 스타일로 해결하지 않는다.
5. **Palette 격리** — `tokens/palette.ts · accent-slots.ts` 의 값은 codegen 한 모듈만 import 한다. resolver · provider · 컴포넌트가 import 하면 빌드가 실패한다.

## Theory sync

API · naming · 레이어 소유권 · 토큰 구조가 바뀌면 같은 작업에서 이 문서와 영향 받는 [Foundations](../foundations/color.md) 를 갱신한다. 수치 정본은 [Tokens](../tokens/README.md) 한 곳이며, Systems 문서는 anchor 상수만 인라인하고 정본 각주를 단다. 코드와 이론이 따로 놀면 이론이 죽고, 일관성을 강제하는 유일한 합의가 사라진다.

## Next

- 시스템 철학 → [Philosophy](./philosophy.md)
- 시스템별 상세 → [Foundations](../foundations/color.md)
- 어느 레이어에서 만들까 → [Library / Layers](../library/layers.md)
