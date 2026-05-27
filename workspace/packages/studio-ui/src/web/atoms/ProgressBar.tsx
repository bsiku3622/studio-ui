// ProgressBar — Marker atom. Atom intrinsic 6px height.
// width % 만 inline (정당 — value/max 에서 동적 계산). 색은 styleVariants className.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties } from "react";

import type { AccentColors } from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { progressBar, progressBarColor, progressTrack } from "./ProgressBar.css";

export type ProgressBarProps = {
  value: number;
  max?: number;
  color?: AccentColors;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const ProgressBar = ({
  value,
  max = 100,
  color = "primary",
  className,
  style,
  ...layoutRest
}: ProgressBarProps) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={joinClass(progressTrack, layoutCls, className)}
      style={style}
    >
      <div
        className={joinClass(progressBar, progressBarColor[color])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};
