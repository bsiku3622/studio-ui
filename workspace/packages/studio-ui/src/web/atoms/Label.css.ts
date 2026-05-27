import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const labelRoot = style({
  fontWeight: 500,
  color: tokens.color.semantic.fg,
});

export const labelRequiredStar = style({
  color: tokens.color.status.error.s500,
  marginLeft: tokens.shapes.gap.xs,
});
