import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// AppFrame — App 아키타입 템플릿 (작명 임시). 신규 템플릿 구조 proof-of-concept.
// 절대 규칙 1·2 — 색·padding·radius·z 는 토큰. grid template / 100dvh 같은 *구조값* 은
// pattern·fold 상태에 따라 동적이라 AppFrame.tsx 가 inline 으로.

// ── shell — 두 스크롤 모델 ──────────────────────────────────────────────────
// locked: sidebar 자리. viewport 고정 grid, content 만 스크롤.
//   foldable 시 grid-template-columns 가 0 ↔ sidebarWidth 로 바뀌므로 transition.
// flow: dock 자리. 문서 스크롤.

export const shellLocked = style({
  display: "grid",
  height: "100dvh",
  overflow: "hidden",
  background: tokens.color.semantic.bg,
  color: tokens.color.semantic.fg,
  transition: `grid-template-columns ${tokens.motion.state.duration} ${tokens.motion.state.easing}`,
});

export const shellFlow = style({
  display: "flex",
  flexDirection: "column",
  minHeight: "100dvh",
  background: tokens.color.semantic.bg,
  color: tokens.color.semantic.fg,
});

// ── header ──────────────────────────────────────────────────────────────────

const headerShared = {
  display: "flex",
  alignItems: "center",
  minHeight: tokens.layout.chrome.appShellHeaderHeight,
  gap: tokens.shapes.gap.lg,
  // PageFrame 거터(padding.xl.layout)와 동일 — *Frame 헤더 좌우 호흡 통일.
  paddingLeft: tokens.shapes.padding.xl.layout,
  paddingRight: tokens.shapes.padding.xl.layout,
  background: tokens.color.surface.elevated,
  borderBottomWidth: tokens.shapes.constants.borderWidth,
  borderBottomStyle: "solid",
  borderBottomColor: tokens.color.semantic.border,
} as const;

// locked — grid row 자리. 위치는 grid 가 잡음.
export const headerBar = style(headerShared);

// flow — 문서 스크롤이라 자기 sticky.
export const headerBarSticky = style({
  ...headerShared,
  position: "sticky",
  top: 0,
  zIndex: tokens.layout.z.sticky,
});

// ── sidebar rail 폭 — collapsed 상태의 icon-only 폭 ──────────────────────────
// 임시 상수. chrome.sidebarRailWidth 토큰 추가가 진짜 자리 (후속).

const RAIL_WIDTH = "4rem";

// ── drawer pattern — Drawer panel 시각을 sidebar 와 동일하게 ────────────────
// 기본 Drawer panel 의 bg(surface.elevated) · width(layout.width.xl) 를 override.

export const navDrawerPanel = style({
  background: tokens.color.surface.subtle,
  width: tokens.layout.chrome.sidebarWidth,
});

// drawer 상단 — brand(좌) + close(우) 한 줄. 좌측 padding 은 sidebar 항목과
// 정렬(sidebarRoot paddingX = sm.layout), 위/아래는 호흡.
export const navDrawerHeader = style({
  display: "flex",
  alignItems: "center",
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.sm.layout,
  paddingLeft: tokens.shapes.padding.sm.layout,
  paddingRight: tokens.shapes.padding.sm.layout,
});

// ── nav column (sidebar pattern) ────────────────────────────────────────────
// bg · border · 내부 padding 은 안쪽 <Sidebar> 컴포넌트가 소유. 이 wrapper 는
// grid column 폭 변동(collapsed)을 받아 overflow 로 잘라내는 역할만.

export const navColumn = style({
  overflow: "hidden",
  minHeight: 0,
});

export { RAIL_WIDTH };

// ── content ─────────────────────────────────────────────────────────────────
// AppShell.appShellMain 과 동일한 어휘 — /demo/dashboard 와 시각 매칭.

export const contentLocked = style({
  padding: tokens.shapes.padding.lg.layout,
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.lg,
  maxWidth: "100%",
  overflowY: "auto",
  overflowX: "hidden",
  overscrollBehaviorY: "contain",
  minHeight: 0,
});

// drawer pattern — 문서 스크롤. 하단 floating dock 가 없어 일반 padding 으로 충분.
export const contentFlow = style({
  flex: 1,
  padding: tokens.shapes.padding.lg.layout,
});

// dock pattern — fixed dock 가 본문 끝을 가리지 않게 하단 여유.
// 임시: section.padding(96px) 재사용. 전용 dockClearance 토큰이 진짜 자리.
export const contentFlowDock = style({
  flex: 1,
  paddingTop: tokens.shapes.padding.lg.layout,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  paddingBottom: tokens.layout.section.padding,
});

// aside 가 있을 때 — content + aside 2-column (sidebar 자리).
export const contentAsideGrid = style({
  display: "grid",
  gridTemplateColumns: `1fr ${tokens.shapes.width.lg.layout}`,
  gap: tokens.shapes.gap.xl,
});

// content 컬럼 — min-width:0 으로 grid track 의 min-content 최소값을 풀어준다.
// 없으면 넓은 표가 1fr 컬럼을 밀어 grid 전체가 overflow → aside (TOC) 가 잘림.
export const contentAsideMain = style({
  minWidth: 0,
});
