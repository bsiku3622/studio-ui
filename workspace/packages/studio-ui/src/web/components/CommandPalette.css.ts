import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});
const slideDown = keyframes({
  from: {
    opacity: 0,
    transform: `translateY(calc(-1 * ${tokens.motion.enter.offset})) scale(${tokens.motion.enter.scale})`,
  },
  to: { opacity: 1, transform: "translateY(0) scale(1)" },
});

export const paletteRoot = style({
  position: "fixed",
  inset: 0,
  zIndex: tokens.layout.z.modal,
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  paddingTop: "10vh",
});

export const paletteBackdrop = style({
  position: "absolute",
  inset: 0,
  background: tokens.color.surface.overlay,
  backdropFilter: `blur(${tokens.shapes.constants.overlayBlur})`,
  animation: `${fadeIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const paletteDialog = style({
  position: "relative",
  width: "90vw",
  maxWidth: tokens.shapes.width.xl.layout,
  background: tokens.color.surface.elevated,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.lg,
  boxShadow: tokens.shapes.shadow.lg,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  animation: `${slideDown} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const paletteSearch = style({
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
  padding: tokens.shapes.padding.md.layout,
});

export const paletteList = style({
  maxHeight: "50vh",
  overflowY: "auto",
  padding: tokens.shapes.padding.xs.layout,
});

export const paletteEmpty = style({
  padding: tokens.shapes.padding.lg.layout,
  textAlign: "center",
  color: tokens.color.semantic.fgMuted,
  fontSize: tokens.text.variant.body.size,
});

export const paletteItem = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  height: tokens.shapes.height.md.interaction,
  paddingLeft: tokens.shapes.padding.sm.interaction,
  paddingRight: tokens.shapes.padding.sm.interaction,
  borderRadius: tokens.shapes.radius.interaction,
  cursor: "pointer",
  fontFamily: "inherit",
  fontSize: tokens.text.variant.body.size,
  textAlign: "left",
  outline: "none",
});

export const paletteItemIcon = style({
  display: "inline-flex",
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
});

export const paletteItemLabel = style({
  flex: 1,
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const paletteItemTrailing = style({
  flexShrink: 0,
});
