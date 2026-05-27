import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Dot — Marker atom. 자기 ladder 없음 — dot axis (5 단) 를 그대로 쓴다.
// 색은 resolveColorClassnames (solid variant) 가 backgroundColor 로 박는다.
export const dotRoot = style({
  display: "inline-block",
  borderRadius: "50%",
  flexShrink: 0,
});

export const dotSize = styleVariants({
  xs: { width: tokens.shapes.dot.xs, height: tokens.shapes.dot.xs },
  sm: { width: tokens.shapes.dot.sm, height: tokens.shapes.dot.sm },
  md: { width: tokens.shapes.dot.md, height: tokens.shapes.dot.md },
  lg: { width: tokens.shapes.dot.lg, height: tokens.shapes.dot.lg },
  xl: { width: tokens.shapes.dot.xl, height: tokens.shapes.dot.xl },
});
