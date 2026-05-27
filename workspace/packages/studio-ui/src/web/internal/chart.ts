// chart — 차트/그래프 공용 내부 helper. 외부 import 금지 (internal).
// 외부 의존성 0. 색은 tokens.color (raw hex 금지). SVG 좌표 계산만.

import type { AccentColors } from "../../core";

import { tokens } from "../tokens";

// 시리즈 기본 색 순환 — primary 가 첫 자리 (브랜드 통일감 보존). Provider 의
// primaryColor 가 차트의 default 색을 결정하므로 같은 앱 안에서 button · chart ·
// donut · sidebar active 가 한 색으로 묶인다. 두 번째부터 cool 톤 (sky/teal) 우선
// 으로 차분한 series 위계.
export const CHART_PALETTE: readonly AccentColors[] = [
  "primary",
  "sky",
  "teal",
  "sage",
  "mauve",
  "mustard",
  "rust",
  "stone",
] as const;

export const seriesColor = (c: AccentColors | undefined, i: number): AccentColors =>
  c ?? CHART_PALETTE[i % CHART_PALETTE.length]!;

export const stroke = (c: AccentColors): string => tokens.color.accent[c].s500;
export const fillSoft = (c: AccentColors): string => tokens.color.accent[c].s200;
export const axisColor = tokens.color.semantic.border;
export const gridColor = tokens.color.semantic.border;
export const labelColor = tokens.color.semantic.fgMuted;

// 선형 매핑 — 값 도메인 [d0,d1] → 픽셀 범위 [r0,r1].
export const lin = (
  v: number,
  d0: number,
  d1: number,
  r0: number,
  r1: number,
): number => (d1 === d0 ? r0 : r0 + ((v - d0) / (d1 - d0)) * (r1 - r0));

// "nice" 눈금 — min/max 를 보기 좋은 step 으로 확장.
export type Scale = { min: number; max: number; step: number; ticks: number[] };

export const niceScale = (
  lo: number,
  hi: number,
  count = 4,
): Scale => {
  if (lo === hi) {
    hi = lo + 1;
    lo = lo - 1;
  }
  const span = hi - lo;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step =
    (norm >= 7.5 ? 10 : norm >= 3.5 ? 5 : norm >= 1.5 ? 2 : 1) * mag;
  const min = Math.floor(lo / step) * step;
  const max = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let t = min; t <= max + step / 2; t += step) {
    ticks.push(Math.round(t * 1e6) / 1e6);
  }
  return { min, max, step, ticks };
};

// 좌표 점 배열 → SVG polyline points 문자열.
export const pointsAttr = (pts: ReadonlyArray<[number, number]>): string =>
  pts.map(([x, y]) => `${x},${y}`).join(" ");

// 좌표 점 배열 → 부드러운(catmull-rom→bezier) path d. 함수 곡선용.
export const smoothPath = (pts: ReadonlyArray<[number, number]>): string => {
  if (pts.length < 2) return pts.length ? `M${pts[0]![0]},${pts[0]![1]}` : "";
  const d = [`M${pts[0]![0]},${pts[0]![1]}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? 0 : i - 1]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1]!;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d.push(`C${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`);
  }
  return d.join(" ");
};
