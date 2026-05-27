// Button — Interactive atom. Color × Size × Loading × Icon.
// default size = md (cream/editorial 의 기본 버튼 자리).
// LayoutableProps forward — Button 이 flex item 일 때 grow/width 등 자기 자리 결정.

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

import { buttonRoot, buttonSize } from "./Button.css";
import { Spinner } from "./Spinner";

export type ButtonSize = ShapeSizes;

export type ButtonProps = {
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  status?: StatusTypes;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">;

export const Button = ({
  color = "primary",
  variant = "solid",
  status = "default",
  size = "md",
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  type = "button",
  ref,
  className,
  children,
  ...rest
}: ButtonProps) => {
  // size 5 단 (xs..xl) 존중 — IconButton·Avatar 와 같은 height.interaction
  // ladder (동일 토큰, 동일 실제 높이). 기본 md.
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
        buttonSize[size],
        colorCls,
        interactionCls,
        layoutCls,
        className,
      )}
      {...htmlRest}
    >
      {loading ? <Spinner size="sm" /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  );
};
