import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const codeBlockRoot = style({
  position: "relative",
  background: tokens.color.surface.subtle,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.md,
  overflow: "hidden",
});

export const codeBlockHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingLeft: tokens.shapes.padding.md.layout,
  paddingRight: tokens.shapes.padding.sm.layout,
  paddingTop: tokens.shapes.atom.kbdPaddingX,
  paddingBottom: tokens.shapes.atom.kbdPaddingX,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
  background: tokens.color.surface.elevated,
  fontSize: tokens.text.variant.caption.size,
  fontFamily: tokens.font.mono,
  color: tokens.color.semantic.fgMuted,
});

export const codeBlockBody = style({
  display: "flex",
  overflowX: "auto",
  fontFamily: tokens.font.mono,
  fontSize: tokens.text.variant.caption.size,
  lineHeight: tokens.text.variant.body.lineHeight,
});

export const codeBlockLineNumbers = style({
  flexShrink: 0,
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.md.layout,
  paddingLeft: tokens.shapes.padding.md.layout,
  paddingRight: tokens.shapes.padding.sm.layout,
  color: tokens.color.semantic.fgMuted,
  textAlign: "right",
  userSelect: "none",
  borderRightWidth: tokens.shapes.constants.borderWidth,
  borderRightStyle: "solid",
  borderRightColor: tokens.color.semantic.border,
});

export const codeBlockCode = style({
  flex: 1,
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.md.layout,
  paddingLeft: tokens.shapes.padding.md.layout,
  paddingRight: tokens.shapes.padding.md.layout,
  whiteSpace: "pre",
  color: tokens.color.semantic.fg,
});
