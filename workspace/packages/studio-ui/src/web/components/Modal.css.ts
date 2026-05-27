import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const slideUp = keyframes({
  from: {
    opacity: 0,
    transform: `translateY(${tokens.motion.enter.offset}) scale(${tokens.motion.enter.scale})`,
  },
  to: { opacity: 1, transform: "translateY(0) scale(1)" },
});

export const modalRoot = style({
  position: "fixed",
  inset: 0,
  zIndex: tokens.layout.z.modal,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const modalBackdrop = style({
  position: "absolute",
  inset: 0,
  background: tokens.color.surface.overlay,
  backdropFilter: `blur(${tokens.shapes.constants.overlayBlur})`,
  animation: `${fadeIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const modalDialog = style({
  position: "relative",
  background: tokens.color.surface.elevated,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.lg,
  width: "90vw",
  maxWidth: tokens.layout.chrome.modalMaxWidth,
  maxHeight: "85vh",
  display: "flex",
  flexDirection: "column",
  boxShadow: tokens.shapes.shadow.lg,
  overflow: "hidden",
  animation: `${slideUp} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const modalHeader = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.md.layout,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
  flexShrink: 0,
});

// title 없이 close 버튼만 있을 때 — 버튼을 우측으로.
export const modalHeaderEnd = style({
  justifyContent: "flex-end",
});

export const modalBody = style({
  padding: tokens.shapes.padding.lg.layout,
  overflowY: "auto",
  flex: 1,
});

export const modalFooter = style({
  display: "flex",
  justifyContent: "flex-end",
  gap: tokens.shapes.gap.md,
  paddingTop: tokens.shapes.padding.sm.layout,
  paddingBottom: tokens.shapes.padding.sm.layout,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  borderTopWidth: tokens.shapes.constants.borderWidth,
  borderTopStyle: "solid",
  borderTopColor: tokens.color.semantic.border,
  flexShrink: 0,
});
