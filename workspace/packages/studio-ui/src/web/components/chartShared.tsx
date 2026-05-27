// 차트 공용 — 공개 타입(ChartSeries) · Legend · 내부 CartesianFrame.
// CartesianFrame 은 grid·축·눈금 라벨을 그리고, 자식에게 plot 영역 좌표 helper 를
// 넘긴다 (Line/Area/Bar/Plot 가 공유). 외부 비공개 (index 미노출).

import type { CSSProperties, ReactNode } from "react";

import type { AccentColors } from "../../core";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";
import {
  axisColor,
  gridColor,
  labelColor,
  lin,
  niceScale,
} from "../internal/chart";
import {
  chartLegend,
  chartLegendItem,
  chartSwatch,
  chartSwatchColor,
} from "./Chart.css";

export type ChartSeries = {
  label?: string;
  color?: AccentColors;
  data: ReadonlyArray<number>;
};

// ── 내부 좌표계 (viewBox 고정, preserveAspectRatio=none + non-scaling-stroke) ──
export const VW = 720;
export const VH = 360;
const PAD = { top: 14, right: 16, bottom: 30, left: 48 };
export const PLOT = {
  x0: PAD.left,
  x1: VW - PAD.right,
  y0: VH - PAD.bottom,
  y1: PAD.top,
  w: VW - PAD.left - PAD.right,
  h: VH - PAD.top - PAD.bottom,
};

export type FrameCtx = {
  xPix: (v: number) => number;
  yPix: (v: number) => number;
};

export const CartesianFrame = ({
  xMin,
  xMax,
  yMin,
  yMax,
  xTickValues,
  xTickLabels,
  yTickCount = 4,
  formatY = (n) => `${n}`,
  showGrid = true,
  showAxis = true,
  children,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  // 카테고리 축: 라벨 위치(픽셀 비율 0..1) + 텍스트
  xTickLabels?: ReadonlyArray<string>;
  xTickValues?: ReadonlyArray<number>;
  yTickCount?: number;
  formatY?: (n: number) => string;
  showGrid?: boolean;
  showAxis?: boolean;
  children: (ctx: FrameCtx) => ReactNode;
}) => {
  const yScale = niceScale(yMin, yMax, yTickCount);
  const xPix = (v: number) => lin(v, xMin, xMax, PLOT.x0, PLOT.x1);
  const yPix = (v: number) =>
    lin(v, yScale.min, yScale.max, PLOT.y0, PLOT.y1);

  return (
    <>
      {/* y grid + 눈금 */}
      {yScale.ticks.map((t) => {
        const y = yPix(t);
        return (
          <g key={`y${t}`}>
            {showGrid && (
              <line
                x1={PLOT.x0}
                x2={PLOT.x1}
                y1={y}
                y2={y}
                stroke={gridColor}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                opacity={t === yScale.min ? 0 : 0.5}
              />
            )}
            {showAxis && (
              <text
                x={PLOT.x0 - 8}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fontSize={11}
                fill={labelColor}
              >
                {formatY(t)}
              </text>
            )}
          </g>
        );
      })}

      {/* x 축 라벨 */}
      {showAxis &&
        xTickLabels?.map((lbl, i) => {
          const v = xTickValues?.[i];
          const x =
            v !== undefined
              ? xPix(v)
              : lin(i, 0, Math.max(1, xTickLabels.length - 1), PLOT.x0, PLOT.x1);
          return (
            <text
              key={`x${i}`}
              x={x}
              y={PLOT.y0 + 18}
              textAnchor="middle"
              fontSize={11}
              fill={labelColor}
            >
              {lbl}
            </text>
          );
        })}

      {/* 축선 */}
      {showAxis && (
        <line
          x1={PLOT.x0}
          x2={PLOT.x1}
          y1={PLOT.y0}
          y2={PLOT.y0}
          stroke={axisColor}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      )}

      {children({ xPix, yPix })}
    </>
  );
};

export const ChartLegend = ({
  items,
}: {
  items: ReadonlyArray<{ label: string; color: AccentColors }>;
}) => (
  <Box className={chartLegend}>
    {items.map((it) => (
      <Box as="span" key={it.label} className={chartLegendItem}>
        <Box
          as="span"
          className={chartClass(chartSwatch, chartSwatchColor[it.color])}
          aria-hidden="true"
        />
        {it.label}
      </Box>
    ))}
  </Box>
);

export type CategoryChartProps = {
  series: ReadonlyArray<ChartSeries>;
  categories?: ReadonlyArray<string>;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  showGrid?: boolean;
  showAxis?: boolean;
  showLegend?: boolean;
  yTicks?: number;
  formatY?: (n: number) => string;
  className?: string;
  style?: CSSProperties;
};

export const chartClass = (...c: Array<string | undefined | false>) =>
  joinClass(...c);
