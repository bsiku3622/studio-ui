import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// IconBox — 아이콘/짧은 글리프를 감싸는 *정사각* 마커. Avatar 의 사각 자매.
// 자기 ladder 없음 — height.interaction (5 단) 재사용 (Avatar 와 같은 정당).

export const iconBoxRoot = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  overflow: "hidden",
});

const square = (s: "xs" | "sm" | "md" | "lg" | "xl") => ({
  width: tokens.shapes.height[s].interaction,
  height: tokens.shapes.height[s].interaction,
});

export const iconBoxSize = styleVariants({
  xs: square("xs"),
  sm: square("sm"),
  md: square("md"),
  lg: square("lg"),
  xl: square("xl"),
});

export const iconBoxRadius = styleVariants({
  sm: { borderRadius: tokens.shapes.radius.layout.sm },
  md: { borderRadius: tokens.shapes.radius.layout.md },
  lg: { borderRadius: tokens.shapes.radius.layout.lg },
});
