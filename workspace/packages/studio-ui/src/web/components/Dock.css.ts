import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Dock — *floating bottom-center* 어휘. Apple Dock + iOS bottom nav 의 자기 자리.
// outer dock: radius lg + shadow lg + border 1px.
// inner item: 자기 padding · radius (active = primary tonal bg + primary-700 fg).
//
// floating 모드 (default = fixed) — 자기 positioning + center horizontal.
//   fixed    → viewport 기준
//   absolute → 가장 가까운 positioned ancestor
//   none     → 자기 자리에서 inline (부모가 직접 positioning)

const FLOATING_BASE = {
  left: "50%",
  bottom: tokens.shapes.padding.lg.layout, // 24px 위 자리
  transform: "translateX(-50%)",
  zIndex: tokens.layout.z.sticky,
} as const;

export const dockRoot = styleVariants({
  fixed: { position: "fixed", ...FLOATING_BASE },
  absolute: { position: "absolute", ...FLOATING_BASE },
  none: {},
});

// pill 자리 — outer/inner 둘 다 pillRadius (999px). paddingX = paddingY 일치.
export const dockSurface = style({
  display: "inline-flex",
  background: tokens.color.surface.elevated,
  borderRadius: tokens.shapes.constants.pillRadius,
  boxShadow: tokens.shapes.shadow.lg,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  // 컴팩트 dock — pill 외피는 hairline padding (gap.xs = spacing 토큰 최솟값).
  // 안쪽 item 이 자기 tap target 을 소유, surface 는 테두리·그림자만.
  paddingLeft: tokens.shapes.gap.xs,
  paddingRight: tokens.shapes.gap.xs,
  paddingTop: tokens.shapes.gap.xs, // 4 변 동일 (pill 자리)
  paddingBottom: tokens.shapes.gap.xs,
  gap: tokens.shapes.gap.xs,
  alignItems: "center",
  // viewport 가드 — 항목이 많아도 화면 밖으로 안 나감. 넘치면 가로 스크롤
  // (floating dock 는 좌우 padding.lg 만큼 띄움 — 양변 합 2배).
  maxWidth: `calc(100vw - 2 * ${tokens.shapes.padding.lg.layout})`,
  overflowX: "auto",
  overflowY: "hidden",
});

export const dockItem = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: tokens.shapes.gap.sm, // icon + label 사이
  borderRadius: tokens.shapes.constants.pillRadius,
  borderWidth: 0,
  borderStyle: "solid",
  paddingLeft: tokens.shapes.padding.xs.interaction,
  paddingRight: tokens.shapes.padding.xs.interaction,
  paddingTop: tokens.shapes.gap.xs,
  paddingBottom: tokens.shapes.gap.xs,
  background: "transparent",
  color: tokens.color.semantic.fgMuted,
  cursor: "pointer",
  fontFamily: "inherit",
  fontSize: tokens.text.variant.overline.size,
  fontWeight: 500,
  lineHeight: 1,
  whiteSpace: "nowrap",
  transition: [
    `background-color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
    `color ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
  ].join(", "),
  selectors: {
    "&:hover": {
      background: tokens.color.interaction.overlayHover,
      color: tokens.color.semantic.fg,
    },
  },
});

export const dockItemActive = style({
  background: tokens.color.accent.primary.s100,
  color: tokens.color.accent.primary.s700,
  selectors: {
    "&:hover": {
      background: tokens.color.accent.primary.s100,
      color: tokens.color.accent.primary.s700,
    },
  },
});
