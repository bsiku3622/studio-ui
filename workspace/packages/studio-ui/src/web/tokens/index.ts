// Token public API.
//
// web 패키지는 자기 *shape · text · layout* 타입만 노출. color · motion 토큰 객체와
// 타입은 @studio-ui/core 에서 직접 import (tokens.color · tokens.motion 도 core 가 source).

export { tokens } from "./tokens";

// Types — web 고유 (shape · text · layout)
export type {
  ShapeSizes,
  ShapeIntent,
  RadiusLayoutSize,
  ShadowLevels,
  TextureTypes,
  ShapeOverrideKeys,
} from "./shapes";
export type { TextVariants, TextWeight, TextTracking } from "./text";
export type {
  LayoutLadderSize,
  LayoutSizeIntent,
  LayoutWidth,
  LayoutHeight,
  LayoutPosition,
  LayoutInsetSize,
  LayoutZIndex,
  LayoutTilt,
  LayoutSelfAlign,
  LayoutScrollAxis,
} from "./layout";

// Iteration arrays
export {
  SHAPE_SIZES,
  RADIUS_LAYOUT_SIZES,
  SHADOW_LEVELS,
  TEXTURE_TYPES,
  SHAPE_OVERRIDE_KEYS,
} from "./shapes";
export { TEXT_VARIANTS } from "./text";
export {
  LAYOUT_LADDER_SIZES,
  LAYOUT_SIZE_INTENT_KEYS,
  LAYOUT_POSITION_KEYS,
  LAYOUT_INSET_KEYS,
  LAYOUT_Z_TIER_KEYS,
  LAYOUT_TILT_KEYS,
  LAYOUT_SELF_ALIGN_KEYS,
  LAYOUT_SCROLL_KEYS,
} from "./layout";

// Breakpoints — viewport parity (mobile · tablet · desktop)
export {
  BREAKPOINTS,
  BREAKPOINT_MIN_WIDTH,
  BREAKPOINT_CLASS_PREFIX,
  type Breakpoint,
  type ResponsiveValue,
} from "./breakpoints";
