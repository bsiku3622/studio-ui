// 외부 노출 — 타입 중심.
// palette · accent-slots 의 *값* 은 의도적으로 제외 (절대 규칙 5).
//
// shape 는 medium-specific 이라 @studio-ui/web 으로 격하됨 — 여기서 export 안 함.

export type { PaletteColors, PaletteSeed } from "./palette";
export { PALETTE_COLORS } from "./palette";

export type {
  AccentColors,
  AccentSlots,
  ColorVariants,
  FontKeys,
  InteractionColors,
  SemanticColors,
  StatusTypes,
  SurfaceColors,
  SystemColorKeys,
  SystemColorAliasKeys,
} from "./colors";

export { ACCENT_SLOTS, SURFACE_COLORS, StatusColorMap, isSurfaceColor } from "./colors";

export type { MotionDurations, MotionEasings, MotionRoles, MotionToken, MotionLoopDurations } from "./motions";
export { motionTokens, motionDurationTokens, motionEasingTokens, motionLoopDurationTokens } from "./motions";

// Color · Font reference objects — core 가 emit 한 CSS var 의 wrapper.
// 컴포넌트가 raw "var(...)" 안 쓰고 tokens.color.X.Y · tokens.font.X 로 참조.
export { colorTokens, fontTokensRef } from "./color-refs";
export type { AccentColorKey, AccentSlotKey, StatusKey } from "./color-refs";

// Token walker helpers — VALUES → CSS var record · var ref tree.
// web 의 shape/text 도 같은 helpers 를 import 해 동일 패턴 사용.
export { walkValues, buildVarTree, pathToCssVar, pathToVarRef, kebab } from "./helpers";
