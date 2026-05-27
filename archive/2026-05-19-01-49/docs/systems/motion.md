# Motion System

> **거주 패키지**: `@studio-ui/core`. medium-agnostic이다 (인터랙션 시간 감각은 medium 영향이 적다).

## 1. Overview

Motion System은 컴포넌트가 화면에서 변화할 때의 모든 시간 을 단독으로 책임진다. transition의 길이, easing curve, 어떤 인터랙션이 어떤 시간 패턴을 갖는지의 의미 매핑 이 모두 이 시스템에 들어 있다. hover가 부드럽게 깔리는 80ms인지, modal이 들어올 때 240ms decelerate인지가 모두 이 시스템의 결정이다.

이 시스템이 하지 않는 일은 다음과 같다. 색 결정 (hover의 색 은 Color), 형태 결정, 무엇을 transition할지 (`transition-property` 의 속성명은 컴포넌트 정적 CSS가 정한다). Motion은 얼마나 오래 와 어떤 곡선 만 답한다.

네 시스템 중 가장 작고 의도적으로 가장 단순하다. 시간은 색·형태처럼 다축 결정이 필요하지 않다. 단 시간이 발동하는 조건 은 Interaction 시스템이 답한다 (`.is-interactive` opt-in, [Interaction System § 2](./interaction.md)).

---

## 2. 핵심 개념 (Concepts)

Motion은 **2 레이어** 로 구성된다.

| 레이어 | 무엇을 정의 | 형태 |
|---|---|---|
| **Primitive** | duration 5 종 + easing 3 종 + loop duration 2 종 | 1D 단순 토큰. ms 값, cubic-bezier 값. |
| **Semantic Token** | hover, focus, press, state, enter, exit 6 종 | Primitive 두 개를 묶은 `{ duration, easing }` (+ `enter`·`press` 는 transform `offset`·`scale`). |

컴포넌트는 **반드시 Semantic Token만** 참조한다. Primitive 직접 사용은 금지된다 (이유는 § 4).

### Duration primitive

| 이름 | 값 | 용도 |
|---|---|---|
| `instant` | `0ms` | 시각적으로 거의 동시 (피드백 즉시) |
| `fast` | `80ms` | 짧은 micro-interaction (hover overlay, press) |
| `base` | `160ms` | 일반적 state 전환 (toggle, select, 색·border 변화) |
| `moderate` | `240ms` | 진입 모션 (modal, drawer enter) |
| `slow` | `360ms` | 큰 면적의 변화 (page transition, large overlay) |

### Easing primitive

| 이름 | 값 | curve 의도 |
|---|---|---|
| `standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | symmetric — state 변화 (양쪽 같은 가속도) |
| `decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | 끝이 부드러움 — enter (사용자 시야로 들어옴) |
| `accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | 시작이 부드러움 — exit (시야에서 빠져나감) |

수치 자체보다 수치 간 관계 (instant → fast 큰 도약, fast → base 2×, base → moderate 1.5×) 가 시스템 일관성이다. easing 곡선은 Material Motion 표준 셋이다.

### Loop duration primitive

무한 반복 애니메이션 (spinner 회전 · skeleton pulse) 의 **1 주기** 다. transition duration 과 별도 축 — transition 은 *상태 전이* 시간, loop 는 *반복 주기*. 두 축을 합치면 `slow` (360ms) 상한이 루프 주기를 막는다.

| 이름 | 값 | 용도 |
|---|---|---|
| `spin` | `900ms` | Spinner 회전 1 바퀴 |
| `pulse` | `1400ms` | Skeleton pulse 1 주기 |

duration · easing 과 달리 loop 는 Semantic Token 으로 합성되지 않는다 — 루프 주기는 그 자체가 의미다. 컴포넌트가 `tokens.motion.loop.{spin,pulse}` 로 직접 참조한다.

### Semantic Token (motion.\*)

| 이름 | 조합 | 컴포넌트 상황 |
|---|---|---|
| `motion.hover` | `fast` × `standard` | hover overlay 깔림 (Surface) |
| `motion.focus` | `fast` × `standard` | focus ring 등장 |
| `motion.press` | `instant` × `standard` | active 즉시 피드백 (transform translateY 등) |
| `motion.state` | `base` × `standard` | aria-pressed, checked 같은 prop 기반 변화. **Accent slot-shift, border / fg 변화** |
| `motion.enter` | `moderate` × `decelerate` | mount / 펼침 |
| `motion.exit` | `moderate` × `accelerate` | unmount / 닫힘 |

`enter` 와 `press` 는 duration · easing 외에 transform 값도 갖는다 — `enter.offset` (`0.5rem` · 등장 translate 변위), `enter.scale` (`0.98` · 등장 시작 scale), `press.offset` (`1px` · `:active` 눌림 변위). keyframe / `:active` 룰이 직접 인라인한다. 변위 방향(부호)은 keyframe 이 결정한다 (Toast +Y, CommandPalette -Y).

5 + 3 + 2 + 6 = **16 개 토큰** 이 시스템의 전부다.

---

## 3. Layer 구조

### 3.1 TS 참조 구조

| Layer | 정의 | 다른 layer 참조 |
|---|---|---|
| Primitive | `motionDurationTokens`, `MotionDurations` | — |
| Primitive | `motionEasingTokens`, `MotionEasings` | — |
| Primitive | `motionLoopDurationTokens`, `MotionLoopDurations` | — (컴포넌트가 직접 참조) |
| Semantic | `motionTokens`, `MotionRoles`, `MotionToken` | Primitive 값 직접 참조 |

```
motions.ts
[Primitive]  motionDurationTokens     motionEasingTokens      motionLoopDurationTokens
             { instant, fast, base,   { standard, decelerate, { spin, pulse }
               moderate, slow }         accelerate }                 │
                    ▲                          ▲                     │ 컴포넌트 직접 참조
                    │ duration 참조            │ easing 참조          │ (합성 안 함)
                    └────────────┬─────────────┘                     ▼
                                 ▼                              tokens.motion.loop.*
[Semantic]   motionTokens
             { hover, focus, press, state, enter, exit }

컴포넌트  ◄── motionTokens.{role}.duration · easing만 import한다 (Primitive duration·easing 직접 금지)
          ◄── 빌드 시 ms · cubic-bezier 문자열로 인라인된다 (다른 시스템과 달리 CSS var화 안 된다)
          ◄── tokens.motion.state.duration도 같다 (web tokens.ts가 core motionTokens 그대로 노출)
```

### 3.2 빌드 → 컴포넌트

```
motionTokens
       │
       ▼  컴포넌트 빌드 시 인라인 (CSS var화 안 됨)
┌──────────────────────────────────────────────────┐
│  컴포넌트 정적 CSS (atom .css.ts)                 │
│  transition: background-color 160ms cubic-bezier(…)│
│  (motionTokens.state.duration·easing 값이 박힌다) │
└──────────────────────────────────────────────────┘
       │
       ▼  + core theme.css.ts의 Pass 8 reduced-motion 한 블록
┌───────────────────── 런타임 ────────────────────────┐
│  @media (prefers-reduced-motion: reduce)            │
│    → 전 transition · animation duration을 0.01ms    │
│  Component 정적 CSS의 ms 값이 그대로 적용             │
│  (var 해석 체인 없음)                                 │
└──────────────────────────────────────────────────────┘
```

---

## 4. 레이어 상세

### Primitive — duration · easing

ms 값과 cubic-bezier 값의 원시 정의다. 이름이 의미를 직접 전달한다. 한 층의 추상화에 머무른다.

| TS Type / Const | 정의 |
|---|---|
| `MotionDurations` | `"instant" \| "fast" \| "base" \| "moderate" \| "slow"` |
| `MotionEasings` | `"standard" \| "decelerate" \| "accelerate"` |
| `MotionLoopDurations` | `"spin" \| "pulse"` |
| `motionDurationTokens` | `Record<MotionDurations, string>` |
| `motionEasingTokens` | `Record<MotionEasings, string>` |
| `motionLoopDurationTokens` | `Record<MotionLoopDurations, string>` |

#### 왜 컴포넌트가 Primitive를 직접 쓰면 안 되는가

Primitive 직접 참조를 허용하면 컴포넌트마다 "hover에 fast인가 instant인가" 를 매번 결정하게 된다. 디자인 일관성을 시스템 밖 으로 — 개별 컴포넌트 작성자의 머리로 — 옮기는 일이다. Semantic Token 한 층을 끼우면 "이 인터랙션이 어떤 시간 성격인가" 의 결정이 시스템 안에서 한 번에 끝난다.

### Semantic Token — motion.\*

UI 인터랙션 카테고리 6 종에 Primitive 조합을 매핑한 객체다.

```ts
// offset · scale 은 enter/press 만 갖는 transform 값 — duration/easing 만 있는 role 도 있어 optional.
type MotionToken = { duration: string; easing: string; offset?: string; scale?: string };
type MotionRoles = "hover" | "focus" | "press" | "state" | "enter" | "exit";

const motionTokens = {
  hover:  { duration: motionDurationTokens.fast,     easing: motionEasingTokens.standard    },
  focus:  { duration: motionDurationTokens.fast,     easing: motionEasingTokens.standard    },
  press:  { duration: motionDurationTokens.instant,  easing: motionEasingTokens.standard, offset: "1px" },
  state:  { duration: motionDurationTokens.base,     easing: motionEasingTokens.standard    },
  enter:  { duration: motionDurationTokens.moderate, easing: motionEasingTokens.decelerate, offset: "0.5rem", scale: "0.98" },
  exit:   { duration: motionDurationTokens.moderate, easing: motionEasingTokens.accelerate  },
} satisfies Record<MotionRoles, MotionToken>;
```

#### 왜 6 개인가

여섯 카테고리는 UI 인터랙션의 정준 분류 다. hover, focus, press는 입력 상태의 세 모드이고, state는 prop 변화에 따른 전환이며, enter와 exit는 element의 생사다. 일곱 번째가 필요해 보인다면 새 카테고리를 발견한 것이거나, 대개는 기존 여섯 중 하나에 매핑되어야 할 케이스다.

#### enter · exit가 비대칭인 이유

`enter` 는 `decelerate` (끝 부드러움), `exit` 는 `accelerate` (시작 부드러움) 다. 사용자 시야로 들어오는 요소는 천천히 안착해야 자연스럽고, 빠져나가는 요소는 빠르게 떠나야 흐름을 막지 않는다. 같은 시간 (`moderate`) 이지만 곡선이 반대다.

#### atom motion role 컨벤션

cream-faithful 검증을 거친 컴포넌트별 역할 매핑 이다. 자세한 표는 [Values § 6.4](../reference/values.md) 에 있다. 대표 매핑은 다음과 같다.

| 컴포넌트 부위 | 사용하는 role |
|---|---|
| Button bg · color · border 변화 | `motion.state` (160ms) |
| Button transform / active translateY | `motion.press` (instant) |
| Button focus outline | `motion.focus` (80ms) |
| Field border (focus 시) | `motion.state` (160ms) |
| Checkbox checked 시 bg / color | `motion.state` |
| Surface hover overlay 깔림 | `motion.hover` |
| Modal · Drawer 진입 | `motion.enter` |
| Modal · Drawer 닫힘 | `motion.exit` |

`motion.hover` (80ms) 는 Surface overlay의 깔림이다. 짧은 알파 페이드다. Accent slot-shift hover는 색 변화이므로 `motion.state` (160ms) 다. 두 hover가 시간이 다르다는 점이 cream의 부드러움 정체성이다.

---

## 5. 네이밍 규약

| 구분 | 규칙 | 예시 |
|---|---|---|
| Token const | camelCase + `~~Tokens` | `motionDurationTokens`, `motionEasingTokens`, `motionTokens` |
| 타입 | PascalCase + `~~Durations / ~~Easings / ~~Roles` | `MotionDurations`, `MotionEasings`, `MotionRoles`, `MotionToken` |
| Semantic 접근 (core) | dot notation | `motionTokens.hover.duration`, `motionTokens.enter.easing` |
| Semantic 접근 (web `tokens`) | dot notation | `tokens.motion.state.duration`, `tokens.motion.enter.easing` |

다른 시스템 (Color, Shape) 과 동일한 suffix (`~~Tokens`) 다. light / dark 분기는 없다. 시간은 mode-independent다.

`web/tokens/tokens.ts` 의 `tokens.motion` 은 core의 `motionTokens` 를 그대로 재노출한다. buildVarTree는 적용되지 않는다 (CSS var화가 안 되며, literal 값 그대로 인라인되어야 하기 때문이다).

---

## 6. 빌드 타임 → CSS 출력

**CSS var emit 없음.** Motion은 globals.css에 var를 emit하지 않는다.

### 왜 다른 시스템과 빌드 전략이 다른가

Color와 Shape는 CSS var로 emit된다. 그래야 Provider가 `primaryColor` 같은 prop으로 런타임에 var 포인터를 다시 가리키는 메커니즘이 가능하기 때문이다. 한 컴포넌트가 모드 전환에 따라 다른 색을 입어야 하므로 색 결정은 CSS 차원에 살아 있어야 한다.

Motion은 그런 런타임 override가 필요 없다. `motion.hover` 의 시간은 어느 컴포넌트에서도 동일하고 앱 전역에서 한 번도 바뀌지 않는다. CSS var 인센티브가 없다. 컴포넌트 정적 CSS에 ms 값을 직접 박는 편이 읽기 쉽다. `transition` 이 80ms임을 한눈에 알 수 있다.

대신 빌드 시 TS 상수가 정적 CSS 문자열에 인라인된다. `motionTokens.state.duration` 같은 참조가 빌드 결과 `160ms` 로 박힌다. JS 번들에 motionTokens 객체가 들어가지 않는다. vanilla-extract가 정적 평가 + dead-code-eliminate를 한다.

### 어떻게 인라인되는가 — 도구 chain

vanilla-extract의 `.css.ts` 모듈이 컴포넌트 정적 CSS의 집 이다.

```ts
// atoms/Button.css.ts
import { style } from "@vanilla-extract/css";
import { motionTokens } from "@studio-ui/core";

export const buttonRoot = style({
  transition: [
    `background-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
    `color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
    `border-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
    `transform ${motionTokens.press.duration} ${motionTokens.press.easing}`,
  ].join(", "),
});
// ↓ 빌드 산출물 (.css)
// .button-root_abc { transition: background-color 160ms cubic-bezier(0.4,0,0.2,1), …, transform 0ms cubic-bezier(0.4,0,0.2,1); }
```

런타임 JS 번들에는 `buttonRoot` 라는 문자열 한 개만 남는다. motionTokens 객체는 사라진다.

### 단 하나의 예외 — reduced-motion

`prefers-reduced-motion: reduce` 처리만 CSS 차원이어야 한다 (사용자 OS 설정 변경에 즉시 반응해야 한다).

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration:  0.01ms !important;
  }
}
```

전 transition · animation duration을 거의 0으로 만들어 모션을 지운다. 컴포넌트 개별 대응이 불필요하다. core `theme.css.ts` 의 Pass 8 (body global + reset과 함께) 이 이 미디어 쿼리 한 블록을 emit한다.

---

## 7. Provider 개입

```
prefers-reduced-motion → 위 미디어 쿼리 블록을 globals.css에 포함 (theme.css.ts 빌드 시점)
(Motion은 Provider에 prop을 받지 않는다)
```

Provider가 Motion 시스템을 위해 하는 일은 없다. reduced-motion 미디어 쿼리는 빌드 타임에 이미 globals.css에 박혀 있어 Provider가 mount되지 않아도 작동한다.

이 단순함은 Motion의 의도된 결정이다. 미래에 "이 앱은 모든 모션을 1.5x 속도로" 같은 요구가 생기면, 그것은 Motion이 Provider prop을 받는 시스템으로 승격되어야 한다는 신호 다. 그 전까지는 시스템 외부에서 시간을 건드릴 경로를 의도적으로 닫는다.

---

## 8. Runtime 사용 흐름

Motion의 런타임 흐름은 사실상 빌드 시점에 끝난다. 컴포넌트의 정적 CSS를 만들 때 motionTokens 값이 ms·cubic-bezier 문자열로 인라인되고, 브라우저는 var 해석 없이 결과를 바로 본다.

```ts
// Component 정적 CSS 정의 (빌드 시점, atom .css.ts)
import { motionTokens } from "@studio-ui/core";

style({
  transition: `background-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
});
// 빌드 결과 — transition: background-color 160ms cubic-bezier(0.4, 0, 0.2, 1);

// 또는 web의 tokens 객체로 (동일한 literal 결과)
import { tokens } from "@studio-ui/web";

style({
  transition: `background-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
});
```

브라우저 입장에서는 ms 값이 박힌 정적 CSS만 보인다. var 해석 체인 자체가 없다. 네 시스템 중 가장 단순한 런타임이다.

---

## 9. 다른 시스템과의 협업

| 협업 | Motion이 받는 것 | 상대 시스템 |
|---|---|---|
| Hover (Accent) | `--studio-ui-accent-{color}-500 → -600` slot var swap | Color — browser가 두 OKLCH 사이를 `motion.state` 시간 동안 보간 |
| Hover (Surface) | `--studio-ui-interaction-overlay-hover` overlay 합성 (linear-gradient layer) | Color — `background-image` 의 opacity 변화. `motion.hover` (80ms). |
| Hover 발동 조건 | `.studio-ui-is-interactive` 클래스 부착된 element만 | Interaction — opt-in 컨벤션 |
| Focus 색축 | `--studio-ui-system-border-focus` + `--studio-ui-shape-focus-ring-width` | Color (색), Shape (두께). Motion은 `motion.focus` 로 등장 시간 |
| Transition target | `--studio-ui-shape-height`, `--studio-ui-shape-padding` 등 | Shape — 형태 var가 `transition-property` 의 대상 |
| reduced-motion | 미디어 쿼리 emit | core theme.css.ts Pass 8 — 빌드 타임 |

Accent hover가 OKLCH 보간으로 처리되는 점이 시각 품질의 핵심이다. `terracotta-500 (0.56 0.165 30)` → `terracotta-600 (0.46 0.158 30)` 으로 var가 가리키는 값이 바뀌고, browser의 CSS transition이 그 사이를 OKLCH 색공간에서 보간한다. RGB 보간이었다면 hover 중간에 회색 끼는 빨강 이 잠깐 비치지만, OKLCH 보간은 순한 빨강이 점점 깊어지는 시각을 만든다.

협업의 방향은 분명하다. Motion은 시간만 책임지고, 무엇이 변하는지는 다른 시스템 토큰이 답한다.

### Color와의 가장 흔한 협업 — hover의 두 갈래

같은 `:hover` selector라도 어떤 면 위 인가에 따라 시간이 다르다.

- **Surface 위 hover** — 무채면 위에 overlay layer (linear-gradient) 가 깔린다. 짧고 표층적인 알림이다. **`fast` (80ms)** 를 쓴다.
- **Accent slot-shift hover** — 채도 있는 색이 한 단계 깊어진다. 깊은 변화이므로 더 천천히. **`base` (160ms)** 를 쓴다.

```ts
// atoms/Button.css.ts — accent slot-shift 에 motion.state 사용
transition: `background-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
```

같은 한 인터랙션이 두 축 (색, 시간) 으로 분리된다. 색 은 var로 살아 있어 모드 전환 시 자동 반전되고, 시간 은 빌드 시 박혀 변하지 않는다. 컴포넌트는 두 토큰을 한 줄에 합치기만 한다.
