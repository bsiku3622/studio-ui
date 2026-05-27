---
title: Styling
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/reference/spec.md
tag: eng-only
---

# Styling

`.css.ts` 가 무엇을 소유하고 무엇을 소유하지 않는지의 규약이다. 색의 어휘·의미는 [Color System](../docs/foundations/color.md) 가 맡는다.

## `.css.ts` owns structure only

컴포넌트 합성식의 따름정리다 — Color(`color × variant × status`)는 `resolveColorClassnames` 가 className 으로 소유하고, `.css.ts` 는 layout · 치수 · radius · font weight 같은 *구조*만 담는다. `.css.ts` 가 default/hover/active 색을 직접 박으면 Color 시스템의 소유권 침범이며 절대 규칙 2 위반이다.

선택형 항목도 예외 없다 — `.css.ts` 의 local `:hover`·active 색을 두지 않고 resolver 가 부른다:

| 컴포넌트 | non-active | active |
|---|---|---|
| `Chip` | `surface canvas outline` | `accent primary tonal` |
| `NavItem`(sidebar) · `Menu.Item` · `CommandPalette` item | `surface canvas ghost` | `accent primary tonal` |

예외는 `NavItem` inline (대응 surface variant 없는 typographic nav)·sub-element chrome 뿐이며 의도적으로 명시된다.

## recipe extraction boundary

`web/internal/recipes.ts` 가 여러 `.css.ts` 가 공유하는 *구조* 보일러플레이트를 plain `StyleRule`(또는 builder)로 모은다. vanilla-extract `style()` 호출은 없다 — 호출자가 자기 `.css.ts` 에서 spread 한다.

| recipe | 자리 |
|---|---|
| `sizeLadderRules` | Button·Field·Dropdown·SearchInput·Tag 의 5 단 ladder |
| `focusRingInside` / `focusRingOutside` | focus ring 두 위치 |
| `markerEllipsis` | Badge·Tag·Chip 폭 안전망 |
| `interactiveBase` | interactive chrome 골격 (색·borderColor 는 resolver 소유) |
| `stateTransition(...props)` | `motion.state` transition 조각 builder |

**추출 경계는 의미 단위 클러스터만이다.** "marker 정책"·"interactive 골격"·"state transition" 같은 정책 묶음만 뽑는다. `flex + gap`·generic centering 같은 미세 2 줄 반복은 추출하지 않는다 — 절대 규칙 4 의 "확장"은 시스템 표현력을 위한 것이지 DRY 자체가 목적이 아니다. 클러스터가 산재해도 spread 는 선언 순서만 재배열하고 독립 longhand 라 렌더 결과는 byte 동일이다.

## Surface hover model

Surface hover 는 `background-image: linear-gradient(overlay, overlay)` layer 합성이다 (`box-shadow inset 999px` 같은 magic 없음). `background-color` 가 유지된 채 `background-image` 가 위 layer 로 합성된다 — CSS painting order 의 자연 동작이라 다른 box-shadow 와 충돌하지 않는다.

## Next

- [Theming](./theming.md)
