import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import {
  focusRingInside,
  interactiveBase,
  sizeLadderRules,
  stateTransition,
} from "../internal/recipes";

// Dropdown trigger — Field 시각 (height ladder · border · outline · padding) 을 button 으로.
// color/variant 는 호출자가 resolveColorClassnames 결과로 부착 (Field 와 동일 시스템).
export const dropdownTrigger = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: tokens.shapes.gap.sm,
  ...interactiveBase,
  width: "100%",
  color: tokens.color.semantic.fg,
  background: tokens.color.surface.elevated,
  borderColor: tokens.color.semantic.border,
  textAlign: "left",
  transition: stateTransition("border-color", "background-color"),
  selectors: {
    "&:focus-visible": focusRingInside,
    "&:disabled": { cursor: "not-allowed" },
  },
});

export const dropdownTriggerSize = styleVariants(sizeLadderRules);

export const dropdownTriggerPlaceholder = style({
  color: tokens.color.semantic.fgMuted,
});

export const dropdownTriggerCaret = style({
  display: "inline-flex",
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
});
