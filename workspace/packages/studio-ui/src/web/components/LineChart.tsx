// LineChart — 다중 시리즈 꺾은선. zero-dep SVG. 색은 tokens.color.accent.
// 데이터·축은 consumer 가 owner. size = height ladder (default lg).

import { Box } from "../primitives";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import { pointsAttr, seriesColor, stroke } from "../internal/chart";

import { chartRoot, chartSize, chartSvg } from "./Chart.css";
import {
  CartesianFrame,
  ChartLegend,
  VW,
  VH,
  chartClass,
  type CategoryChartProps,
} from "./chartShared";

export type LineChartProps = CategoryChartProps & {
  // 점 마커 표시.
  showDots?: boolean;
} & LayoutableProps;

export const LineChart = ({
  series,
  categories,
  size = "lg",
  showGrid = true,
  showAxis = true,
  showLegend = false,
  showDots = false,
  yTicks = 4,
  formatY,
  className,
  style,
  ...rest
}: LineChartProps) => {
  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const len = Math.max(...series.map((s) => s.data.length), 1);
  const all = series.flatMap((s) => [...s.data]);
  const lo = Math.min(0, ...all);
  const hi = Math.max(1, ...all);

  return (
    <Box className={chartClass(chartRoot, chartSize[size], layoutCls, className)} style={style}>
      <svg
        className={chartSvg}
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="none"
        role="img"
      >
        <CartesianFrame
          xMin={0}
          xMax={len - 1}
          yMin={lo}
          yMax={hi}
          xTickLabels={categories}
          yTickCount={yTicks}
          formatY={formatY}
          showGrid={showGrid}
          showAxis={showAxis}
        >
          {({ xPix, yPix }) =>
            series.map((s, si) => {
              const c = seriesColor(s.color, si);
              const pts = s.data.map(
                (v, i) => [xPix(i), yPix(v)] as [number, number],
              );
              return (
                <g key={s.label ?? si}>
                  <polyline
                    points={pointsAttr(pts)}
                    fill="none"
                    stroke={stroke(c)}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {showDots &&
                    pts.map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={3}
                        fill={stroke(c)}
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                </g>
              );
            })
          }
        </CartesianFrame>
      </svg>
      {showLegend && (
        <ChartLegend
          items={series.map((s, i) => ({
            label: s.label ?? `Series ${i + 1}`,
            color: seriesColor(s.color, i),
          }))}
        />
      )}
    </Box>
  );
};
