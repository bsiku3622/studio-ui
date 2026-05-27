import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const filterPanelRoot = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.lg,
  background: tokens.color.surface.elevated,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.md,
  padding: tokens.shapes.padding.md.layout,
});

export const filterPanelHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

export const filterPanelFooter = style({
  display: "flex",
  justifyContent: "flex-end",
  gap: tokens.shapes.gap.sm,
  paddingTop: tokens.shapes.padding.md.layout,
  borderTopWidth: tokens.shapes.constants.borderWidth,
  borderTopStyle: "solid",
  borderTopColor: tokens.color.semantic.border,
});
