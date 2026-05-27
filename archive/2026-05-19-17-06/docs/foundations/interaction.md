---
title: Interaction
section: Foundations
status: draft
---

# Interaction — System

> 거주 패키지 분산 — 발동 조건의 CSS rule 은 `@studio-ui/core`, atom 자동 부착·React side 는 `@studio-ui/web`.

Interaction 시스템은 컴포넌트의 **상호작용 발동 조건과 상태 modifier** 를 단독으로 책임진다 — 어떤 element 가 hover/active 에 반응하는지, `disabled`/`loading` 이 시각적으로 어떻게 표현되는지, focus ring 이 언제 나타나는지, status 가 focus 와 결합할 때 어떻게 강조되는지.

**여기서 다루지 않는 것** — overlay·slot-shift 의 색(Color), transition 시간(Motion), focus ring 두께(Shape). Interaction 은 언제, 어떤 element 에서 다른 시스템 토큰이 발동될지만 답한다. `.is-interactive` 자동부착·`resolveInteractionClass` 구현은 [Developer Docs / Styling · Internal APIs](../overview/tour-guide.md).

이 레이어의 책임은 hover/focus/disabled 결정의 교차점이다 — 그 게이팅을 Color·Shape·Motion 에 흩지 않고 한 곳이 가진다.

## Five mechanisms

| mechanism | 발동 | 책임 |
|---|---|---|
| **Hover / Active** | `.studio-ui-is-interactive` 가 부착된 element 의 `:hover`/`:active` | Color 의 hover 색 변화를 opt-in 으로 게이팅 |
| **Focus** | 모든 focusable 의 `:focus-visible` | focus ring outline — inside vs outside 두 위치 |
| **Disabled / Loading** | prop boolean → className | opacity + pointer-events none |
| **Status Focus** | status × `:focus-visible` | focus ring 색만 status 색으로 교체 (두께·위치 그대로) |
| **Dialog focus** | Modal·Drawer·CommandPalette open | `inert` 로 외부 isolation + initial/return focus (nested 까지 스택) |

다섯이 독립적으로 작동하면서 동시 발동 가능하다 (error status + disabled + loading).

## The .is-interactive opt-in

핵심 디자인 결정은 다음과 같다. **hover/active 는 인터랙티브 element 에서만 발동되어야 한다.** Stat card 같은 정적 surface 위에 마우스를 올렸을 때 색이 흔들리면 어색하다. 그래서 hover 룰을 `.studio-ui-is-interactive.studio-ui-{...}:hover` 복합 selector 로 emit 한다 — 두 클래스가 같이 붙은 element 만 발동한다.

`Button`·`Field`·`Chip`·`NavItem`·`Switch` 등 인터랙티브 atom 은 자동 부착된다. Primitive 5 와 `Icon`·`Avatar`·`Badge`·`Divider` 같은 정적 marker 는 부착하지 않는다 — 그들이 그리는 면은 정적이라 hover 변화가 없어야 한다. 사용자가 직접 인터랙티브 컨테이너를 원하면 `<Box className="studio-ui-is-interactive">` 로 추가한다. cream 의 interactive 와 정적 구분이 그대로 코드 레이어에 매핑된다.

선택형 항목(`Chip`·`NavItem`·`Menu.Item`·`CommandPalette` item)의 default·hover·active 색도 `.css.ts` 가 직접 박지 않고 `resolveColorClassnames` 가 부른다 (절대 규칙 2) — non-active = `surface canvas outline/ghost`, active = `accent primary tonal`.

## Disabled / Loading

`resolveInteractionClass({ disabled, loading })` 가 0~2 개 className 을 조립한다. 두 className 의 declaration 은 완전히 같지만(opacity + pointer-events none) **분리해서 emit** 한다 — DevTools 에서 `.studio-ui-interaction-loading` 이 보이면 왜 비활성인지(네트워크 대기)를 즉시 안다. 같은 클래스로 묶으면 그 신호가 사라진다. `disabled` 는 HTML `disabled` attribute 도 함께 적용해 키보드·screen reader 가 인지한다.

## Focus: inside vs outside

border 있는 컴포넌트와 작은 visible chrome 은 ring 위치가 다르다.

- **inside** (offset 음수 1px) — Button·Field·Tabs. border 위에 ring 이 정확히 겹쳐 chrome 변동이 0 이다.
- **outside** (offset 양수 2px) — Checkbox·Switch·Chip·NavItem. 작은 컴포넌트는 ring 이 바깥으로 떠야 chrome 과 분리된다.

## Status focus

status modifier 가 붙은 element 가 focus 되면 ring 의 색만 status 색으로 교체된다. 모든 focus 는 **같은 두께·같은 위치, 색만 다름** 이다 — border-width 를 바꾸지 않으므로 layout shift 가 0 이다. `--studio-ui-system-border-focus` 라는 CSS var 를 `:focus-visible` 의 declaring element 에서 재선언하는 것이 메커니즘 — 자세한 구현은 [Color](./color.md) · [Developer Docs / Styling](../overview/tour-guide.md).

## One-way collaboration

Interaction 은 다른 시스템 토큰을 읽기만 한다. 자신은 토큰을 노출하지 않는다 — 시스템의 발동 게이트 역할이다. hover 색은 Color, 두께는 Shape, 시간은 Motion 이 책임지고, Interaction 은 "이 element 가 지금 반응할 자격이 있는가"만 정한다.

## Next

- 발동될 색 → [Color](./color.md) · 시간 → [Motion](./motion.md) · ring 두께 → [Shape](./shape.md)
- 모델 → [Theory](../overview/theory.md)
