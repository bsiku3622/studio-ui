import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const dataTableRoot = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.md,
});

export const dataTableToolbar = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: tokens.shapes.gap.md,
});

export const dataTableSortButton = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  background: "transparent",
  borderWidth: 0,
  borderStyle: "solid",
  cursor: "pointer",
  color: "inherit",
  fontFamily: "inherit",
  fontSize: "inherit",
  fontWeight: "inherit",
  padding: 0,
  textAlign: "left",
});

export const dataTableSortIcon = style({
  display: "inline-flex",
  color: tokens.color.semantic.fgMuted,
});

export const dataTableFooter = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: tokens.shapes.gap.md,
});

// 선택 체크박스 column 폭 — interaction height ladder 재사용 (절대 규칙 2:
// 토큰값을 inline style 이 아닌 className 으로).
export const dataTableSelectCol = style({
  width: tokens.shapes.height.md.interaction,
});
