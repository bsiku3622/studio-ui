import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const slideIn = keyframes({
  from: { opacity: 0, transform: `translateY(${tokens.motion.enter.offset})` },
  to: { opacity: 1, transform: "translateY(0)" },
});

// Toaster region — portal'd container for stacked toasts. Bottom-right default.
export const toasterRegion = style({
  position: "fixed",
  bottom: tokens.shapes.padding.lg.layout,
  right: tokens.shapes.padding.lg.layout,
  zIndex: tokens.layout.z.toast,
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.md,
  pointerEvents: "none",
  maxWidth: tokens.shapes.width.xl.layout,
});

export const toastRoot = style({
  pointerEvents: "auto",
  display: "flex",
  // center — 행의 자식들(StatusIcon · body · IconButton)이 높이가 서로 달라
  // (IconButton interaction.sm = 28px 가 가장 크다) flex-start 면 짧은 자식이
  // 행 위쪽에 붙어 단일 라인 title 토스트에서 아래쪽 padding 이 더 커 보이는
  // 비대칭을 만든다. 멀티라인(title + description) 에선 아이콘이 본문 중앙에
  // 정렬되는데, Apple HIG 계열의 받아들여진 패턴이라 단일/멀티 모두 자연스럽다.
  alignItems: "center",
  gap: tokens.shapes.gap.md,
  padding: tokens.shapes.padding.md.layout,
  paddingRight: tokens.shapes.padding.sm.layout,
  background: tokens.color.surface.elevated,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.md,
  boxShadow: tokens.shapes.shadow.md,
  minWidth: tokens.shapes.width.md.layout,
  animation: `${slideIn} ${tokens.motion.enter.duration} ${tokens.motion.enter.easing}`,
});

export const toastBody = style({
  flex: 1,
  minWidth: 0,
});
