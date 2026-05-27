import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside } from "../internal/recipes";

// Menu — vertical list of actions. Stack 위에서 자기 패딩 0, gap xs.
// MenuItem — NavItem 시각과 비슷. 색·hover 는 resolveColorClassnames 소유
// (surface canvas ghost — Menu.tsx). css.ts 는 구조만.
export const menuRoot = style({
  minWidth: tokens.shapes.width.md.layout,
  padding: tokens.shapes.padding.xs.layout,
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.xs,
});

export const menuItem = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  height: tokens.shapes.height.md.interaction,
  paddingLeft: tokens.shapes.padding.sm.interaction,
  paddingRight: tokens.shapes.padding.sm.interaction,
  borderRadius: tokens.shapes.radius.interaction,
  fontSize: tokens.text.variant.body.size,
  fontFamily: "inherit",
  fontWeight: 400,
  cursor: "pointer",
  textAlign: "left",
  outline: "none",
  selectors: {
    "&:focus-visible": focusRingInside,
    "&:disabled": { cursor: "not-allowed" },
  },
});

export const menuItemIcon = style({
  display: "inline-flex",
  flexShrink: 0,
});

export const menuItemLabel = style({
  flex: 1,
  textAlign: "left",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const menuItemTrailing = style({
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
});
