import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, stateTransition } from "../internal/recipes";

// NavItem — sidebar 한 행. md ladder 자리. cream2 의 32px 행 정확히 매핑.
// height md=32 / paddingX sm=10 / gap md=8 / radius sm=4 / font fontSize.md=13.
// 폰트는 chrome text 축(`shapes.fontSize`) — interactive 컴포넌트의 내부
// 텍스트 자리. content typography(`text.variant`)와 *직교*. NavItem 은 이
// 축의 md anchor (token 주석에 명시: Button · Input · NavItem).
// 색 · hover · active 는 resolveColorClassnames 클래스가 소유 (NavItem.tsx):
//   sidebar non-active = surface canvas ghost · active = accent primary tonal.
// css.ts 는 구조만 (inline variant 는 typographic nav 라 색을 직접 소유 — 의도적).

export const navItemRoot = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  height: tokens.shapes.height.md.interaction,
  paddingLeft: tokens.shapes.padding.md.interaction,
  paddingRight: tokens.shapes.padding.md.interaction,
  borderRadius: tokens.shapes.radius.interaction,
  fontSize: tokens.shapes.fontSize.md,
  fontFamily: "inherit",
  fontWeight: 500,
  cursor: "pointer",
  textAlign: "left",
  width: "100%",
  // 자식 label 의 ellipsis 가 동작하려면 root 의 min-width 가 0 이어야 함.
  // flex item 의 implicit min-width: auto 가 자식 min-content 에 묶이면 부모 폭을 넘어감.
  minWidth: 0,
  outline: "none",
  selectors: {
    "&:focus-visible": focusRingInside,
  },
});

// active = primary tonal (색은 resolveColorClassnames 소유) + 선택감을 또렷이:
// weight 600 (base 500 과 대비) + 좌측 terracotta accent bar (inset box-shadow —
// layout 영향 0, radius 안에서 깔끔히 클립). 약했던 선택 상태를 editorial 마커로.
export const navItemActive = style({
  fontWeight: 600,
  boxShadow: `inset 2px 0 0 ${tokens.color.accent.primary.s500}`,
});

// inline variant — Navbar 등 *가로 navigation* 자기 자리.
// bg 없음, content width, active = primary 색만. 색은 직접 소유하되 폰트는
// sidebar variant 와 같은 chrome text 축(fontSize.md) — 같은 NavItem 한 어휘.
export const navItemInline = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  paddingLeft: 0,
  paddingRight: 0,
  fontSize: tokens.shapes.fontSize.md,
  fontFamily: "inherit",
  fontWeight: 500,
  color: tokens.color.semantic.fgMuted,
  background: "transparent",
  borderWidth: 0,
  borderStyle: "solid",
  cursor: "pointer",
  outline: "none",
  whiteSpace: "nowrap",
  transition: stateTransition("color"),
  selectors: {
    "&:hover": { color: tokens.color.semantic.fg },
    "&:focus-visible": focusRingInside,
  },
});

export const navItemInlineActive = style({
  color: tokens.color.accent.primary.s700,
  fontWeight: 600,
});

// 내부 chrome — layout only (token 아님).
export const navItemIcon = style({
  display: "inline-flex",
  flexShrink: 0,
});

export const navItemLabel = style({
  flex: 1,
  textAlign: "left",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const navItemTrailing = style({
  flexShrink: 0,
});
