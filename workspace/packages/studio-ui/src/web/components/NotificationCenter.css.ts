import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const notificationItem = style({
  display: "flex",
  alignItems: "flex-start",
  gap: tokens.shapes.gap.md,
  padding: tokens.shapes.padding.md.layout,
  borderRadius: tokens.shapes.radius.layout.sm,
  cursor: "pointer",
  transition: `background-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  selectors: {
    "&:hover": { background: tokens.color.interaction.overlayHover },
    "&[data-unread='true']": { background: tokens.color.accent.primary.s100 },
  },
});

export const notificationItemBody = style({
  flex: 1,
  minWidth: 0,
});

export const notificationTime = style({
  fontSize: tokens.text.variant.caption.size,
  color: tokens.color.semantic.fgMuted,
});

export const notificationEmpty = style({
  padding: tokens.shapes.padding.xl.layout,
  textAlign: "center",
  color: tokens.color.semantic.fgMuted,
});
