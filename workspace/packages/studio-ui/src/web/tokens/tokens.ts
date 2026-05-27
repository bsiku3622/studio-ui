// 종합 tokens 객체 — 컴포넌트가 import 하는 *유일한 자리*.
//
//   import { tokens } from "@studio-ui/web";
//   tokens.shapes.height.md.interaction → "var(--studio-ui-shape-height-md-interaction)"  ◀ 32px (Button)
//   tokens.shapes.height.md.layout      → "var(--studio-ui-shape-height-md-layout)"       ◀ 144px (Card)
//   tokens.shapes.radius.layout.md      → "var(--studio-ui-shape-radius-layout-md)"       ◀ 비대칭: .interaction 단일 · .layout 3단
//   tokens.shapes.gap.md                → "var(--studio-ui-shape-gap-md)"                 ◀ flat
//   tokens.color.semantic.fg            → "var(--studio-ui-semantic-fg)"
//   tokens.color.accent.primary.s500    → "var(--studio-ui-accent-primary-500)"
//   tokens.text.variant.body.size       → "var(--studio-ui-text-variant-body-size)"
//   tokens.motion.state.duration        → "160ms" (literal — motion 만 예외)
//   tokens.layout.widthIntent.full      → "var(--studio-ui-layout-width-full)"
//   tokens.layout.chrome.sidebarWidth   → "var(--studio-ui-layout-sidebar-width)"
//
// ╔════════════════════════════════════════════════════════════════════════╗
// ║ Address 순서 — axis.size.intent (intent 는 optional)                  ║
// ║                                                                        ║
// ║   intent split 있는 axis (height · width · padding):                   ║
// ║       tokens.shapes.<axis>.<size>.<intent>                             ║
// ║                                                                        ║
// ║   flat axis (gap · fontSize · dot):                                    ║
// ║       tokens.shapes.<axis>.<size>                                      ║
// ║                                                                        ║
// ║   radius — 비대칭: .interaction (단일) · .layout.<size> (3 단)         ║
// ╚════════════════════════════════════════════════════════════════════════╝
//
// shape · text · layout 의 var() 문자열은 helpers.buildVarTree 가 VALUES 에서 자동 derive.
// color 는 color-refs.ts 가 손으로 wrapping (core 가 web 의 helper 를 모름).
// motion 은 literal (CSS var emit 안 함, .css.ts 가 빌드 타임에 인라인).

import {
  SHAPE_VALUES,
  SHADOW_VALUES,
  SHAPE_CONSTANTS,
  ATOM_INTRINSIC,
} from "./shapes";
import {
  LAYOUT_WIDTH_INTENTS,
  LAYOUT_HEIGHT_INTENTS,
  LAYOUT_Z_TIERS,
  LAYOUT_CHROME,
  LAYOUT_SECTION,
} from "./layout";
import { TEXT_VARIANT_BASE, TEXT_WEIGHT, TEXT_TRACKING } from "./text";
import {
  buildVarTree,
  colorTokens,
  fontTokensRef,
  motionTokens,
  motionLoopDurationTokens,
} from "../../core";

export const tokens = {
  // Color (core 가 emit · wrapper)
  color: colorTokens,

  // Font (core 가 emit · wrapper) — color 와 별도 카테고리
  font: fontTokensRef,

  // Shape — VALUES 의 자식 트리들이 자기 prefix 로 var tree 가 됨.
  // 같은 SHAPE_VALUES 가 theme.css.ts 에서 :root vars 로 emit.
  shapes: {
    // intent split (axis.size.intent)
    height: buildVarTree(SHAPE_VALUES.height, ["shape", "height"]),
    width: buildVarTree(SHAPE_VALUES.width, ["shape", "width"]),
    padding: buildVarTree(SHAPE_VALUES.padding, ["shape", "padding"]),

    // flat (axis.size)
    gap: buildVarTree(SHAPE_VALUES.gap, ["shape", "gap"]),
    fontSize: buildVarTree(SHAPE_VALUES.fontSize, ["shape", "fontSize"]),
    // radius — 비대칭: .interaction (단일) · .layout.{sm,md,lg}
    radius: buildVarTree(SHAPE_VALUES.radius, ["shape", "radius"]),
    // dot — 작은 시각 요소 (Icon · Dot · Spinner · ProgressRing · IconButton 공용)
    dot: buildVarTree(SHAPE_VALUES.dot, ["shape", "dot"]),
    // measure — prose 줄길이 (Box measure prop)
    measure: buildVarTree(SHAPE_VALUES.measure, ["shape", "measure"]),

    // standalone
    shadow: buildVarTree(SHADOW_VALUES, ["shape", "shadow"]),
    constants: buildVarTree(SHAPE_CONSTANTS, ["shape"]),
    atom: buildVarTree(ATOM_INTRINSIC, ["atom"]),
  },

  // Text — 3 축. variant (컨텐츠 위계) · weight (fontWeight) · tracking (chrome 라벨).
  //   tokens.text.variant.h1.size · tokens.text.weight.bold · tokens.text.tracking.tight
  // variant 의 viewport override (VARIANT_RESPONSIVE) 는 CSS var 없음 — @media 직접 emit.
  text: {
    variant: buildVarTree(TEXT_VARIANT_BASE, ["text", "variant"]),
    weight: buildVarTree(TEXT_WEIGHT, ["text", "weight"]),
    tracking: buildVarTree(TEXT_TRACKING, ["text", "tracking"]),
  },

  // Layout — *배치 자리만*. width/height 절대값 ladder 는 shape (shapes.width · shapes.height.X.layout) 으로 이동.
  layout: {
    widthIntent: buildVarTree(LAYOUT_WIDTH_INTENTS, ["layout", "width"]),
    heightIntent: buildVarTree(LAYOUT_HEIGHT_INTENTS, ["layout", "height"]),
    z: buildVarTree(LAYOUT_Z_TIERS, ["layout", "z"]),
    chrome: buildVarTree(LAYOUT_CHROME, ["layout"]),
    section: buildVarTree(LAYOUT_SECTION, ["layout", "section"]),
  },

  // Motion — literal (CSS var 없음). role 토큰 + loop duration 축.
  motion: {
    ...motionTokens,
    loop: motionLoopDurationTokens,
  },
} as const;
