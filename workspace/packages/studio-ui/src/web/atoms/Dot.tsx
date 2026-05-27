// Dot — Marker atom. 자기 ladder 없음 — dot axis (5 단) 사용. color prop 은 AccentColors.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties } from "react";

import { resolveColorClassnames, type AccentColors } from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { dotRoot, dotSize } from "./Dot.css";

export type DotProps = {
  // AccentColors — 미지정 시 primary.
  color?: AccentColors;
  // dot axis 5 단. 미지정 시 md.
  size?: ShapeSizes;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Dot = ({
  color = "primary",
  size = "md",
  className,
  style,
  ...layoutRest
}: DotProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <span
      aria-hidden="true"
      className={joinClass(
        dotRoot,
        dotSize[size],
        resolveColorClassnames(color, "solid"),
        layoutCls,
        className,
      )}
      style={style}
    />
  );
};
