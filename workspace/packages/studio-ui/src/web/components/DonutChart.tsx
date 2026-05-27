// DonutChart — 비율 도넛. segments {label,value,color}. 가운데 합계/라벨 슬롯.

import type { CSSProperties, ReactNode } from "react";

import type { AccentColors } from "../../core";

import { Box, Stack, Text } from "../primitives";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";
import { seriesColor, stroke } from "../internal/chart";

import {
  chartRoot,
  chartSize,
  chartSvg,
  donutInnerRow,
  donutLegendSlot,
} from "./Chart.css";
import { ChartLegend, chartClass } from "./chartShared";

export type DonutSegment = {
  label: string;
  value: number;
  color?: AccentColors;
};

export type DonutChartProps = {
  segments: ReadonlyArray<DonutSegment>;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  showLegend?: boolean;
  thickness?: number; // 0..1 (도넛 두께 비율). default 0.38
  center?: ReactNode; // 가운데 자리 (합계 등)
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

const polar = (cx: number, cy: number, r: number, a: number) => [
  cx + r * Math.cos(a),
  cy + r * Math.sin(a),
];

export const DonutChart = ({
  segments,
  size = "lg",
  showLegend = false,
  thickness = 0.38,
  center,
  className,
  style,
  ...rest
}: DonutChartProps) => {
  const [layout] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const R = 100;
  const C = 120;
  const inner = R * (1 - thickness);

  let acc = -Math.PI / 2; // 12시 방향 시작
  const arcs = segments.map((seg, i) => {
    const frac = seg.value / total;
    const a0 = acc;
    const a1 = acc + frac * Math.PI * 2;
    acc = a1;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const [ox0, oy0] = polar(C, C, R, a0);
    const [ox1, oy1] = polar(C, C, R, a1);
    const [ix1, iy1] = polar(C, C, inner, a1);
    const [ix0, iy0] = polar(C, C, inner, a0);
    const d = `M${ox0},${oy0} A${R},${R} 0 ${large} 1 ${ox1},${oy1} L${ix1},${iy1} A${inner},${inner} 0 ${large} 0 ${ix0},${iy0} Z`;
    return { d, c: seriesColor(seg.color, i) };
  });

  return (
    <Box
      className={chartClass(chartRoot, chartSize[size], layoutCls, className)}
      style={style}
    >
      <Box
        className={donutInnerRow}
        style={showLegend ? undefined : { justifyContent: "center" }}
      >
        {/* Donut — chart 의 fixed height 를 한 변으로 한 square */}
        <Box
          style={{
            position: "relative",
            aspectRatio: "1 / 1",
            height: "100%",
            flexShrink: 0,
          }}
        >
          <svg
            className={chartSvg}
            viewBox="0 0 240 240"
            preserveAspectRatio="xMidYMid meet"
            role="img"
          >
            {arcs.map((a, i) => (
              <path key={i} d={a.d} fill={stroke(a.c)} />
            ))}
          </svg>
          {center !== undefined && (
            <Box
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {typeof center === "string" || typeof center === "number" ? (
                <Stack gap="xs" align="center">
                  <Text variant="h3" as="span">
                    {center}
                  </Text>
                </Stack>
              ) : (
                center
              )}
            </Box>
          )}
        </Box>
        {/* Legend — donut 옆 column, vertical center */}
        {showLegend && (
          <Box className={donutLegendSlot}>
            <ChartLegend
              items={segments.map((s, i) => ({
                label: `${s.label} · ${Math.round((s.value / total) * 100)}%`,
                color: seriesColor(s.color, i),
              }))}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
