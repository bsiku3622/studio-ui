import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const progressTrack = style({
  width: "100%",
  height: tokens.shapes.atom.progressBarHeight,
  background: tokens.color.surface.subtle,
  borderRadius: tokens.shapes.constants.pillRadius,
  overflow: "hidden",
});

export const progressBar = style({
  height: "100%",
  borderRadius: tokens.shapes.constants.pillRadius,
  transition: `width ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
});

// AccentColors × s500 — background 색을 className 으로.
export const progressBarColor = styleVariants({
  terracotta: { background: tokens.color.accent.terracotta.s500 },
  rust: { background: tokens.color.accent.rust.s500 },
  mustard: { background: tokens.color.accent.mustard.s500 },
  sage: { background: tokens.color.accent.sage.s500 },
  mauve: { background: tokens.color.accent.mauve.s500 },
  teal: { background: tokens.color.accent.teal.s500 },
  sky: { background: tokens.color.accent.sky.s500 },
  stone: { background: tokens.color.accent.stone.s500 },
  primary: { background: tokens.color.accent.primary.s500 },
});
