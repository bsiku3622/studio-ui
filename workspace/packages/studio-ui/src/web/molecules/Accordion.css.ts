import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, stateTransition } from "../internal/recipes";

export const accordionRoot = style({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

export const accordionItem = style({
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
});

export const accordionTrigger = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.md.layout,
  paddingLeft: 0,
  paddingRight: 0,
  background: "transparent",
  borderWidth: 0,
  borderStyle: "solid",
  fontFamily: "inherit",
  fontSize: tokens.text.variant.body.size,
  fontWeight: 500,
  color: tokens.color.semantic.fg,
  cursor: "pointer",
  textAlign: "left",
  outline: "none",
  transition: stateTransition("color"),
  selectors: {
    "&:hover": { color: tokens.color.semantic.fg },
    "&:focus-visible": focusRingInside,
  },
});

export const accordionCaret = style({
  display: "inline-flex",
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
  transition: stateTransition("transform"),
  selectors: {
    "&[data-open='true']": { transform: "rotate(180deg)" },
  },
});

export const accordionPanel = style({
  paddingBottom: tokens.shapes.padding.md.layout,
  fontSize: tokens.text.variant.body.size,
  color: tokens.color.semantic.fgMuted,
});
