// DotButton — 선택 가능한 원형 색 스와치 atom (Dot 의 인터랙티브 짝).
// 색은 항상 solid (진짜 색 노출). selected → 중립 ring (색 안 가림).
// color picker · theme swatch 의 단일 자리. ring 은 css.ts 가 토큰으로 소유.

import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import {
  resolveColorClassnames,
  type AccentColors,
  type SurfaceColors,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import {
  dotButtonRoot,
  dotButtonSelected,
  dotButtonSize,
} from "./DotButton.css";

export type DotButtonProps = {
  color?: AccentColors | SurfaceColors;
  selected?: boolean;
  size?: ShapeSizes;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color">;

export const DotButton = ({
  color = "primary",
  selected = false,
  size = "md",
  type = "button",
  children,
  className,
  ref,
  ...rest
}: DotButtonProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const colorCls = resolveColorClassnames(color, "solid");
  const layoutCls = resolveLayoutClass(layout);
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={joinClass(
        "studio-ui-is-interactive",
        dotButtonRoot,
        dotButtonSize[size],
        colorCls,
        selected && dotButtonSelected,
        layoutCls,
        className,
      )}
      {...htmlRest}
    >
      {children}
    </button>
  );
};
