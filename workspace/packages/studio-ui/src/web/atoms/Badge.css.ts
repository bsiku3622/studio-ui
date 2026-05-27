import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { markerEllipsis } from "../internal/recipes";

// Badge — 모든 size 공통 (자기 1단). cream2 의 22px 자리.
// 색 · border-color 는 resolveColorClassnames 가 클래스로 적용.
export const badgeRoot = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  height: tokens.shapes.height.sm.interaction,
  paddingLeft: tokens.shapes.atom.badgePaddingX,
  paddingRight: tokens.shapes.atom.badgePaddingX,
  // 텍스트 디자인은 Tag 와 일치 — chrome fontSize 축 · weight 500 · lineHeight 1.
  // (shape: height/padding/radius 는 Badge 고유 compact 정체성 유지.)
  fontSize: tokens.shapes.fontSize.xs,
  fontWeight: 500,
  lineHeight: 1,
  borderRadius: tokens.shapes.radius.interaction,
  whiteSpace: "nowrap",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  flexShrink: 0,
  fontFamily: "inherit",
  ...markerEllipsis,
});

export const badgeDot = style({
  width: tokens.shapes.dot.xs,
  height: tokens.shapes.dot.xs,
  borderRadius: "50%",
  background: "currentColor",
  flexShrink: 0,
});
