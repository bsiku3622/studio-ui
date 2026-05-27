import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside } from "../internal/recipes";

// Link — semantic anchor. 주변 텍스트 안에 흐름 (inline).
// default: no underline, hover/focus 시 underline. cream/editorial 의 절제된 미적 정체성.
// color = AccentColors → s700 (text 자리는 진한 슬롯).
export const linkRoot = style({
  color: "inherit",
  textDecoration: "none",
  cursor: "pointer",
  borderRadius: tokens.shapes.radius.interaction,
  transition: `color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  selectors: {
    "&:hover": { textDecoration: "underline" },
    "&:focus-visible": focusRingOutside,
  },
});

export const linkColor = styleVariants({
  terracotta: { color: tokens.color.accent.terracotta.s700 },
  rust: { color: tokens.color.accent.rust.s700 },
  mustard: { color: tokens.color.accent.mustard.s700 },
  sage: { color: tokens.color.accent.sage.s700 },
  mauve: { color: tokens.color.accent.mauve.s700 },
  teal: { color: tokens.color.accent.teal.s700 },
  sky: { color: tokens.color.accent.sky.s700 },
  stone: { color: tokens.color.accent.stone.s700 },
  primary: { color: tokens.color.accent.primary.s700 },
});

// underline 항상 표시 (강조 자리)
export const linkUnderline = style({
  textDecoration: "underline",
});
