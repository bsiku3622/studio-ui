// IconBox — 아이콘/짧은 글리프를 감싸는 *정사각* 마커 (Avatar 의 사각 자매).
// "색 있는 둥근 정사각 안에 Icon 1 개" 패턴의 단일 자리 — 그동안 Box +
// inline width/height/flex-center 로 반복되던 보일러플레이트를 흡수한다.
// 자기 ladder 없음 — height.interaction 5 단 재사용. default size = md.

import type { CSSProperties, ReactNode } from "react";

import {
  resolveColorClassnames,
  type AccentColors,
  type ColorVariants,
  type SurfaceColors,
} from "../../core";

import type { RadiusLayoutSize, ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { iconBoxRadius, iconBoxRoot, iconBoxSize } from "./IconBox.css";

export type IconBoxProps = {
  color?: SurfaceColors | AccentColors;
  variant?: ColorVariants;
  size?: ShapeSizes;
  radius?: RadiusLayoutSize;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const IconBox = ({
  color = "primary",
  variant = "solid",
  size = "md",
  radius = "md",
  children,
  className,
  style,
  ...layoutRest
}: IconBoxProps) => {
  const colorCls = resolveColorClassnames(color, variant);
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <span
      className={joinClass(
        iconBoxRoot,
        iconBoxSize[size],
        iconBoxRadius[radius],
        colorCls,
        layoutCls,
        className,
      )}
      style={style}
      aria-hidden="true"
    >
      {children}
    </span>
  );
};
