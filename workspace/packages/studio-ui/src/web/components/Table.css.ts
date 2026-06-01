import { globalStyle, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Table — thead 와 tbody 모두 paddingY lg + paddingX lg. cream2 의 10/12 14 매핑.

export const tableRoot = style({
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  fontSize: tokens.text.variant.body.size,
  color: tokens.color.semantic.fg,
});

export const tableHeaderCell = style({
  textAlign: "left",
  // editorial spec-sheet 헤더 — overline 결을 mono 로 (한·영 하이브리드:
  // 영문 컬럼명 JetBrains Mono, 한글 Pretendard fallback).
  fontFamily: tokens.font.mono,
  fontSize: tokens.text.variant.overline.size,
  fontWeight: tokens.text.variant.overline.weight,
  color: tokens.color.semantic.fgMuted,
  textTransform: "uppercase",
  letterSpacing: tokens.text.tracking.wide,
  paddingTop: tokens.shapes.padding.sm.interaction,
  paddingBottom: tokens.shapes.padding.sm.interaction,
  paddingLeft: tokens.shapes.padding.lg.interaction,
  paddingRight: tokens.shapes.padding.lg.interaction,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
  background: tokens.color.surface.subtle,
});

export const tableCell = style({
  // tabular 숫자 — 데이터 테이블의 수치 column 이 자릿수에 따라 흔들리지 않게
  // 세로 정렬 (dense terminal 가독성 핵심). 텍스트 cell 엔 영향 없음.
  fontVariantNumeric: "tabular-nums",
  paddingTop: tokens.shapes.padding.md.interaction,
  paddingBottom: tokens.shapes.padding.md.interaction,
  paddingLeft: tokens.shapes.padding.lg.interaction,
  paddingRight: tokens.shapes.padding.lg.interaction,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
  verticalAlign: "middle",
  transition: `background-color ${tokens.motion.hover.duration} ${tokens.motion.hover.easing}`,
  // 안전망 — cell content 가 unbreakable token (URL · 긴 단어) 이라도
  // cell 폭 안에서 깨져서 column 폭을 무너뜨리지 않도록.
  // Marker atom 정책과 같은 자리.
  overflowWrap: "anywhere",
});

// density="compact" — 행 vertical padding 을 한 단계 조인다 (md→xs).
// 가로 padding 은 lg→md 로만 줄여 가독성 유지. 새 수치 토큰 0 (기존 ladder).
export const tableCompact = style({});

globalStyle(`${tableCompact} ${tableCell}`, {
  paddingTop: tokens.shapes.padding.xs.interaction,
  paddingBottom: tokens.shapes.padding.xs.interaction,
  paddingLeft: tokens.shapes.padding.md.interaction,
  paddingRight: tokens.shapes.padding.md.interaction,
});

globalStyle(`${tableCompact} ${tableHeaderCell}`, {
  paddingTop: tokens.shapes.padding.xs.interaction,
  paddingBottom: tokens.shapes.padding.xs.interaction,
  paddingLeft: tokens.shapes.padding.md.interaction,
  paddingRight: tokens.shapes.padding.md.interaction,
});

export const tableRow = style({});

globalStyle(`${tableRow}:hover ${tableCell}`, {
  background: tokens.color.interaction.overlayHover,
});

globalStyle(`${tableRow}:last-child ${tableCell}`, {
  borderBottom: "none",
});
