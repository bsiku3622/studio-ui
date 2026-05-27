// ProgressRing — Marker atom (circular progress). Icon ladder (xs..xl, default md).
// Spinner 와 형제: Spinner=indeterminate 회전, ProgressRing=value-based 호 길이.
// stroke-dashoffset 만 inline (value/max 동적 — ProgressBar width% 와 같은 정당화).
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties } from "react";

import type { AccentColors } from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import {
  ringProgress,
  ringProgressColor,
  ringRoot,
  ringSize,
  ringTrack,
} from "./ProgressRing.css";

export type ProgressRingSize = ShapeSizes;

export type ProgressRingProps = {
  value: number;
  max?: number;
  size?: ProgressRingSize;
  color?: AccentColors;
  // stroke width (px). default 2 — iconStrokeWidth 와 동일 의미.
  thickness?: number;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
} & LayoutableProps;

// SVG viewBox 좌표계 — 24×24 (Icon 과 동일).
const VIEWBOX = 24;
const CENTER = VIEWBOX / 2;

export const ProgressRing = ({
  value,
  max = 100,
  size = "md",
  color = "primary",
  thickness = 2,
  className,
  style,
  "aria-label": ariaLabel,
  ...layoutRest
}: ProgressRingProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  const radius = CENTER - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, value / max));
  const offset = circumference * (1 - pct);

  return (
    <svg
      viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={ariaLabel}
      className={joinClass(ringRoot, ringSize[size], layoutCls, className)}
      style={style}
    >
      <circle
        cx={CENTER}
        cy={CENTER}
        r={radius}
        strokeWidth={thickness}
        className={ringTrack}
      />
      <circle
        cx={CENTER}
        cy={CENTER}
        r={radius}
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className={joinClass(ringProgress, ringProgressColor[color])}
      />
    </svg>
  );
};
