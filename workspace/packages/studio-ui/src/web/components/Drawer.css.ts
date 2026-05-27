import { keyframes, style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const slideFromRight = keyframes({
  from: { transform: "translateX(100%)" },
  to: { transform: "translateX(0)" },
});
const slideFromLeft = keyframes({
  from: { transform: "translateX(-100%)" },
  to: { transform: "translateX(0)" },
});
const slideFromTop = keyframes({
  from: { transform: "translateY(-100%)" },
  to: { transform: "translateY(0)" },
});
const slideFromBottom = keyframes({
  from: { transform: "translateY(100%)" },
  to: { transform: "translateY(0)" },
});

export const drawerRoot = style({
  position: "fixed",
  inset: 0,
  zIndex: tokens.layout.z.modal,
});

export const drawerBackdrop = style({
  position: "absolute",
  inset: 0,
  background: tokens.color.surface.overlay,
  backdropFilter: `blur(${tokens.shapes.constants.overlayBlur})`,
  animation: `${fadeIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const drawerPanel = style({
  position: "absolute",
  background: tokens.color.surface.elevated,
  borderColor: tokens.color.semantic.border,
  borderStyle: "solid",
  boxShadow: tokens.shapes.shadow.lg,
  display: "flex",
  flexDirection: "column",
});

export const drawerSide = styleVariants({
  right: {
    top: 0,
    right: 0,
    bottom: 0,
    width: tokens.shapes.width.xl.layout,
    maxWidth: "90vw",
    borderLeftWidth: tokens.shapes.constants.borderWidth,
    animation: `${slideFromRight} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
  },
  left: {
    top: 0,
    left: 0,
    bottom: 0,
    width: tokens.shapes.width.xl.layout,
    maxWidth: "90vw",
    borderRightWidth: tokens.shapes.constants.borderWidth,
    animation: `${slideFromLeft} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
  },
  top: {
    top: 0,
    left: 0,
    right: 0,
    maxHeight: "90vh",
    borderBottomWidth: tokens.shapes.constants.borderWidth,
    animation: `${slideFromTop} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
  },
  bottom: {
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "90vh",
    borderTopWidth: tokens.shapes.constants.borderWidth,
    animation: `${slideFromBottom} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
  },
});

export const drawerHeader = style({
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

export const drawerHeaderEnd = style({
  justifyContent: "flex-end",
});

export const drawerBody = style({
  padding: tokens.shapes.padding.lg.layout,
  overflowY: "auto",
  flex: 1,
});

export const drawerFooter = style({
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
