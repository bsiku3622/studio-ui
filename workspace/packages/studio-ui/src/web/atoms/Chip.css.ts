import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, markerEllipsis } from "../internal/recipes";

// Chip — pill 모양 Interactive atom. default size = sm (cream2 의 28px).
// 색 · hover · active 는 resolveColorClassnames 클래스가 소유 (Chip.tsx).
// pill = constants.pillRadius (999px) — radius ladder 에 없는 특수.
export const chipRoot = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  fontWeight: 500,
  lineHeight: 1,
  whiteSpace: "nowrap",
  height: tokens.shapes.height.md.interaction,
  paddingLeft: tokens.shapes.padding.md.interaction,
  paddingRight: tokens.shapes.padding.md.interaction,
  borderRadius: tokens.shapes.constants.pillRadius,
  fontSize: tokens.text.variant.caption.size,
  fontFamily: "inherit",
  cursor: "pointer",
  outline: "none",
  // Tag 와 동일 정책: 부모 폭 안전망 + ellipsis.
  ...markerEllipsis,
  selectors: {
    "&:focus-visible": focusRingOutside,
  },
});
