import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, stateTransition } from "../internal/recipes";

// Rating — 별점 atom. 별 크기는 dot ladder (작은 시각 요소 공용 축) 재사용.

export const ratingRoot = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
});

export const ratingStar = style({
  appearance: "none",
  background: "transparent",
  border: 0,
  padding: 0,
  margin: 0,
  cursor: "pointer",
  outline: "none",
  display: "inline-flex",
  color: tokens.color.semantic.border,
  transition: stateTransition("color", "transform"),
  selectors: {
    "&:focus-visible": focusRingOutside,
    "&:disabled": { cursor: "default" },
  },
});

// 채워진 별 — primary accent.
export const ratingStarFilled = style({
  color: tokens.color.accent.primary.s500,
});

export const ratingStarReadonly = style({
  cursor: "default",
});

const dot = (s: "xs" | "sm" | "md" | "lg" | "xl") => ({
  width: tokens.shapes.dot[s],
  height: tokens.shapes.dot[s],
});

export const ratingSize = styleVariants({
  xs: dot("xs"),
  sm: dot("sm"),
  md: dot("md"),
  lg: dot("lg"),
  xl: dot("xl"),
});
