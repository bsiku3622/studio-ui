import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

// LoadingOverlay — full-page (또는 자기 부모) overlay + center spinner.
// scope='page' → fixed inset 0. scope='parent' → absolute inset 0 (가까운 relative ancestor).
export const overlayBase = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  gap: tokens.shapes.gap.md,
  background: tokens.color.surface.overlay,
  backdropFilter: `blur(${tokens.shapes.constants.overlayBlur})`,
  animation: `${fadeIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const overlayPage = style({
  position: "fixed",
  inset: 0,
  zIndex: tokens.layout.z.overlay,
});

export const overlayParent = style({
  position: "absolute",
  inset: 0,
  zIndex: tokens.layout.z.raised,
});

export const overlayMessage = style({
  color: tokens.color.semantic.fg,
  fontSize: tokens.text.variant.body.size,
});
