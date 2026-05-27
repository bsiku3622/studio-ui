// Chip — Interactive atom (pill selector). default 자리 = sm (cream2 의 28px chip).
// 색은 resolveColorClassnames 가 클래스로 적용 — non-active = surface canvas outline,
// active = accent primary tonal (선택 상태). css.ts 는 구조만 소유.
// LayoutableProps forward — Chip 이 flex item 일 때 grow 등 자기 자리 결정.

import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

import {
  resolveColorClassnames,
  type AccentColors,
  type ColorVariants,
  type SurfaceColors,
} from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { chipRoot } from "./Chip.css";

export type ChipProps = {
  active?: boolean;
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "color">;

export const Chip = ({
  active = false,
  color = "canvas",
  variant = "outline",
  type = "button",
  ref,
  className,
  children,
  ...rest
}: ChipProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  const colorCls = active
    ? resolveColorClassnames("primary", "plain")
    : resolveColorClassnames(color, variant);
  return (
    <button
      ref={ref}
      type={type}
      data-active={active}
      aria-pressed={active}
      className={joinClass(
        "studio-ui-is-interactive",
        chipRoot,
        colorCls,
        layoutCls,
        className,
      )}
      {...htmlRest}
    >
      {children}
    </button>
  );
};
