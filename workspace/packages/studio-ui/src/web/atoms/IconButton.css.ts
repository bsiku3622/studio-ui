import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// IconButton 자기 size — 정사각형 (width=height=ladder height), padding=0, radius=그 단계.
export const iconButtonSize = styleVariants({
  xs: {
    width: tokens.shapes.height.xs.interaction,
    height: tokens.shapes.height.xs.interaction,
    padding: 0,
    borderRadius: tokens.shapes.radius.interaction,
  },
  sm: {
    width: tokens.shapes.height.sm.interaction,
    height: tokens.shapes.height.sm.interaction,
    padding: 0,
    borderRadius: tokens.shapes.radius.interaction,
  },
  md: {
    width: tokens.shapes.height.md.interaction,
    height: tokens.shapes.height.md.interaction,
    padding: 0,
    borderRadius: tokens.shapes.radius.interaction,
  },
  lg: {
    width: tokens.shapes.height.lg.interaction,
    height: tokens.shapes.height.lg.interaction,
    padding: 0,
    borderRadius: tokens.shapes.radius.interaction,
  },
  xl: {
    width: tokens.shapes.height.xl.interaction,
    height: tokens.shapes.height.xl.interaction,
    padding: 0,
    borderRadius: tokens.shapes.radius.interaction,
  },
});

// 내부 SVG — Icon.css 의 iconSize 와 동일한 ladder. 별도 export 하지 않고 IconButton 안에서 재사용 가능.
export const iconButtonSvg = style({
  strokeWidth: tokens.shapes.constants.iconStrokeWidth,
});

export const iconButtonSvgSize = styleVariants({
  xs: { width: tokens.shapes.dot.xs, height: tokens.shapes.dot.xs },
  sm: { width: tokens.shapes.dot.sm, height: tokens.shapes.dot.sm },
  md: { width: tokens.shapes.dot.md, height: tokens.shapes.dot.md },
  lg: { width: tokens.shapes.dot.lg, height: tokens.shapes.dot.lg },
  xl: { width: tokens.shapes.dot.xl, height: tokens.shapes.dot.xl },
});
