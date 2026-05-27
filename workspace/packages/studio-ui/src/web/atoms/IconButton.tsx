// IconButton — icon-only Button. 정사각형 (height = width = ladder height).
// children 은 SVG path/elements (Icon 과 같은 패턴).

import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import {
  resolveColorClassnames,
  resolveInteractionClass,
  type AccentColors,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { buttonRoot } from "./Button.css";
import { iconButtonSize, iconButtonSvg, iconButtonSvgSize } from "./IconButton.css";

export type IconButtonSize = ShapeSizes;

export type IconButtonProps = {
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  status?: StatusTypes;
  size?: IconButtonSize;
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
  // SVG children (path / circle / line 등)
  children: ReactNode;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "children">;

export const IconButton = ({
  color = "stone",
  variant = "ghost",
  status = "default",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  ref,
  className,
  children,
  style,
  ...rest
}: IconButtonProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const colorCls = resolveColorClassnames(color, variant, status);
  const interactionCls = resolveInteractionClass({ disabled, loading });
  const layoutCls = resolveLayoutClass(layout);

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={joinClass(
        "studio-ui-is-interactive",
        buttonRoot,
        iconButtonSize[size],
        colorCls,
        interactionCls,
        layoutCls,
        className,
      )}
      style={style}
      {...htmlRest}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={joinClass(iconButtonSvg, iconButtonSvgSize[size])}
      >
        {children}
      </svg>
    </button>
  );
};
