import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Navbar — top header. brand 좌측, nav 중앙, actions 우측. height = appShell header.
export const navbarRoot = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.lg,
  width: "100%",
  height: tokens.layout.chrome.appShellHeaderHeight,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  background: tokens.color.surface.elevated,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
});

export const navbarBrand = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  flexShrink: 0,
  fontWeight: 600,
  color: tokens.color.semantic.fg,
});

export const navbarNav = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  flex: 1,
  minWidth: 0,
});

export const navbarActions = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  flexShrink: 0,
});

// HeaderNavBar — flex 자식들의 layout 분담.
// brand · trailing 은 고정 폭 (shrink 0), nav row 가 남는 공간을 차지하고
// 부족하면 가로 스크롤. 가운데 정렬은 컨텐츠가 들어갈 때만 유효 — 넘치면
// 좌→우 스크롤로 모든 항목 도달 가능.
export const headerNavStable = style({
  flexShrink: 0,
});

export const headerNavScroll = style({
  flex: "1 1 0",
  minWidth: 0,
  overflowX: "auto",
  display: "flex",
  alignItems: "center",
  // justify-content:center 는 overflow 시 좌측 콘텐츠가 scroll 닿지 않음
  // (scrollLeft 음수 불가). 자식 inner 에 margin:auto 를 두면 들어가면
  // 가운데, 부족하면 자연스레 좌→우 스크롤 시작점으로 fallback.
  scrollbarWidth: "none",
  selectors: {
    "&::-webkit-scrollbar": { display: "none" },
  },
});

export const headerNavScrollInner = style({
  marginLeft: "auto",
  marginRight: "auto",
});
