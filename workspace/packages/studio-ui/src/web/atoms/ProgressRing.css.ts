import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// ProgressRing — Marker atom. circular progress. Icon ladder 공유 (xs..xl).
// Spinner 와 형제 — Spinner 는 indeterminate (회전), ProgressRing 은 value-based (호 길이).
export const ringRoot = style({
  display: "inline-block",
  flexShrink: 0,
});

export const ringSize = styleVariants({
  xs: { width: tokens.shapes.dot.xs, height: tokens.shapes.dot.xs },
  sm: { width: tokens.shapes.dot.sm, height: tokens.shapes.dot.sm },
  md: { width: tokens.shapes.dot.md, height: tokens.shapes.dot.md },
  lg: { width: tokens.shapes.dot.lg, height: tokens.shapes.dot.lg },
  xl: { width: tokens.shapes.dot.xl, height: tokens.shapes.dot.xl },
});

// track (배경 호) — semantic.border 색.
export const ringTrack = style({
  stroke: tokens.color.semantic.border,
  fill: "none",
});

// progress (앞 호) — AccentColors.
export const ringProgress = style({
  fill: "none",
  transition: `stroke-dashoffset ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  transform: "rotate(-90deg)",
  transformOrigin: "center",
});

export const ringProgressColor = styleVariants({
  terracotta: { stroke: tokens.color.accent.terracotta.s500 },
  rust: { stroke: tokens.color.accent.rust.s500 },
  mustard: { stroke: tokens.color.accent.mustard.s500 },
  sage: { stroke: tokens.color.accent.sage.s500 },
  mauve: { stroke: tokens.color.accent.mauve.s500 },
  teal: { stroke: tokens.color.accent.teal.s500 },
  sky: { stroke: tokens.color.accent.sky.s500 },
  stone: { stroke: tokens.color.accent.stone.s500 },
  primary: { stroke: tokens.color.accent.primary.s500 },
});
