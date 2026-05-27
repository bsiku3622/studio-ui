import { globalStyle, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, stateTransition } from "../internal/recipes";

// Form atom — atom intrinsic 32×18 track + 14×14 thumb (shape-system 의 예외).

export const switchLabel = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  cursor: "pointer",
  userSelect: "none",
  fontSize: tokens.text.variant.body.size,
  color: tokens.color.semantic.fg,
});

export const switchInput = style({
  position: "absolute",
  width: 0,
  height: 0,
  opacity: 0,
  pointerEvents: "none",
});

export const switchTrack = style({
  position: "relative",
  display: "inline-block",
  width: tokens.shapes.atom.toggleWidth,
  height: tokens.shapes.atom.toggleHeight,
  padding: 2,
  borderRadius: tokens.shapes.constants.pillRadius,
  background: tokens.color.semantic.border,
  flexShrink: 0,
  boxSizing: "border-box",
  transition: stateTransition("background-color"),
});

export const switchThumb = style({
  display: "block",
  width: tokens.shapes.atom.toggleThumb,
  height: tokens.shapes.atom.toggleThumb,
  borderRadius: "50%",
  background: tokens.color.accent.primary.canvas,
  willChange: "transform",
  transition: stateTransition("transform"),
});

// checked → 트랙 색 변경 + thumb 이동 (offset = thumb width)
globalStyle(`${switchInput}:checked + ${switchTrack}`, {
  background: tokens.color.accent.primary.s500,
});
globalStyle(`${switchInput}:checked + ${switchTrack} > ${switchThumb}`, {
  transform: `translateX(${tokens.shapes.atom.toggleThumb})`,
});

globalStyle(`${switchInput}:focus-visible + ${switchTrack}`, focusRingOutside);

globalStyle(`${switchInput}:disabled + ${switchTrack}`, {
  opacity: tokens.color.system.disabledOpacity,
  cursor: "not-allowed",
});

// disabled cursor 를 label 전체에 — 시각 affordance 일관.
globalStyle(`${switchLabel}:has(${switchInput}:disabled)`, {
  cursor: "not-allowed",
});
