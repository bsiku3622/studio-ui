import { globalStyle, style, styleVariants } from "@vanilla-extract/css";

import type { AccentColors } from "../../core";

import { tokens } from "../tokens";

// 차트/그래프 공용 css — root 크기 ladder (shape height.layout 5 단 재사용,
// 새 수치 토큰 0). svg 가 root 를 100% 채운다.

export const chartRoot = style({
  width: "100%",
  position: "relative",
  color: tokens.color.semantic.fg,
});

export const chartSvg = style({
  display: "block",
  width: "100%",
  height: "100%",
  overflow: "visible",
});

const h = (s: "xs" | "sm" | "md" | "lg" | "xl") => ({
  height: tokens.shapes.height[s].layout,
});

export const chartSize = styleVariants({
  xs: h("xs"),
  sm: h("sm"),
  md: h("md"),
  lg: h("lg"),
  xl: h("xl"),
});

export const chartLabel = style({
  fontSize: tokens.text.variant.caption.size,
  fill: tokens.color.semantic.fgMuted,
});

export const chartLegend = style({
  // column 배치 — 항상 한 줄에 한 항목. flex-wrap 은 라벨 길이에 따라 깨졌다
  // 안 깨졌다 해서 카드 높이가 데이터 의존적으로 흔들린다. column 은 항목 수·
  // 라벨 길이와 무관하게 예측 가능한 높이.
  display: "flex",
  flexDirection: "column",
  gap: tokens.shapes.gap.xs,
  marginTop: tokens.shapes.gap.sm,
});

// Donut layout — chartSize 의 fixed height 안에 donut(square) + legend(column)
// 을 side-by-side 로. legend 가 donut 아래로 흘러 카드 boundary 밖으로 잘리던
// 구조 문제 해결. Stripe/Vercel/Linear 의 donut 카드 표준 레이아웃.
export const donutInnerRow = style({
  display: "flex",
  alignItems: "center",
  height: "100%",
  gap: tokens.shapes.gap.md,
});

// Legend slot — donut 옆 자리. ChartLegend 의 marginTop (Line/Area/Bar 가
// 차트 *밑* 에 둘 때 쓰는 간격) 을 side-by-side 컨텍스트에선 0 으로 리셋해
// 정확히 vertical center.
export const donutLegendSlot = style({
  flex: 1,
  minWidth: 0,
  display: "flex",
  alignItems: "center",
});

// vanilla-extract 는 한 style 안에서 `& > *` 같은 cross-class selector 를
// 금지(`globalStyle` 로만 허용) — 자식 ChartLegend 의 marginTop 을 이 자리에서 리셋.
globalStyle(`${donutLegendSlot} > *`, {
  marginTop: 0,
});

export const chartLegendItem = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  fontSize: tokens.text.variant.caption.size,
  color: tokens.color.semantic.fgMuted,
});

export const chartSwatch = style({
  width: "0.625rem",
  height: "0.625rem",
  borderRadius: tokens.shapes.radius.layout.sm,
  flexShrink: 0,
});

// 시리즈 색 swatch — accent 고정 집합을 className 으로 (절대 규칙 2:
// inline style 로 토큰값 주입 금지. AccentColors union 전체를 덮는다).
const ACCENT_KEYS = [
  "primary",
  "terracotta",
  "rust",
  "mustard",
  "sage",
  "mauve",
  "teal",
  "sky",
  "stone",
] as const satisfies readonly AccentColors[];

export const chartSwatchColor = styleVariants(
  Object.fromEntries(
    ACCENT_KEYS.map((c) => [c, { background: tokens.color.accent[c].s500 }]),
  ) as Record<(typeof ACCENT_KEYS)[number], { background: string }>,
);
