// Icon — Marker atom. 5단 ladder (xs=12 / sm=14 / md=16 / lg=20 / xl=24).
// stroke-width 는 tokens.shapes.constants.iconStrokeWidth (.css.ts 에서 적용).
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, ReactNode, SVGProps } from "react";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { iconRoot, iconSize } from "./Icon.css";

export type IconSize = ShapeSizes;

export type IconProps = {
  size?: IconSize;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<SVGProps<SVGSVGElement>, "children" | "className" | "style" | "color">;

export const Icon = ({
  size = "md",
  children,
  className,
  style,
  ...rest
}: IconProps) => {
  const [layout, svgRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={joinClass(iconRoot, iconSize[size], layoutCls, className)}
      style={style}
      {...svgRest}
    >
      {children}
    </svg>
  );
};
