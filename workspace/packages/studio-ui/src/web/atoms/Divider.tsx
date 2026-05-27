// Divider — Marker atom. semantic.border 색의 1px 라인.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties } from "react";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { dividerOrientation, dividerRoot } from "./Divider.css";

export type DividerProps = {
  orientation?: "horizontal" | "vertical";
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Divider = ({
  orientation = "horizontal",
  className,
  style,
  ...layoutRest
}: DividerProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={joinClass(dividerRoot, dividerOrientation[orientation], layoutCls, className)}
      style={style}
    />
  );
};
