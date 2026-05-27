import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Sidebar — surface.subtle 면 + 우측 border. padding 비대칭은 ladder 토큰으로 정정.

export const sidebarRoot = style({
  paddingTop: tokens.shapes.padding.sm.layout,
  paddingBottom: tokens.shapes.padding.sm.layout,
  paddingLeft: tokens.shapes.padding.sm.layout,
  paddingRight: tokens.shapes.padding.sm.layout,
  borderRightWidth: tokens.shapes.constants.borderWidth,
  borderRightStyle: "solid",
  borderRightColor: tokens.color.semantic.border,
  background: tokens.color.surface.subtle,
  display: "flex",
  flexDirection: "column",
  gap: "0",
  overflow: "auto",
  overscrollBehaviorY: "contain",
  minHeight: 0,
});

// section title — simulizer 식 tight scaffold. uppercase 라벨 자체가 작아 (11px),
// padding 도 최소로. 위는 8px (group 분리), 아래는 4px (title 과 자식 NavItem 의 시각 결속).
export const sidebarSectionTitlePad = style({
  paddingTop: "8px",
  paddingBottom: "4px",
  paddingLeft: tokens.shapes.padding.sm.interaction,
  paddingRight: tokens.shapes.padding.sm.interaction,
});

// Sidebar.Section — 그룹 사이 12px 만. 이전 16px 은 dashboard 한 화면에 두 그룹
// 만 있어도 시각적으로 vertical waste 가 컸음.
export const sidebarSection = style({
  marginBottom: tokens.shapes.gap.sm,
});

export const sidebarBottom = style({
  marginTop: "auto",
  paddingTop: tokens.shapes.padding.sm.layout,
});
