import { globalStyle, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, stateTransition } from "../internal/recipes";

// Form atom — atom intrinsic 16px (shape-system 의 예외 자리).

export const checkboxLabel = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  cursor: "pointer",
  userSelect: "none",
  fontSize: tokens.text.variant.body.size,
  color: tokens.color.semantic.fg,
});

export const checkboxInput = style({
  position: "absolute",
  width: 0,
  height: 0,
  opacity: 0,
  pointerEvents: "none",
});

export const checkboxBox = style({
  width: tokens.shapes.atom.checkbox,
  height: tokens.shapes.atom.checkbox,
  flexShrink: 0,
  borderRadius: tokens.shapes.radius.interaction,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  background: tokens.color.surface.elevated,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "transparent",
  transition: stateTransition("background-color", "border-color", "color"),
});

globalStyle(`${checkboxInput}:checked + ${checkboxBox}`, {
  background: tokens.color.accent.primary.s500,
  borderColor: tokens.color.accent.primary.s500,
  color: tokens.color.accent.primary.canvas,
});

globalStyle(`${checkboxInput}:focus-visible + ${checkboxBox}`, focusRingOutside);

globalStyle(`${checkboxInput}:disabled + ${checkboxBox}`, {
  opacity: tokens.color.system.disabledOpacity,
  cursor: "not-allowed",
});

// disabled cursor 를 label 전체에 — 시각 affordance 일관.
globalStyle(`${checkboxLabel}:has(${checkboxInput}:disabled)`, {
  cursor: "not-allowed",
});
