// BarChart — 카테고리별 그룹 막대. 시리즈 여러 개면 나란히.

import { Box } from "../primitives";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import { seriesColor, stroke } from "../internal/chart";

import { chartRoot, chartSize, chartSvg } from "./Chart.css";
import {
  CartesianFrame,
  ChartLegend,
  PLOT,
  VW,
  VH,
  chartClass,
  type CategoryChartProps,
} from "./chartShared";

export type BarChartProps = CategoryChartProps & LayoutableProps;

export const BarChart = ({
  series,
  categories,
  size = "lg",
  showGrid = true,
  showAxis = true,
  showLegend = false,
  yTicks = 4,
  formatY,
  className,
  style,
  ...rest
}: BarChartProps) => {
  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const len = Math.max(...series.map((s) => s.data.length), 1);
  const all = series.flatMap((s) => [...s.data]);
  const hi = Math.max(1, ...all);
  const band = PLOT.w / len;
  const groupW = band * 0.7;
  const barW = groupW / series.length;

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
          yMin={0}
          yMax={hi}
          xTickLabels={categories}
          yTickCount={yTicks}
          formatY={formatY}
          showGrid={showGrid}
          showAxis={showAxis}
        >
          {({ yPix }) => {
            const base = yPix(0);
            return series.flatMap((s, si) => {
              const c = seriesColor(s.color, si);
              return s.data.map((v, i) => {
                const cx = PLOT.x0 + band * (i + 0.5);
                const x = cx - groupW / 2 + si * barW;
                const y = yPix(v);
                return (
                  <rect
                    key={`${si}-${i}`}
                    x={x}
                    y={Math.min(y, base)}
                    width={Math.max(1, barW - 2)}
                    height={Math.max(0, Math.abs(base - y))}
                    fill={stroke(c)}
                    rx={2}
                  />
                );
              });
            });
          }}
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
