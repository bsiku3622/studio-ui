import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import {
  focusRingOutside,
  interactiveBase,
  sizeLadderRules,
  stateTransition,
} from "../internal/recipes";

// Button 정적 CSS. 색·border-color 는 resolveColorClassnames 가 클래스로 적용.
// size 는 5단 ladder 모두 — 공통 sizeLadderRules 를 spread.
// calc 식 없음 — 모든 값은 ladder 의 *그 단계* 토큰.

export const buttonRoot = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: tokens.shapes.gap.sm,
  ...interactiveBase,
  // fontWeight 는 buttonSize 에서 size 별 결정 (xs/sm=400 · md=500 · lg=600 · xl=700).
  lineHeight: 1,
  whiteSpace: "nowrap",
  userSelect: "none",
  transition: [
    stateTransition("background-color", "color", "border-color"),
    `transform ${tokens.motion.press.duration} ${tokens.motion.press.easing}`,
  ].join(", "),
  selectors: {
    "&:active": { transform: `translateY(${tokens.motion.press.offset})` },
    // outside ring — primary solid bg=primary-500 위에서도 visible (inside ring 은 같은 색이라 묻힘).
    // outline 은 box-model 외부라 layout 영향 0.
    "&:focus-visible": focusRingOutside,
    "&:disabled": { cursor: "not-allowed" },
  },
});

// Button 만의 fontWeight ladder — chrome 이 커질수록 텍스트도 무거워져야 비례 회복.
// Field/Dropdown/SearchInput 은 input value 자리라 weight 변동 없음.
// 버튼은 본질적으로 강조 요소 → 바닥값은 medium(500) 이 floor.
// xs/sm/md = 500 (작은 칩성~anchor, ladder 구분은 size 가 짊),
// lg = 600 (CTA), xl = 700 (큰 CTA).
const BUTTON_WEIGHTS = { xs: 500, sm: 500, md: 500, lg: 600, xl: 700 } as const;

export const buttonSize = styleVariants(sizeLadderRules, (rule, key) => ({
  ...rule,
  fontWeight: BUTTON_WEIGHTS[key],
}));
