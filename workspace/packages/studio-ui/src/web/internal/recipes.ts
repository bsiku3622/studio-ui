// 공통 .css.ts recipes — 여러 atom 이 같은 ladder · focus-ring 을 가져 중복 emit 방지.
// 이 파일은 *값* 만 export — vanilla-extract style 함수 호출 X. 호출자가 자기 .css.ts 에서 spread.

import type { StyleRule } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// 5 단 size ladder rules — height · paddingX · fontSize · borderRadius.
// fontSize 는 `tokens.shapes.fontSize.{size}` — *chrome text 자리* (text variant
// ladder 와 직교한 별도 축. shapes.ts § fontSize 참고).
// Button / Field / Dropdown / SearchInput 가 styleVariants 의 각 키로 spread.
export const sizeLadderRules: Record<
  "xs" | "sm" | "md" | "lg" | "xl",
  StyleRule
> = {
  xs: {
    height: tokens.shapes.height.xs.interaction,
    paddingLeft: tokens.shapes.padding.xs.interaction,
    paddingRight: tokens.shapes.padding.xs.interaction,
    fontSize: tokens.shapes.fontSize.xs,
    borderRadius: tokens.shapes.radius.interaction,
  },
  sm: {
    height: tokens.shapes.height.sm.interaction,
    paddingLeft: tokens.shapes.padding.sm.interaction,
    paddingRight: tokens.shapes.padding.sm.interaction,
    fontSize: tokens.shapes.fontSize.sm,
    borderRadius: tokens.shapes.radius.interaction,
  },
  md: {
    height: tokens.shapes.height.md.interaction,
    paddingLeft: tokens.shapes.padding.md.interaction,
    paddingRight: tokens.shapes.padding.md.interaction,
    fontSize: tokens.shapes.fontSize.md,
    borderRadius: tokens.shapes.radius.interaction,
  },
  lg: {
    height: tokens.shapes.height.lg.interaction,
    paddingLeft: tokens.shapes.padding.lg.interaction,
    paddingRight: tokens.shapes.padding.lg.interaction,
    fontSize: tokens.shapes.fontSize.lg,
    borderRadius: tokens.shapes.radius.interaction,
  },
  xl: {
    height: tokens.shapes.height.xl.interaction,
    paddingLeft: tokens.shapes.padding.xl.interaction,
    paddingRight: tokens.shapes.padding.xl.interaction,
    fontSize: tokens.shapes.fontSize.xl,
    borderRadius: tokens.shapes.radius.interaction,
  },
};

// Inside-border focus ring — Button / Field / Tabs 등 border 가 있는 interactive.
// outline-offset 이 음수라 border 안쪽에 ring 이 떠 chrome 변동이 0.
export const focusRingInside: StyleRule = {
  outline: `${tokens.shapes.constants.focusRingWidth} solid ${tokens.color.system.borderFocus}`,
  outlineOffset: `calc(-1 * ${tokens.shapes.constants.borderWidth})`,
};

// Outside focus ring — Checkbox / Switch / Chip / NavItem 등 작은 visible chrome.
// 2px 만큼 띄워 별도 ring 으로 분리.
export const focusRingOutside: StyleRule = {
  outline: `${tokens.shapes.constants.focusRingWidth} solid ${tokens.color.system.borderFocus}`,
  outlineOffset: tokens.shapes.constants.focusRingOffset,
};

// Marker atom 정책 (Badge · Tag · Chip): 부모 폭 안전망 + ellipsis.
// maxWidth:100% 가 부모 폭 안에 가두고 overflow + text-overflow 로 … 처리.
export const markerEllipsis: StyleRule = {
  maxWidth: "100%",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

// Interactive chrome 골격 — cursor · outline reset · font 상속 · border 골격.
// 색 · borderColor 는 resolveColorClassnames 클래스가 소유. borderWidth 0 자리
// (NavItem / Menu) 는 spread 후 borderWidth:0 로 override. `:disabled` 는 1 줄
// 미세 반복 + spread selectors 병합 위험이라 호출자 local selectors 에 inline 유지.
export const interactiveBase: StyleRule = {
  cursor: "pointer",
  outline: "none",
  fontFamily: "inherit",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
};

// motion.state 축 transition 조각 builder — prop 마다 `prop {duration} {easing}`.
// press / loop 등 다른 motion 축은 호출자가 직접 작성.
// 예: transition: stateTransition("background-color", "color", "border-color")
export const stateTransition = (...props: string[]): string =>
  props
    .map((p) => `${p} ${tokens.motion.state.duration} ${tokens.motion.state.easing}`)
    .join(", ");
