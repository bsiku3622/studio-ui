import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { TEXT_VARIANTS, type TextVariants } from "../tokens";

// Studio Baeks · Studio UI 브랜드 마크의 공유 스타일.
// StudioBaeksLogo · StudioUILogo 두 atom 이 함께 import.
//
// 마크의 *내부 geometry* (em-relative tracking · dot 크기 · 폰트 axis) 는 토큰
// 시스템이 다루지 않는 *브랜드 마크 고유 상수* 다 — 시스템에 "logo tracking"
// 토큰이 없으므로 여기 한 자리에 정의한다 (단일 정의 위치, 절대 규칙 1 의 정신).
// 색 (terracotta · ink · muted) · 크기 (variant→size) 는 토큰을 그대로 쓴다.
const BRAND = {
  wordmarkTracking: "-0.045em",
  npmTracking: "-0.035em",
  lineHeight: "0.95",
  studioWeight: 450, // "Studio" = kind
  nameWeight: 800, // 이름 · 마침표 · npm 전체
  dotSize: "0.2em", // 마침표 정원 — Bricolage 글리프(squircle) 대신 직접
  dotGap: "0.03em",
  axis: '"opsz" 96, "wdth" 100',
  // section 슬롯 — 마크 뒤 muted 라벨 ("Docs" · "Demo" 등 chrome 자리).
  // 외부에서 합성하면 tracking 이 절대 일치 못 함 — 마크 내부 스펙이라 atom 이
  // 유일하게 안다. 같은 Bricolage · 같은 tracking, weight 450 (Studio kind 와 평행).
  sectionGap: "0.4em",
} as const;

// ── 워드마크 (Studio Baeks · Studio UI) 루트 ──
export const brandWordmark = style({
  fontFamily: tokens.font.display,
  fontVariationSettings: BRAND.axis,
  fontWeight: BRAND.nameWeight,
  letterSpacing: BRAND.wordmarkTracking,
  lineHeight: BRAND.lineHeight,
  color: tokens.color.semantic.fg,
  whiteSpace: "nowrap",
});

// "Studio " 자리 — kind (가벼운 weight). Studio UI 마크에서만 사용.
export const brandStudio = style({
  fontWeight: BRAND.studioWeight,
});

// terracotta 정원 마침표. em 단위라 부모 font-size 에 비례.
// vertical-align: baseline → 진짜 마침표처럼 baseline 에 앉음.
export const brandDot = style({
  display: "inline-block",
  width: BRAND.dotSize,
  height: BRAND.dotSize,
  marginLeft: BRAND.dotGap,
  borderRadius: "50%",
  background: tokens.color.accent.terracotta.s500,
  verticalAlign: "baseline",
});

// ── npm 패키지 마크 (@studio-baeks/studio-ui.) 루트 ──
export const brandNpm = style({
  fontFamily: tokens.font.display,
  fontVariationSettings: BRAND.axis,
  fontWeight: BRAND.nameWeight,
  letterSpacing: BRAND.npmTracking,
  lineHeight: BRAND.lineHeight,
  textTransform: "lowercase",
  color: tokens.color.semantic.fg,
  whiteSpace: "nowrap",
});

// scope(@studio-baeks) · slash(/) — faint. semantic fgMuted 토큰.
export const brandFaint = style({
  color: tokens.color.semantic.fgMuted,
});

// npm 2줄 형태의 각 줄.
export const brandLine = style({
  display: "block",
});

// section 슬롯 — 마크 뒤 라벨. 같은 폰트/axis/tracking/line-height 로 *마크의 한 부분처럼* 보임.
// weight 450 = "Studio" 와 같은 kind 가중치. 색은 muted (semantic fgMuted).
export const brandSection = style({
  fontWeight: BRAND.studioWeight,
  color: tokens.color.semantic.fgMuted,
  marginLeft: BRAND.sectionGap,
});

// variant → font-size. Text 와 *같은 토큰* 을 써서 크기가 자동 동기.
// tokens.text.variant[v].size = var(--studio-ui-text-variant-<v>-size)
export const brandSize = styleVariants(
  Object.fromEntries(
    TEXT_VARIANTS.map((v) => [v, { fontSize: tokens.text.variant[v].size }]),
  ) as Record<TextVariants, { fontSize: string }>,
);
