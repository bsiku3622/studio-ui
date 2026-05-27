# Interaction System

> **거주 패키지**: 분산. 발동 조건 (`.is-interactive` opt-in 클래스, `disabled/loading` className) 의 CSS rule은 `@studio-ui/core` 에서 emit한다. atom의 자동 부착과 React side는 `@studio-ui/web` 이다.

## 1. Overview

Interaction System은 컴포넌트의 상호작용 발동 조건과 상태 modifier 를 단독으로 책임진다. 어떤 element가 hover/active에 반응하는지 (`.is-interactive` opt-in), `disabled` 와 `loading` boolean이 시각적으로 어떻게 표현되는지, focus ring이 언제 나타나는지, status가 focus와 결합할 때 어떻게 강조되는지 — 이 모두를 다룬다.

이 시스템이 하지 않는 일은 다음과 같다. 색 결정 (overlay 색은 Color, slot-shift의 hover 색도 Color), 시간 결정 (transition 시간은 Motion), 형태 결정 (focus ring 두께는 Shape). Interaction은 언제, 어떤 element에서 다른 시스템의 토큰이 발동될지만 답한다.

cream-faithful refactor에서 신설된 layer다. 기존 docs는 hover/focus/disabled 결정을 Color, Shape, Motion에 흩어 두었지만, 그 결정의 교차점 에 별도 책임이 있다. 그것이 Interaction System이다.

**주요 결정 변화** (이전 설계 대비) 는 다음과 같다.

- Surface hover는 `linear-gradient(overlay, overlay)` 모델이다 (이전 `box-shadow inset 999px` 폐기).
- Status focus는 `--studio-ui-system-border-focus` var override 모델이다 (이전 `outline:none; border-width:2px` 폐기). 모든 focus가 같은 두께, 같은 위치, 색만 다름 이다.
- focus ring의 두 가지 위치 컨벤션 — inside (Button, Field, Tabs 등 border 있는 컴포넌트) vs outside (Checkbox, Switch, Chip, NavItem 등 작은 visible chrome).

---

## 2. 핵심 개념 (Concepts)

Interaction이 다루는 5 가지 mechanism이다.

| Mechanism | 발동 | 책임 |
|---|---|---|
| **Hover / Active** | `.studio-ui-is-interactive` 클래스가 부착된 element의 `:hover` / `:active` | Color의 hover/active 색 변화 (slot-shift 또는 overlay) 를 opt-in 으로 게이팅 |
| **Focus** | 모든 focusable element의 `:focus-visible` | focus ring outline. inside vs outside 두 가지 위치 컨벤션 |
| **Disabled / Loading** | prop boolean으로 className 부착 | opacity 0.5 + pointer-events none |
| **Status Focus** | status × `:focus-visible` | `--studio-ui-system-border-focus` var를 status-500으로 override (색만 교체) |
| **Dialog focus** | Modal · Drawer · CommandPalette open | `inert` attribute 로 외부 isolation + initial focus (dialog root) + close 시 return focus. 내부 hook `useDialogA11y` 가 module-level 스택으로 nested dialog 까지 처리. |

이 5 가지가 서로 독립적으로 작동하면서 동시 발동이 가능하다 (예: error status + disabled + loading).

---

## 3. `.is-interactive` opt-in 컨벤션

### 문제

cream.html의 디자인 결정은 다음과 같다. **hover와 active 효과는 인터랙티브 element에서만 발동되어야 한다.** Stat card 같은 정적 surface 위에 마우스를 올렸을 때 색이 흔들리면 어색하다.

이전 구현은 `.studio-ui-accent-{color}-{variant}:hover` 를 모든 element 에 깔았다. Box가 `<Box color="terracotta" variant="solid">` 로 정적 카드를 만들어도 hover 시 색이 변했다.

### 해결 — opt-in 클래스

hover/active 룰을 `.studio-ui-is-interactive.studio-ui-accent-{color}-{variant}:hover` 로 복합 selector 로 emit한다. 두 클래스가 같이 부착된 element만 발동한다.

```css
/* base — 항상 적용 */
.studio-ui-accent-terracotta-solid {
  background-color: var(--studio-ui-accent-terracotta-500);
  color: var(--studio-ui-accent-terracotta-canvas);
}

/* hover — .is-interactive가 같이 있어야 발동 */
.studio-ui-is-interactive.studio-ui-accent-terracotta-solid:hover {
  background-color: var(--studio-ui-accent-terracotta-600);
}
```

#### Surface의 linear-gradient overlay 모델

Surface variant의 hover는 base bg 위에 overlay layer 를 깐다. `background-image` 의 `linear-gradient(overlay, overlay)` 단일 색 gradient다. 사실상 반투명 layer 합성이다.

```css
.studio-ui-surface-elevated-solid {
  background-color: var(--studio-ui-surface-elevated);   /* base — color 그대로 */
}
.studio-ui-is-interactive.studio-ui-surface-elevated-solid:hover {
  background-image: linear-gradient(
    var(--studio-ui-interaction-overlay-hover),
    var(--studio-ui-interaction-overlay-hover)
  );
}
```

CSS spec의 painting order에 따라, `background-color` 위에 `background-image` 가 자동 합성된다. `box-shadow: inset 0 0 0 999px` 같은 magic이 없다.

이 모델이 `box-shadow inset` 보다 깔끔한 이유는 다음과 같다. `box-shadow` 는 bg 위에 그려지는 painting 이라 다른 box-shadow (실제 그림자) 와 충돌한다. `background-image` 는 bg 영역 자체의 layer 라 충돌이 없다.

### Atom의 자동 부착

`Button`, `Field` 등 인터랙티브 atom의 root className에 `studio-ui-is-interactive` 가 자동 부착된다.

```tsx
// atoms/Button.tsx
<button
  className={joinClass(
    "studio-ui-is-interactive",
    buttonRoot,
    buttonSize[size],
    colorCls,
    interactionCls,
    className,
  )}
>
```

`Box`, `Stack`, `Inline`, `Grid`, `Text` (Primitive) 과 `Icon`, `Spinner`, `Avatar`, `Badge`, `Divider`, `Dot` 등 정적 marker atom은 부착되지 않는다. 이들이 그리는 면은 정적 surface 또는 marker로, hover 변화가 없어야 한다.

사용자가 직접 인터랙티브 컨테이너를 만들고 싶으면 className으로 추가한다 (`<Box className="studio-ui-is-interactive" color="elevated">…</Box>` → hover 시 overlay가 깔린다).

#### 선택형 항목의 색·hover 도 resolver 경유

`Chip`, `NavItem` (sidebar), `Menu.Item`, `CommandPalette` item 은 이전에 `.css.ts` 에 default 색·`:hover`·active 색을 직접 박았다 (절대 규칙 2 위반). 지금은 `resolveColorClassnames` 가 부른다:

- **non-active** — `Chip` = `surface canvas outline`, `NavItem`/`Menu.Item`/`CommandPalette` = `surface canvas ghost`
- **active (선택 상태)** — `accent primary tonal`

hover/active 도 이제 Pass-5 의 `.studio-ui-is-interactive.studio-ui-{...}:hover` 복합 selector 가 담당한다 (`.css.ts` 의 local `:hover` 폐기). 따름 동작 변화:

- 선택된 항목에 hover 하면 bg 가 `primary-100 → primary-200` 으로 한 단계 깊어진다 (이전엔 `.css.ts` 가 `primary-100` 으로 *freeze*). `accent primary tonal` 의 `bgHover = slot-200` 규칙에 자연히 따른 결과로, 의도된 수용 변화다.
- `Chip` 의 resting 텍스트가 `semantic.fgMuted → semantic.fg` 로 진해진다 (`surface outline` 의 `fg = semantic-fg`). `Tag`/`Button` 의 resolver 모델과 정렬한 의도된 수용 변화다.
- `NavItem` inline variant 는 *typographic nav* (fill 없는 텍스트 색만) 라 대응 surface variant 가 없다 → 의도적으로 `.css.ts` 가 색을 계속 소유한다 (예외). `menuItemTrailing` 등 sub-element chrome 도 동일.

---

## 4. Disabled / Loading

### `resolveInteractionClass`

```ts
resolveInteractionClass({ disabled, loading }: InteractionState) → string
```

두 boolean을 받아 0~2 개 className을 조립한다.

| 입력 | 출력 |
|---|---|
| `{}` | `""` |
| `{ disabled: true }` | `"studio-ui-interaction-disabled"` |
| `{ loading: true }` | `"studio-ui-interaction-loading"` |
| `{ disabled: true, loading: true }` | `"studio-ui-interaction-disabled studio-ui-interaction-loading"` |

### CSS — 같은 declaration, 다른 className

```css
.studio-ui-interaction-disabled,
.studio-ui-interaction-loading {
  opacity: var(--studio-ui-system-disabled-opacity);  /* 0.5 */
  pointer-events: none;
}
```

두 className이 완전히 같은 declaration 인데도 분리해서 emit한 이유는 다음과 같다. 디버깅, 테스트, 접근성 도구가 두 상태를 구분할 수 있어야 한다. DevTools에서 `.studio-ui-interaction-loading` 이 보이면 왜 비활성인지 즉시 알 수 있다 (네트워크 대기 중). 같은 클래스로 묶었다면 그 신호가 사라진다.

### Atom 통합

`Button` 의 `loading` prop은 두 가지를 동시에 한다. modifier className 부착과 Spinner 표시다.

```tsx
<button disabled={disabled || loading} className={... interactionCls ...}>
  {loading ? <Spinner size={...} /> : leftIcon}
  {children}
  {rightIcon}
</button>
```

`disabled` prop은 `<button disabled>` HTML attribute와 className 둘 다를 적용한다. CSS의 `pointer-events: none` 외에도 HTML 단계에서 비활성화되어 키보드, screen reader가 이를 인지한다.

---

## 5. Focus / Status Focus

### Base focus ring — inside vs outside 두 가지 위치

cream-faithful의 컨벤션은 다음과 같다. border가 있는 컴포넌트 와 작은 visible chrome의 컴포넌트 는 focus ring 위치가 다르다.

```ts
// web/internal/recipes.ts
export const focusRingInside: StyleRule = {
  outline: `${tokens.shapes.constants.focusRingWidth} solid ${tokens.color.system.borderFocus}`,
  outlineOffset: `calc(-1 * ${tokens.shapes.constants.borderWidth})`,
};

export const focusRingOutside: StyleRule = {
  outline: `${tokens.shapes.constants.focusRingWidth} solid ${tokens.color.system.borderFocus}`,
  outlineOffset: tokens.shapes.constants.focusRingOffset,   // 2px 양수
};
```

| 위치 | offset | 컴포넌트 | 이유 |
|---|---|---|---|
| **inside** | `calc(-1 * borderWidth)` (음수 1px) | Button, Field, Tabs trigger | border 위에 ring이 정확히 겹쳐 chrome 변동이 0이다 |
| **outside** | `focusRingOffset` (양수 2px) | Checkbox, Switch, Chip, NavItem | 작은 컴포넌트는 ring이 바깥으로 떠야 chrome과 분리된다 |

atom .css.ts에서 spread로 가져간다.

```ts
// atoms/Button.css.ts
import { focusRingInside } from "../internal/recipes";

style({
  ":focus-visible": focusRingInside,
});
```

자세한 메커니즘은 [Shape System § 9 Focus Ring](./shape.md) 에 있다.

### 공통 recipe 카탈로그 + 추출 경계

`web/internal/recipes.ts` 는 여러 `.css.ts` 가 공유하는 *구조* 보일러플레이트를 plain `StyleRule` (또는 builder) 로 모은다. vanilla-extract `style()` 호출은 없다 — 호출자가 자기 `.css.ts` 에서 spread 한다.

| recipe | 모양 | 자리 |
|---|---|---|
| `sizeLadderRules` | `Record<size, StyleRule>` | Button · Field · Dropdown · SearchInput · Tag 의 5 단 ladder |
| `focusRingInside` / `focusRingOutside` | `StyleRule` | focus ring 두 위치 (위 표) |
| `markerEllipsis` | `StyleRule` (`maxWidth:100% · overflow:hidden · textOverflow:ellipsis`) | marker atom 폭 안전망 — Badge · Tag · Chip |
| `interactiveBase` | `StyleRule` (`cursor · outline · fontFamily · borderWidth · borderStyle`) | interactive chrome 골격. `:disabled` 는 미포함 (호출자 local selectors inline). 색·borderColor 는 resolver 소유 |
| `stateTransition(...props)` | `(string[]) → string` builder | `motion.state` 축 transition 조각. `prop {duration} {easing}` 을 `, ` 로 join. press/loop 등 다른 motion 축은 호출자가 직접 작성 |

**추출 경계 — 의미 단위 클러스터만.** "marker 정책", "interactive 골격", "state transition" 같은 *정책 묶음* 만 recipe로 뽑는다. `flex + gap`, generic centering trio 같은 미세 2 줄 반복은 추출하지 않는다 — 추상화 과다가 가독성을 해친다 (절대 규칙 4 의 "확장" 은 *시스템 표현력* 을 위한 것이지 DRY 자체가 목적이 아니다). 클러스터가 `.css.ts` 안에 산재하면 spread 가 선언 *순서만* 재배열하며, 독립 longhand 라 렌더 결과는 byte 동일하다.

### Status focus — `--studio-ui-system-border-focus` var override

status modifier가 부착된 element가 focus되면 focus ring의 색만 status 색으로 교체된다. ring 두께와 위치는 그대로다.

```css
.studio-ui-status-error {
  border-color: var(--studio-ui-status-error-400);
  color: var(--studio-ui-status-error-700);
}
.studio-ui-status-error:focus-visible {
  --studio-ui-system-border-focus: var(--studio-ui-status-error-500);
}
```

핵심은 `--studio-ui-system-border-focus` 가 CSS var라는 점이다. 그 var가 `:focus-visible` 의 declaring element에서 재선언 되면, focus 시점 element에서 own resolution이 일어나 `outline: ... solid var(--studio-ui-system-border-focus)` 가 status 색으로 그려진다.

이전 설계의 `outline: none; border-width: 2px;` 는 폐기됐다. 이유는 다음과 같다.

1. **layout shift 0** — border-width가 1 → 2로 바뀌면 1px의 layout 이동이 생긴다. status focus마다 이동이 발생한다.
2. **모든 focus가 같은 시각** — width도 outline도 같고, 색만 다르다. cream 정체성과 일관성이 있다.
3. **outline 메커니즘 일관** — base focus와 status focus가 같은 outline 룰을 쓴다. atom .css.ts가 status focus를 별도로 처리할 필요가 없다. 이미 declaring element에서 `--studio-ui-system-border-focus` 가 status 색을 가리키기 때문이다.

### Provider와 `--studio-ui-system-border-focus`

`:root` 에 emit된 `--studio-ui-system-border-focus` 는 root에서 한 번 resolve된다. 자식 element의 `.studio-ui-status-*:focus-visible` 안에서 다시 declare 하지만, CSS var가 inherit chain으로 자식까지 잘 내려가려면 declaring element에서 eager resolve 가 일어나야 한다.

Provider가 `documentElement.style.setProperty` 로 `--studio-ui-system-border-focus` 를 함께 재선언 하는 이유가 이것이다. declaring element (documentElement) 에서 resolve가 보장되고, focus 시점에 자식이 그 var를 override할 때 일관되게 작동한다.

### Focus ring의 시간

`motion.focus` (80ms standard) 를 통해 outline이 부드럽게 등장한다. atom 정적 CSS의 transition에 `outline-color` 또는 `outline-width` 가 포함될 수 있으나, 실용적으로는 `outline` 은 transition이 안 된다 (브라우저 한계). 대신 `border-color` 와 `--studio-ui-system-border-focus` var의 transition은 작동한다. `motion.state` (160ms) 를 적용하면 status focus의 부드러운 색 전환이 가능하다.

---

## 6. Atom 자동 부착 (.is-interactive)

cream-faithful 후 atom별 부착 책임은 다음과 같다.

| Atom | `.studio-ui-is-interactive` 부착 | 이유 |
|---|---|---|
| `Button` | ✓ | 클릭, hover, focus 모두 발동 |
| `IconButton` | ✓ | Button의 icon-only 변형 |
| `Field` (Input) | ✓ | hover (border-strong), focus, status-focus 발동 |
| `Chip` | ✓ | filter / toggle 인터랙티브 |
| `NavItem` | ✓ | sidebar 항목 — hover, active state |
| `Switch` | ✓ | toggle on/off |
| `Checkbox` | (자체 selector로 처리) | input:checked + box, input:focus-visible + box. accent variant class를 안 거치므로 부착 불필요 |
| `Icon`, `Spinner`, `Avatar`, `Badge`, `Dot`, `Divider`, `Kbd`, `Label`, `HelperText`, `ProgressBar`, `StatusIcon` | ✗ | marker 또는 정적 |

Primitive 5 (Box, Stack, Inline, Grid, Text) 모두 부착하지 않는다. 그들이 그리는 면은 정적 surface다. 사용자가 hover 효과를 원하면 className으로 직접 추가한다.

cream의 interactive한 컴포넌트 vs 정적 컴포넌트 구분이 그대로 코드 layer에 매핑된다.

---

## 7. 다른 시스템과의 협업

| 협업 | Interaction이 받는 것 | 상대 시스템 |
|---|---|---|
| Hover 색 (Surface) | `--studio-ui-interaction-overlay-hover` warm rgba | Color — linear-gradient overlay layer |
| Hover 색 (Accent) | `--studio-ui-accent-{color}-600` slot-shift | Color — slot 깊이 swap |
| Active 색 | `--studio-ui-interaction-overlay-active` 또는 slot-700 | Color |
| Focus ring 색 | `--studio-ui-system-border-focus` (= primary-500 alias) | Color |
| Focus ring 두께 | `--studio-ui-shape-focus-ring-width` (2px) | Shape |
| Focus ring offset (outside) | `--studio-ui-shape-focus-ring-offset` (2px) | Shape |
| Focus ring offset (inside) | `calc(-1 * --studio-ui-shape-border-width)` (-1px) | Shape (borderWidth) |
| Status focus 색 | `--studio-ui-status-{status}-500` | Color — declaring element에서 var override |
| Disabled opacity | `--studio-ui-system-disabled-opacity` (0.5) | Color |
| Hover transition 시간 (Surface) | `motion.hover` (80ms) | Motion |
| Hover transition 시간 (Accent) | `motion.state` (160ms) | Motion |
| Focus transition 시간 | `motion.focus` (80ms) | Motion |
| Press transition 시간 | `motion.press` (instant) | Motion |
| State transition 시간 | `motion.state` (160ms) | Motion |

협업 방향은 일방향이다. Interaction은 다른 시스템 토큰을 읽기만 한다. 자신은 토큰을 노출하지 않는다. 시스템의 발동 게이트 역할이다.

### hover의 두 갈래 (Color × Motion 교차점)

같은 `:hover` selector라도 base 색의 종류 에 따라 mechanism과 시간이 다르다.

| Base | hover mechanism | hover 시간 |
|---|---|---|
| Surface (canvas/subtle/elevated) | overlay 깔림 (`background-image: linear-gradient(overlay, overlay)`) | `motion.hover` (80ms) |
| Accent (terracotta/rust/etc) | slot-shift (`background: var(--studio-ui-accent-{color}-600)`) | `motion.state` (160ms) |

Surface의 빠른 alpha 페이드, Accent의 천천한 색 변화 — 두 시간이 의도적으로 다르다. cream의 부드러움 정체성이다.

`.is-interactive` 는 두 mechanism 모두의 공통 게이트 다. 부착이 없으면 둘 다 발동되지 않는다.
