// Plot — Cartesian 좌표 그래프 (수학·물리). y=f(x) 함수 · 데이터 계열 · 점.
// 원점을 지나는 축 + 양방향 grid + 눈금. zero-dep SVG, 색은 tokens.color.accent.

import type { CSSProperties } from "react";

import type { AccentColors } from "../../core";

import { Box } from "../primitives";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import {
  axisColor,
  gridColor,
  labelColor,
  lin,
  niceScale,
  seriesColor,
  smoothPath,
  stroke,
} from "../internal/chart";

import { chartRoot, chartSize, chartSvg } from "./Chart.css";
import { ChartLegend, chartClass } from "./chartShared";

export type PlotFunction = {
  fn: (x: number) => number;
  color?: AccentColors;
  label?: string;
  samples?: number;
};
export type PlotPoint = { x: number; y: number; color?: AccentColors; label?: string };
export type PlotSeries = {
  data: ReadonlyArray<{ x: number; y: number }>;
  color?: AccentColors;
  label?: string;
};

export type PlotProps = {
  xDomain: [number, number];
  yDomain?: [number, number];
  functions?: ReadonlyArray<PlotFunction>;
  series?: ReadonlyArray<PlotSeries>;
  points?: ReadonlyArray<PlotPoint>;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  showGrid?: boolean;
  showAxis?: boolean;
  xTicks?: number;
  yTicks?: number;
  showLegend?: boolean;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const VW = 720;
const VH = 420;
const P = { t: 16, r: 16, b: 28, l: 44 };

export const Plot = ({
  xDomain,
  yDomain,
  functions = [],
  series = [],
  points = [],
  size = "lg",
  showGrid = true,
  showAxis = true,
  xTicks = 6,
  yTicks = 5,
  showLegend = false,
  className,
  style,
  ...rest
}: PlotProps) => {
  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);

  const [xLo, xHi] = xDomain;
  const SAMPLES = 160;

  // 함수 샘플 (자동 yDomain 계산에도 사용).
  const sampled = functions.map((f) => {
    const n = f.samples ?? SAMPLES;
    const pts: Array<[number, number] | null> = [];
    for (let i = 0; i <= n; i++) {
      const x = xLo + ((xHi - xLo) * i) / n;
      const y = f.fn(x);
      pts.push(Number.isFinite(y) ? [x, y] : null);
    }
    return pts;
  });

  let yLo: number;
  let yHi: number;
  if (yDomain) {
    [yLo, yHi] = yDomain;
  } else {
    const ys: number[] = [];
    sampled.forEach((p) => p.forEach((q) => q && ys.push(q[1])));
    series.forEach((s) => s.data.forEach((q) => ys.push(q.y)));
    points.forEach((q) => ys.push(q.y));
    yLo = ys.length ? Math.min(...ys) : -1;
    yHi = ys.length ? Math.max(...ys) : 1;
    if (yLo === yHi) {
      yLo -= 1;
      yHi += 1;
    }
  }
  const yS = niceScale(yLo, yHi, yTicks);
  const xS = niceScale(xLo, xHi, xTicks);

  const X = (v: number) => lin(v, xLo, xHi, P.l, VW - P.r);
  const Y = (v: number) => lin(v, yS.min, yS.max, VH - P.b, P.t);

  // 함수 경로 — 비유한 구간에서 끊어 다중 segment.
  const fnPaths = sampled.map((pts, i) => {
    const segs: Array<Array<[number, number]>> = [];
    let cur: Array<[number, number]> = [];
    for (const q of pts) {
      if (q && q[1] >= yS.min - (yS.max - yS.min) && q[1] <= yS.max + (yS.max - yS.min)) {
        cur.push([X(q[0]), Y(q[1])]);
      } else {
        if (cur.length) segs.push(cur);
        cur = [];
      }
    }
    if (cur.length) segs.push(cur);
    return { segs, c: seriesColor(functions[i]?.color, i) };
  });

  const legendItems = [
    ...functions.map((f, i) => ({
      label: f.label ?? `f${i + 1}(x)`,
      color: seriesColor(f.color, i),
    })),
    ...series.map((s, i) => ({
      label: s.label ?? `series ${i + 1}`,
      color: seriesColor(s.color, functions.length + i),
    })),
  ];

  return (
    <Box
      className={chartClass(chartRoot, chartSize[size], layoutCls, className)}
      style={style}
    >
      <svg
        className={chartSvg}
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="none"
        role="img"
      >
        {/* grid */}
        {showGrid &&
          xS.ticks.map((t) => (
            <line
              key={`gx${t}`}
              x1={X(t)}
              x2={X(t)}
              y1={P.t}
              y2={VH - P.b}
              stroke={gridColor}
              strokeWidth={1}
              opacity={0.4}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        {showGrid &&
          yS.ticks.map((t) => (
            <line
              key={`gy${t}`}
              x1={P.l}
              x2={VW - P.r}
              y1={Y(t)}
              y2={Y(t)}
              stroke={gridColor}
              strokeWidth={1}
              opacity={0.4}
              vectorEffect="non-scaling-stroke"
            />
          ))}

        {/* 원점 축 (0 이 도메인 안이면 그 위치, 아니면 가장자리) */}
        {showAxis && (
          <>
            <line
              x1={P.l}
              x2={VW - P.r}
              y1={Y(yS.min <= 0 && yS.max >= 0 ? 0 : yS.min)}
              y2={Y(yS.min <= 0 && yS.max >= 0 ? 0 : yS.min)}
              stroke={axisColor}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={X(xLo <= 0 && xHi >= 0 ? 0 : xLo)}
              x2={X(xLo <= 0 && xHi >= 0 ? 0 : xLo)}
              y1={P.t}
              y2={VH - P.b}
              stroke={axisColor}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}

        {/* 눈금 라벨 */}
        {showAxis &&
          xS.ticks.map((t) => (
            <text
              key={`tx${t}`}
              x={X(t)}
              y={VH - P.b + 16}
              textAnchor="middle"
              fontSize={11}
              fill={labelColor}
            >
              {t}
            </text>
          ))}
        {showAxis &&
          yS.ticks.map((t) => (
            <text
              key={`ty${t}`}
              x={P.l - 8}
              y={Y(t)}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={11}
              fill={labelColor}
            >
              {t}
            </text>
          ))}

        {/* 데이터 계열 */}
        {series.map((s, i) => {
          const c = seriesColor(s.color, functions.length + i);
          const pts = s.data.map(
            (q) => [X(q.x), Y(q.y)] as [number, number],
          );
          return (
            <polyline
              key={`s${i}`}
              points={pts.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke={stroke(c)}
              strokeWidth={2}
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}

        {/* 함수 곡선 */}
        {fnPaths.map((fp, i) =>
          fp.segs.map((seg, j) => (
            <path
              key={`f${i}-${j}`}
              d={smoothPath(seg)}
              fill="none"
              stroke={stroke(fp.c)}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          )),
        )}

        {/* 점 */}
        {points.map((p, i) => (
          <circle
            key={`p${i}`}
            cx={X(p.x)}
            cy={Y(p.y)}
            r={4}
            fill={stroke(seriesColor(p.color, i))}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {showLegend && legendItems.length > 0 && (
        <ChartLegend items={legendItems} />
      )}
    </Box>
  );
};
