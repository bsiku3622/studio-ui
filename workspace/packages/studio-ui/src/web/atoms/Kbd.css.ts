import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const kbdRoot = style({
  display: "inline-flex",
  alignItems: "center",
  height: tokens.shapes.atom.kbdHeight,
  paddingLeft: tokens.shapes.atom.kbdPaddingX,
  paddingRight: tokens.shapes.atom.kbdPaddingX,
  background: tokens.color.surface.subtle,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.interaction,
  fontFamily: tokens.font.mono,
  fontSize: tokens.text.variant.overline.size,
  color: tokens.color.semantic.fgMuted,
  letterSpacing: tokens.text.tracking.tight,
  flexShrink: 0,
});
