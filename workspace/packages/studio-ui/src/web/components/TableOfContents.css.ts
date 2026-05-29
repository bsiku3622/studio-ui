import { globalStyle, style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { stateTransition } from "../internal/recipes";

export const tocRoot = style({
  position: "sticky",
  top: tokens.shapes.padding.lg.layout,
  // 가용 높이 상한 — TOC 가 넘치면 tocList 가 자기 안에서 스크롤.
  // AppShell 안에서는 헤더 높이를 빼고, 단독 사용 시 fallback 0px (= 100vh 기준).
  maxHeight: `calc(100vh - var(--studio-ui-app-header-height, 0px) - ${tokens.shapes.padding.lg.layout} * 2)`,
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.xs,
  fontSize: tokens.text.variant.caption.size,
});

export const tocTitle = style({
  flexShrink: 0,
  fontFamily: tokens.font.mono,
  fontSize: tokens.text.variant.overline.size,
  fontWeight: tokens.text.variant.overline.weight,
  letterSpacing: tokens.text.variant.overline.tracking,
  textTransform: "uppercase",
  color: tokens.color.semantic.fgMuted,
  marginBottom: tokens.shapes.gap.xs,
});

// 항목 목록 — 스크롤은 시키되 스크롤바 chrome 은 0.
// (이전엔 가장자리 mask 페이드를 썼으나, 첫/끝 항목의 active border 막대를
//  같이 fade 시켜 둥글게 보이는 부작용 → 깔끔한 막대를 위해 mask 제거.)
export const tocList = style({
  flex: 1,
  minHeight: 0,
  position: "relative",
  // 기본은 비-스크롤 — 넘칠 때만 (data-overflow) auto 로 켠다.
  overflowY: "hidden",
  overscrollBehaviorY: "contain",
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.xs,
  // 스크롤 끝에서 마지막 항목이 가장자리에 붙지 않게.
  paddingBottom: tokens.shapes.padding.xl.layout,
  scrollbarWidth: "none",
  selectors: {
    "&::-webkit-scrollbar": { display: "none" },
    '&[data-overflow="top"]': { overflowY: "auto" },
    '&[data-overflow="bottom"]': { overflowY: "auto" },
    '&[data-overflow="both"]': { overflowY: "auto" },
  },
});

export const tocItem = style({
  display: "block",
  color: tokens.color.semantic.fgMuted,
  paddingTop: tokens.shapes.atom.kbdPaddingX,
  paddingBottom: tokens.shapes.atom.kbdPaddingX,
  textDecoration: "none",
  // 활성 border — Tabs 활성 indicator 와 동일 자리 (강조 두께).
  borderLeftWidth: tokens.shapes.constants.focusRingWidth,
  borderLeftStyle: "solid",
  borderLeftColor: "transparent",
  paddingLeft: tokens.shapes.padding.sm.layout,
  transition: stateTransition("color", "border-color"),
  selectors: {
    "&:hover": { color: tokens.color.semantic.fg },
    "&[data-active='true']": {
      color: tokens.color.accent.primary.s700,
      borderLeftColor: tokens.color.accent.primary.s500,
    },
  },
});

export const tocLevel = styleVariants({
  2: { paddingLeft: tokens.shapes.padding.sm.layout },
  3: { paddingLeft: tokens.shapes.padding.lg.layout },
  4: { paddingLeft: tokens.shapes.padding.xl.layout },
});

// TOC 항목은 Link atom — Link 는 radius.interaction(6px) 을 갖는다. 그 둥근
// 모서리를 따라 왼쪽 active border 막대 끝이 둥글게 보인다. TOC 의 active
// indicator 는 *완전 직선* 막대여야 하므로, tocList 안 anchor 한정으로 radius 0.
// (descendant selector (0,1,1) > Link 단일 클래스 (0,1,0) — 확실히 override.
//  다른 Link 사용처의 6px chrome radius 는 그대로.)
globalStyle(`${tocList} a`, {
  borderRadius: 0,
});
