import { globalStyle, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, stateTransition } from "../internal/recipes";

// Form atom — atom intrinsic 16px (Checkbox 와 같은 자리, 원형).

export const radioLabel = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  cursor: "pointer",
  userSelect: "none",
  fontSize: tokens.text.variant.body.size,
  color: tokens.color.semantic.fg,
});

export const radioInput = style({
  position: "absolute",
  width: 0,
  height: 0,
  opacity: 0,
  pointerEvents: "none",
});

export const radioBox = style({
  width: tokens.shapes.atom.radio,
  height: tokens.shapes.atom.radio,
  flexShrink: 0,
  borderRadius: "50%",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  background: tokens.color.surface.elevated,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  transition: stateTransition("background-color", "border-color"),
});

export const radioDot = style({
  width: tokens.shapes.atom.radioDot,
  height: tokens.shapes.atom.radioDot,
  borderRadius: "50%",
  background: tokens.color.accent.primary.canvas,
  opacity: 0,
  transform: "scale(0.6)",
  transition: stateTransition("opacity", "transform"),
  selectors: {
    [`${radioInput}:checked + ${radioBox} > &`]: {
      opacity: 1,
      transform: "scale(1)",
    },
  },
});

globalStyle(`${radioInput}:checked + ${radioBox}`, {
  background: tokens.color.accent.primary.s500,
  borderColor: tokens.color.accent.primary.s500,
});

globalStyle(`${radioInput}:focus-visible + ${radioBox}`, focusRingOutside);

globalStyle(`${radioInput}:disabled + ${radioBox}`, {
  opacity: tokens.color.system.disabledOpacity,
  cursor: "not-allowed",
});

globalStyle(`${radioLabel}:has(${radioInput}:disabled)`, {
  cursor: "not-allowed",
});
