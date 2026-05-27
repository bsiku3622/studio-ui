import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// FocusFrame — Focus 아키타입 (nav 없는 단일 작업 한 칸). AuthLayout 의 일반화.
// 절대 규칙 1·2 — 색·padding·width 는 토큰.

export const focusRoot = style({
  minHeight: "100dvh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: tokens.shapes.padding.lg.layout,
  background: tokens.color.semantic.bg,
  color: tokens.color.semantic.fg,
});

// 중앙 1칸 — header · children · footer 세로. max-width 는 width ladder.
export const focusColumn = style({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.lg,
});

// width — ShapeSizes width ladder. 기본 xl (AuthLayout parity).
export const focusWidth = styleVariants({
  sm: { maxWidth: tokens.shapes.width.sm.layout },
  md: { maxWidth: tokens.shapes.width.md.layout },
  lg: { maxWidth: tokens.shapes.width.lg.layout },
  xl: { maxWidth: tokens.shapes.width.xl.layout },
});

// header — 패널 위. 가운데 정렬 (logo · title).
export const focusHeader = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  textAlign: "center",
});

// footer — 패널 아래. 가운데 정렬 caption (legal · credit).
export const focusFooter = style({
  display: "flex",
  justifyContent: "center",
  fontSize: tokens.text.variant.caption.size,
  color: tokens.color.semantic.fgMuted,
});
