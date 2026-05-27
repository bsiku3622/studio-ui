import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, sizeLadderRules } from "../internal/recipes";

// SearchInput wrapper — Field 시각 (border, radius, padding) 을 외부 div 가 소유.
// 내부 Field 는 ghost variant 라 자기 border 없음.
export const searchRoot = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  background: tokens.color.surface.elevated,
  color: tokens.color.semantic.fg,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  transition: `border-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  selectors: {
    "&:focus-within": focusRingInside,
  },
});

export const searchSize = styleVariants(sizeLadderRules);

export const searchIcon = style({
  display: "inline-flex",
  flexShrink: 0,
  color: tokens.color.semantic.fgMuted,
});

// Inner input — wrapper 가 visual 소유. input 은 background 없음, border 없음.
export const searchInput = style({
  flex: 1,
  minWidth: 0,
  appearance: "none",
  background: "transparent",
  border: "none",
  outline: "none",
  height: "100%",
  padding: 0,
  margin: 0,
  fontFamily: "inherit",
  fontSize: "inherit",
  color: "inherit",
  selectors: {
    "&::placeholder": { color: tokens.color.semantic.fgMuted },
  },
});

