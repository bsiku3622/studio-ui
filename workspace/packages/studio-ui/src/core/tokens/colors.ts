// Color · System · Font 토큰 barrel.
//
// 실제 정의는 분할 파일들에:
//   - colors-semantic.ts — Semantic · Interaction · Surface
//   - colors-accent.ts   — Accent · Status · Variant profile
//   - system.ts          — System tokens (borderFocus alias · disabledOpacity)
//   - fonts.ts           — Font (sans · mono)
//
// 외부 import 호환 유지 — 기존 `from "./colors"` 경로 그대로 사용 가능.

export {
  semanticColorTokens,
  interactionColorTokens,
  SURFACE_COLORS,
  isSurfaceColor,
  surfaceColorSlots,
  surfaceColorProfile,
  type SemanticColors,
  type InteractionColors,
  type SurfaceColors,
  type SurfaceColorProfile,
} from "./colors-semantic";

export {
  ACCENT_SLOTS,
  StatusColorMap,
  accentColorProfile,
  type AccentColors,
  type AccentSlots,
  type ColorVariants,
  type StatusTypes,
  type AccentColorProfile,
} from "./colors-accent";

export {
  systemColorTokens,
  systemColorAliases,
  type SystemColorKeys,
  type SystemColorAliasKeys,
} from "./system";

export { fontTokens, type FontKeys } from "./fonts";
