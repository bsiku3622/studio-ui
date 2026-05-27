import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, stateTransition } from "../internal/recipes";

// Tabs — list + trigger. 모든 수치 ladder 토큰.
// cream2 의 tab-trigger padding (10 14) → paddingY sm (5) + paddingX lg (14) 매핑.
// 활성 border (2px) → focus-ring-width 와 동일 자리 (강조 두께).

export const tabList = style({
  display: "flex",
  gap: 0,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
});

export const tabTrigger = style({
  paddingTop: tokens.shapes.padding.sm.interaction,
  paddingBottom: tokens.shapes.padding.sm.interaction,
  paddingLeft: tokens.shapes.padding.lg.interaction,
  paddingRight: tokens.shapes.padding.lg.interaction,
  fontSize: tokens.text.variant.body.size,
  fontFamily: "inherit",
  fontWeight: 500,
  color: tokens.color.semantic.fgMuted,
  background: "transparent",
  borderWidth: 0,
  borderStyle: "solid",
  borderBottomWidth: tokens.shapes.constants.focusRingWidth,
  borderBottomColor: "transparent",
  marginBottom: `calc(-1 * ${tokens.shapes.constants.borderWidth})`,
  cursor: "pointer",
  outline: "none",
  transition: stateTransition("color", "border-color"),
  selectors: {
    "&:hover:not([data-active=true])": { color: tokens.color.semantic.fg },
    "&:focus-visible": focusRingInside,
  },
});

export const tabTriggerActive = style({
  color: tokens.color.accent.primary.s600,
  borderBottomColor: tokens.color.accent.primary.s500,
});
