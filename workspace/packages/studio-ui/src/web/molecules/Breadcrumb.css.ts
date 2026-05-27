import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Breadcrumb — crumbs + separator. inline row, caption size.
export const breadcrumbRoot = style({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: tokens.shapes.gap.xs,
  fontSize: tokens.text.variant.caption.size,
  color: tokens.color.semantic.fgMuted,
});

export const breadcrumbCurrent = style({
  color: tokens.color.semantic.fg,
  fontWeight: 500,
});

export const breadcrumbSeparator = style({
  color: tokens.color.semantic.fgMuted,
  userSelect: "none",
  display: "inline-flex",
  alignItems: "center",
});

export const breadcrumbCrumb = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
});
