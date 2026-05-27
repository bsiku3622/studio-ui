import { keyframes, style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const spin = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
});

export const spinnerRoot = style({
  borderRadius: "50%",
  borderWidth: tokens.shapes.atom.spinnerBorderWidth,
  borderStyle: "solid",
  borderColor: "currentColor transparent transparent transparent",
  animation: `${spin} ${tokens.motion.loop.spin} linear infinite`,
  display: "inline-block",
  flexShrink: 0,
});

// Icon ladder 공유.
export const spinnerSize = styleVariants({
  xs: { width: tokens.shapes.dot.xs, height: tokens.shapes.dot.xs },
  sm: { width: tokens.shapes.dot.sm, height: tokens.shapes.dot.sm },
  md: { width: tokens.shapes.dot.md, height: tokens.shapes.dot.md },
  lg: { width: tokens.shapes.dot.lg, height: tokens.shapes.dot.lg },
  xl: { width: tokens.shapes.dot.xl, height: tokens.shapes.dot.xl },
});
