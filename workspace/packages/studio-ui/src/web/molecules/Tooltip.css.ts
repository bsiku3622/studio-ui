import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Tooltip — portal'd + fixed-positioned. 좌표는 inline (computeTooltipPosition).
// 시각: 작은 padding · text caption · max-width · 강한 contrast (semantic.fg bg).
export const tooltipWrapper = style({
  position: "relative",
  display: "inline-flex",
});

export const tooltipContent = style({
  zIndex: tokens.layout.z.overlay,
  pointerEvents: "none",
  maxWidth: tokens.layout.chrome.tooltipMaxWidth,
  background: tokens.color.semantic.fg,
  color: tokens.color.semantic.bg,
  borderRadius: tokens.shapes.radius.layout.sm,
  paddingLeft: tokens.shapes.padding.sm.interaction,
  paddingRight: tokens.shapes.padding.sm.interaction,
  paddingTop: tokens.shapes.atom.kbdPaddingX,
  paddingBottom: tokens.shapes.atom.kbdPaddingX,
  fontSize: tokens.text.variant.caption.size,
  lineHeight: tokens.text.variant.caption.lineHeight,
  whiteSpace: "normal",
});
