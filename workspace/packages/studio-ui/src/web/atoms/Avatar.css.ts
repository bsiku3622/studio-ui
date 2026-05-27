import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const avatarRoot = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "50%",
  fontWeight: 600,
  flexShrink: 0,
  overflow: "hidden",
});

// Avatar 는 자기 ladder 없음 — height.interaction (5 단) 을 그대로 쓴다.
// 폰트는 text variant ladder 와 매핑.
export const avatarSize = styleVariants({
  xs: {
    width: tokens.shapes.height.xs.interaction,
    height: tokens.shapes.height.xs.interaction,
    fontSize: tokens.text.variant.overline.size,
  },
  sm: {
    width: tokens.shapes.height.sm.interaction,
    height: tokens.shapes.height.sm.interaction,
    fontSize: tokens.text.variant.overline.size,
  },
  md: {
    width: tokens.shapes.height.md.interaction,
    height: tokens.shapes.height.md.interaction,
    fontSize: tokens.text.variant.caption.size,
  },
  lg: {
    width: tokens.shapes.height.lg.interaction,
    height: tokens.shapes.height.lg.interaction,
    fontSize: tokens.text.variant.body.size,
  },
  xl: {
    width: tokens.shapes.height.xl.interaction,
    height: tokens.shapes.height.xl.interaction,
    fontSize: tokens.text.variant.body.size,
  },
});

export const avatarImg = style({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});
