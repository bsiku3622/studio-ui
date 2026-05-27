import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// PageFrame — Page 아키타입 (위→아래 긴 스크롤 페이지).
// 절대 규칙 1·2 — 색·padding·z 는 토큰. 본문은 *가운데 정렬 container* — 넓은
// 좌우 거터 + 후한 세로 호흡. header·body·footer 가 같은 container 폭에 정렬.

// 거터 — container 와 viewport 가장자리 사이. "매우 넓게" (editorial 호흡).
const GUTTER = tokens.shapes.padding.xl.layout;
// 컨텐츠 폭 = section container + 양쪽 거터. (content 자체는 72rem 로 유지.)
const INNER_MAX = `calc(${tokens.layout.chrome.sectionContainerMaxWidth} + 2 * ${GUTTER})`;

// ── root — 문서 스크롤 (전 사이즈, D1) ──────────────────────────────────────
export const pageRoot = style({
  display: "flex",
  flexDirection: "column",
  minHeight: "100dvh",
  background: tokens.color.semantic.bg,
  color: tokens.color.semantic.fg,
});

// ── header — full-bleed bar (border-bottom 은 화면 끝까지). ──────────────────
const headerBarShared = {
  width: "100%",
  background: tokens.color.surface.elevated,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
} as const;

export const pageHeaderBar = style(headerBarShared);

export const pageHeaderBarSticky = style({
  ...headerBarShared,
  position: "sticky",
  top: 0,
  zIndex: tokens.layout.z.sticky,
});

// header 안쪽 — body 와 같은 container 폭에 정렬된 flex row.
export const pageHeaderInner = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.lg,
  minHeight: tokens.layout.chrome.appShellHeaderHeight,
  width: "100%",
  maxWidth: INNER_MAX,
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: GUTTER,
  paddingRight: GUTTER,
});

// nav 링크 가로줄 — topbar pattern. 항목 사이 호흡.
export const pageNavRow = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.md,
});

// ── body — bare. <Section> 이 폭·거터·세로 호흡을 소유한다 (theory:
//    PageFrame = Section 시퀀스의 부모, 본문 padding 0). PageFrame 은 컨텐츠에
//    container 를 강제하지 않는다 — 비-Section 컨텐츠도 <Section> 으로 감싼다.
export const pageBody = style({
  flex: 1,
  width: "100%",
});

// ── footer — full-bleed band. body 와 같은 container 폭으로 가운데 정렬. ─────
export const pageFooterBleed = style({
  width: "100%",
  background: tokens.color.surface.subtle,
  borderTopWidth: tokens.shapes.constants.borderWidth,
  borderTopStyle: "solid",
  borderTopColor: tokens.color.semantic.border,
  paddingTop: tokens.shapes.padding.xl.layout,
  paddingBottom: tokens.shapes.padding.xl.layout,
});

export const pageFooterContainer = style({
  width: "100%",
  maxWidth: INNER_MAX,
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: GUTTER,
  paddingRight: GUTTER,
});

// ── mobile drawer — AppFrame 과 같은 nav 시각 (sidebar surface). ────────────
export const pageDrawerPanel = style({
  background: tokens.color.surface.subtle,
  width: tokens.layout.chrome.sidebarWidth,
});

export const pageDrawerClose = style({
  position: "absolute",
  top: tokens.shapes.padding.sm.layout,
  right: tokens.shapes.padding.sm.layout,
});
