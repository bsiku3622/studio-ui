// AreaChart — LineChart + 채워진 면. 누적 아님(겹쳐 그림, soft fill).

import { Box } from "../primitives";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import { fillSoft, pointsAttr, seriesColor, stroke } from "../internal/chart";

import { chartRoot, chartSize, chartSvg } from "./Chart.css";
import {
  CartesianFrame,
  ChartLegend,
  VW,
  VH,
  chartClass,
  type CategoryChartProps,
} from "./chartShared";

export type AreaChartProps = CategoryChartProps & LayoutableProps;

export const AreaChart = ({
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
}: AreaChartProps) => {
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
          {({ xPix, yPix }) => {
            const base = yPix(Math.max(0, lo));
            return series.map((s, si) => {
              const c = seriesColor(s.color, si);
              const pts = s.data.map(
                (v, i) => [xPix(i), yPix(v)] as [number, number],
              );
              const first = pts[0]?.[0] ?? 0;
              const last = pts[pts.length - 1]?.[0] ?? 0;
              const area = `M${first},${base} L${pointsAttr(pts).replace(/ /g, " L")} L${last},${base} Z`;
              return (
                <g key={s.label ?? si}>
                  <path d={area} fill={fillSoft(c)} opacity={0.7} />
                  <polyline
                    points={pointsAttr(pts)}
                    fill="none"
                    stroke={stroke(c)}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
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
