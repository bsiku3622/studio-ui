// Tag — Marker atom (non-interactive label). Badge 와 형제:
//   - Badge: 메타데이터 indicator (xs ladder, radius sm, 텍스트 동반).
//   - Tag:   카테고리 label (sm ladder default, pill radius, standalone).
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, ReactNode } from "react";

import {
  resolveColorClassnames,
  type AccentColors,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { tagRoot, tagSize } from "./Tag.css";

export type TagProps = {
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  status?: StatusTypes;
  size?: ShapeSizes;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Tag = ({
  color = "stone",
  variant = "plain",
  status,
  size = "sm",
  children,
  className,
  style,
  ...layoutRest
}: TagProps) => {
  const cls = resolveColorClassnames(color, variant, status ?? "default");
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <span className={joinClass(tagRoot, tagSize[size], cls, layoutCls, className)} style={style}>
      {children}
    </span>
  );
};
