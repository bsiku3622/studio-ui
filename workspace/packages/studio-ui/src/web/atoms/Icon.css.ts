import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const iconRoot = style({
  strokeWidth: tokens.shapes.constants.iconStrokeWidth,
  flexShrink: 0,
});

// 5단 ladder — icon size 토큰.
export const iconSize = styleVariants({
  xs: { width: tokens.shapes.dot.xs, height: tokens.shapes.dot.xs },
  sm: { width: tokens.shapes.dot.sm, height: tokens.shapes.dot.sm },
  md: { width: tokens.shapes.dot.md, height: tokens.shapes.dot.md },
  lg: { width: tokens.shapes.dot.lg, height: tokens.shapes.dot.lg },
  xl: { width: tokens.shapes.dot.xl, height: tokens.shapes.dot.xl },
});
