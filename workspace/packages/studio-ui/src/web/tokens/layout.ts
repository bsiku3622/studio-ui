// Layout VALUES — Layout 시스템의 모든 수치 단일 출처.
//
// theory.md § 3 의 5 시스템 중 *Layout*. 자세히는 layout-system.md.
// pure .ts — 부수효과 없음. theme.css.ts · tokens.ts 가 각자 derive.
//
// ╔═══════════════════════════════════════════════════════════════════════╗
// ║ Layout 의 책임 — *배치 자리만*                                       ║
// ║                                                                       ║
// ║   포함: width/height intent (keyword) · position · inset · zIndex ·  ║
// ║         selfAlign · scroll · chrome · section · breakpoint            ║
// ║                                                                       ║
// ║   제외: width/height 의 *절대값 ladder* — shape (SHAPE_WIDTH ·       ║
// ║         SHAPE_HEIGHT 의 layout intent 자리) 책임.                    ║
// ╚═══════════════════════════════════════════════════════════════════════╝

import { SHAPE_VALUES } from "./shapes";
import type { ShapeSizes } from "./shapes";

// ───── ladder vocabulary (Shape ladder 와 같은 5 단 어휘 재사용) ────────────

export const LAYOUT_LADDER_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type LayoutLadderSize = (typeof LAYOUT_LADDER_SIZES)[number];

// ───── 자기 크기 · intent (width / height 대칭) ──────────────────────────────
//
// 두 축이 같은 key set 을 가짐. `screen` 만 axis 별 값이 다름 (100vw vs 100vh).
// 절대값 ladder 는 shape (SHAPE_WIDTH · SHAPE_HEIGHT.layout) 자리.

export const LAYOUT_SIZE_INTENT_KEYS = [
  "full",
  "auto",
  "fit",
  "min",
  "max",
  "screen",
] as const;
export type LayoutSizeIntent = (typeof LAYOUT_SIZE_INTENT_KEYS)[number];

export const LAYOUT_WIDTH_INTENTS: Record<LayoutSizeIntent, string> = {
  full: "100%",
  auto: "auto",
  fit: "fit-content",
  min: "min-content",
  max: "max-content",
  screen: "100vw",
};

export const LAYOUT_HEIGHT_INTENTS: Record<LayoutSizeIntent, string> = {
  full: "100%",
  auto: "auto",
  fit: "fit-content",
  min: "min-content",
  max: "max-content",
  screen: "100vh",
};

// 합집합 — width · height prop 의 값 타입.
// "0" 은 minWidth/minHeight 의 *flex item 함정 안전망* 자리. flex 자식의 implicit
// min-width: auto 가 텍스트 ellipsis 를 깨므로 사용자가 명시적으로 0 으로 잡을 수 있게.
export type LayoutWidth = LayoutSizeIntent | LayoutLadderSize | "0";
export type LayoutHeight = LayoutSizeIntent | LayoutLadderSize | "0";

// ───── 자기 자리 · position ──────────────────────────────────────────────────

export const LAYOUT_POSITION_KEYS = [
  "relative",
  "absolute",
  "fixed",
  "sticky",
] as const;
export type LayoutPosition = (typeof LAYOUT_POSITION_KEYS)[number];

// ───── 자기 자리 · inset 값 어휘 ──────────────────────────────────────────
//
// 값은 Shape padding.layout 재사용 + "0".
// resolver 가 ladder 값을 className 으로 매핑할 때 padding.layout 자리 var 를 가리킴.
// (inset = container 자리에 컨텐츠 띄움 → layout intent 가 자연 default)

export const LAYOUT_INSET_KEYS = ["0", "xs", "sm", "md", "lg", "xl"] as const;
export type LayoutInsetSize = (typeof LAYOUT_INSET_KEYS)[number];

// 값 lookup — Shape padding.layout 그대로 + "0"
export const LAYOUT_INSET_VALUES: Record<LayoutInsetSize, string> = {
  "0": "0",
  xs: SHAPE_VALUES.padding.xs.layout,
  sm: SHAPE_VALUES.padding.sm.layout,
  md: SHAPE_VALUES.padding.md.layout,
  lg: SHAPE_VALUES.padding.lg.layout,
  xl: SHAPE_VALUES.padding.xl.layout,
};

// ───── 자기 자리 · zIndex tier ──────────────────────────────────────────────
//
// literal number 노출 안 함. 6 tier, 10 간격 — 같은 tier 안에서 ±1~2 미세조정 여지.

export const LAYOUT_Z_TIER_KEYS = [
  "base",
  "raised",
  "sticky",
  "overlay",
  "modal",
  "toast",
] as const;
export type LayoutZIndex = (typeof LAYOUT_Z_TIER_KEYS)[number];

export const LAYOUT_Z_TIERS: Record<LayoutZIndex, string> = {
  base: "0",
  raised: "10",
  sticky: "20",
  overlay: "30",
  modal: "40",
  toast: "50",
};

// ───── 자기 기울기 · tilt (회전 transform) ──────────────────────────────────
//
// 요소가 공간에 *앉는 각도*. position/inset/zIndex 와 같은 "자기 자리" 가족 —
// 모양(Shape) 이 아니라 배치(Layout). 3 단 magnitude × 부호로 방향
// (`-md` = 반시계 3deg). editorial 도판 등 데코 배치용. position keyword 처럼
// var 인디렉션 없이 degree literal 을 직접 emit (단일 출처는 이 상수).

export const LAYOUT_TILT_KEYS = [
  "xs",
  "sm",
  "md",
  "-xs",
  "-sm",
  "-md",
] as const;
export type LayoutTilt = (typeof LAYOUT_TILT_KEYS)[number];

export const LAYOUT_TILT_DEGREES: Record<LayoutTilt, string> = {
  xs: "1deg",
  sm: "2deg",
  md: "3deg",
  "-xs": "-1deg",
  "-sm": "-2deg",
  "-md": "-3deg",
};

// ───── 자기 흐름 · selfAlign 어휘 ────────────────────────────────────────────
//
// ALIGN_INLINE 과 동일 — Stack/Inline 의 align 어휘 재사용.

export const LAYOUT_SELF_ALIGN_KEYS = [
  "start",
  "center",
  "end",
  "stretch",
  "baseline",
] as const;
export type LayoutSelfAlign = (typeof LAYOUT_SELF_ALIGN_KEYS)[number];

// ───── 자기 container · scroll axis ──────────────────────────────────────────

export const LAYOUT_SCROLL_KEYS = ["none", "y", "x", "both"] as const;
export type LayoutScrollAxis = (typeof LAYOUT_SCROLL_KEYS)[number];

// ───── Layout chrome — 컴포넌트 내부 전용 (prop 노출 X) ──────────────────
//
// AppShell · Sidebar · Modal 등이 자기 .css.ts 에서 직접 import.
// width prop 어휘에 들어가지 *않음* — "sidebar 와 modal 중 어느 게 큰가" 같은
// 컴포넌트 카탈로그 의존 명명을 prop 에서 제거.

export const LAYOUT_CHROME = {
  appShellHeaderHeight: "4rem", // 64px
  sidebarWidth: "15rem", //          240px
  modalMaxWidth: "37.5rem", //       600px
  docsContentMaxWidth: "42rem", //   672px — 본문 1줄 ~70 자 readability anchor
  sectionContainerMaxWidth: "72rem", // 1152px — Marketing Section container 폭 (docs 본문보다 넓음)
  tooltipMaxWidth: "20rem", //       320px — Tooltip 내용 최대 폭
} as const;

// ───── Marketing section 호흡 — Section template 전용 ───────────────────────
//
// shape ladder 와 직교. 잡지 표지 어휘 — "한 화면 한 호흡" 의 큰 padding/gap.
// Section template 만 직접 호출 (Box prop 으로 노출 안 됨 — 5단 어휘 일관성).

// Simulizer density — section 호흡 축소. 96 → 64 (page-level rhythm 압축).
export const LAYOUT_SECTION = {
  padding: "4rem", // 64px — section block padding (simulizer page rhythm)
  gap: "4rem", //    64px — section 안 묶음 사이
} as const;

// ───── 합쳐서 LayoutableProps 가 받을 어휘들 노출 ──────────────────────────
//
// LayoutableProps 자체는 resolvers/layout.ts 에서 정의 (resolver 와 한 자리).

// inset 의 ShapeSizes 재사용 ref (타입만, 다른 곳에서 쓸 때 일관)
export type LayoutInsetSizeExternal = ShapeSizes | "0";
