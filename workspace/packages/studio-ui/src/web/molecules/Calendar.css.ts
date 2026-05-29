import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside } from "../internal/recipes";

// Calendar — month grid. 7 col × up to 6 row.
export const calendarRoot = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.sm,
  padding: tokens.shapes.padding.md.layout,
  width: "fit-content",
});

export const calendarHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: tokens.shapes.gap.sm,
});

export const calendarGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: tokens.shapes.gap.xs,
});

export const calendarWeekday = style({
  textAlign: "center",
  fontFamily: tokens.font.mono,
  fontSize: tokens.text.variant.overline.size,
  fontWeight: tokens.text.variant.overline.weight,
  color: tokens.color.semantic.fgMuted,
  letterSpacing: tokens.text.variant.overline.tracking,
  textTransform: "uppercase",
  paddingTop: tokens.shapes.atom.kbdPaddingX,
  paddingBottom: tokens.shapes.atom.kbdPaddingX,
});

export const calendarCell = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: tokens.shapes.height.md.interaction,
  height: tokens.shapes.height.md.interaction,
  borderRadius: tokens.shapes.radius.interaction,
  fontSize: tokens.text.variant.caption.size,
  fontFamily: "inherit",
  color: tokens.color.semantic.fg,
  background: "transparent",
  borderWidth: 0,
  borderStyle: "solid",
  cursor: "pointer",
  outline: "none",
  transition: `background-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  selectors: {
    "&:hover": { background: tokens.color.interaction.overlayHover },
    "&:focus-visible": focusRingInside,
    "&:disabled": { cursor: "not-allowed", color: tokens.color.semantic.fgMuted },
  },
});

export const calendarCellOutsideMonth = style({
  color: tokens.color.semantic.fgMuted,
  opacity: 0.6,
});

export const calendarCellToday = style({
  borderWidth: tokens.shapes.constants.borderWidth,
  borderColor: tokens.color.accent.primary.s500,
});

export const calendarCellSelected = style({
  background: tokens.color.accent.primary.s500,
  color: tokens.color.accent.primary.canvas,
  selectors: {
    "&:hover": { background: tokens.color.accent.primary.s600 },
  },
});

export const calendarCellPlaceholder = style({
  visibility: "hidden",
});
