import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const dividerRoot = style({
  flexShrink: 0,
  background: tokens.color.semantic.border,
});

export const dividerOrientation = styleVariants({
  horizontal: {
    width: "100%",
    height: tokens.shapes.constants.borderWidth,
  },
  vertical: {
    width: tokens.shapes.constants.borderWidth,
    alignSelf: "stretch",
  },
});
