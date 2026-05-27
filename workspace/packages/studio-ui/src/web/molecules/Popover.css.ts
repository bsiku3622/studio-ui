import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Popover — generic floating container. Portal'd + position:fixed (좌표는 inline).
// 시각 owner: bg · border · radius · shadow · animation. 좌표는 inline (computePosition).

export const popoverRoot = style({
  position: "relative",
  display: "inline-block",
});

const fadeIn = keyframes({
  from: { opacity: 0, transform: `scale(${tokens.motion.enter.scale})` },
  to: { opacity: 1, transform: "scale(1)" },
});

export const popoverContent = style({
  zIndex: tokens.layout.z.overlay,
  minWidth: "max-content",
  background: tokens.color.surface.elevated,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.md,
  boxShadow: tokens.shapes.shadow.md,
  animation: `${fadeIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
  transformOrigin: "center",
});

export const popoverTrigger = style({
  display: "inline-flex",
});
