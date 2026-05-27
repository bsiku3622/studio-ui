---
title: Interaction
section: Foundations
status: draft
---

# Interaction

Interaction 시스템은 컴포넌트의 상호작용 발동 조건과 상태 modifier 를 다룬다. 어떤 element 가 hover · active 에 반응하는지, `disabled` 와 `loading` 이 시각적으로 어떻게 표현되는지, focus ring 이 언제 나타나는지, status 가 focus 와 결합할 때 어떻게 강조되는지. Interaction 은 이 결정의 교차점에 자리한다.

한 패키지 (`studio-ui`) 안에서 폴더 경계로 분담된다. 발동 조건의 CSS rule 은 `src/core/styles/theme.css.ts` (medium-agnostic), atom 자동 부착과 React side 는 `src/web/` (medium-specific=screen) 에 있다.

## Mental model

Interaction 은 자기 토큰을 노출하지 않는다. 색은 Color, 두께는 Shape, 시간은 Motion 이 맡고, Interaction 은 "이 element 가 지금 반응할 자격이 있는가" 만 결정한다. 시스템 사이의 발동 게이트 역할이다.

| 다루는 것 | 누가 책임 |
|---|---|
| hover · active 의 발동 조건 | Interaction |
| hover · active 에 쓰일 색 | Color |
| transition 시간 | Motion |
| focus ring 두께 · 위치 | Shape |

## 5 mechanism

다섯이 독립적으로 작동하면서 동시에 발동될 수 있다 (error status + disabled + loading 이 한 element 에 같이 붙는다).

| mechanism | 발동 | 책임 |
|---|---|---|
| **Hover / Active** | `.studio-ui-is-interactive` 가 부착된 element 의 `:hover` · `:active` | Color 의 hover 색 변화를 opt-in 으로 게이팅 |
| **Focus** | 모든 focusable 의 `:focus-visible` | focus ring outline — inside vs outside 두 위치 |
| **Disabled / Loading** | prop boolean → className | opacity + pointer-events none |
| **Status focus** | status × `:focus-visible` | focus ring 색만 status 색으로 교체 (두께 · 위치 그대로) |
| **Dialog focus** | Modal · Drawer · CommandPalette open | `inert` 로 외부 isolation + initial/return focus 스택 |

## .is-interactive opt-in

핵심 디자인 결정은 다음과 같다. **hover 와 active 는 인터랙티브 element 에서만 발동된다.** StatCard 같은 정적 surface 위에서 마우스를 따라 색이 흔들리면 어색하다. hover · active 색은 `.studio-ui-is-interactive` 클래스가 함께 붙은 element 에만 적용된다.

`Button · IconButton · Field · Chip · NavItem · Switch` 같은 인터랙티브 atom 에는 자동으로 붙는다. 5 Primitives 와 `Icon · Avatar · Badge · Divider · Tag · Kbd · Code` 같은 정적 marker 에는 붙지 않는다. 이들이 그리는 면은 정적이므로 hover 변화가 없어야 한다.

사용자가 직접 인터랙티브 컨테이너를 만들고 싶다면 `<Box className="studio-ui-is-interactive">` 로 opt-in 한다. cream 정체성에서 인터랙티브 면과 정적 면을 구분하는 방식이 코드 레이어에도 그대로 새겨진다.

선택형 항목 (`Chip · NavItem · Menu.Item · CommandPalette` item) 의 default · hover · active 색도 같은 규칙을 따른다. non-active 는 `surface canvas` 의 `outline/ghost`, active 는 `accent primary` 의 `tonal` 짝이다.

## Disabled 와 loading

`disabled` 와 `loading` 은 각각 별도 className 으로 적용된다. 두 className 의 declaration 은 opacity 0.5 + pointer-events none 으로 동일하지만, 의도적으로 분리한다.

DevTools 에서 `.studio-ui-interaction-loading` 이 보이면 왜 비활성인지 (네트워크 대기) 를 바로 알 수 있다. 같은 클래스로 묶으면 그 신호가 사라진다. `disabled` 는 HTML `disabled` attribute 도 함께 적용해 키보드와 screen reader 가 인지한다.

## Focus — inside vs outside

focus ring 위치는 컴포넌트 모양에 따라 둘로 갈린다.

- **inside** (offset 음수) — Button · Field · Tabs. border 위에 ring 이 정확히 겹쳐 chrome 변동이 0 이다.
- **outside** (offset 양수 2px) — Checkbox · Switch · Chip · NavItem. 작은 컴포넌트는 ring 이 바깥으로 떠야 chrome 과 분리된다.

두 위치 모두 같은 두께 (`focusRingWidth = 2px`) 를 쓴다. 위치 결정이 컴포넌트 형태에 따라 굳어져 있다.

## Status focus

status modifier 가 붙은 element 가 focus 되면 ring 의 색만 status 색으로 교체된다. 모든 focus 는 같은 두께 · 같은 위치, 색만 다르다. border-width 를 바꾸지 않으므로 layout shift 가 0 이다.

메커니즘은 `:focus-visible` 을 선언하는 element 에서 `--studio-ui-system-border-focus` CSS var 를 재선언하는 것이다. 시스템이 정의한 한 자리에서만 색이 바뀌고, 두께 · 위치는 시스템이 한 번 정한 그대로다.

## Dialog focus

`Modal · Drawer · CommandPalette` 같은 dialog 가 열리면 외부 트리는 `inert` 로 격리된다. initial focus 는 dialog 내부의 첫 focusable, return focus 는 dialog 가 열린 자리로 돌아간다. nested dialog 도 스택으로 관리된다.

## Next

- [Color](./color.md)
- [Motion](./motion.md)
- [Shape](./shape.md)
- [Accessibility](./accessibility.md)
