// Badge — Marker atom (정적 라벨, interactive 아님). Color resolver 적용.
// default size = xs (cream2 의 22px 자리). dot 크기는 dot.sm (8px) — gap ladder 와 무관.

import type { CSSProperties, ReactNode } from "react";

import {
  resolveColorClassnames,
  type AccentColors,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { badgeDot, badgeRoot } from "./Badge.css";

export type BadgeProps = {
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  status?: StatusTypes;
  // 좌측 dot 표시
  dot?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Badge = ({
  color = "stone",
  variant = "plain",
  status,
  dot,
  children,
  className,
  style,
  ...layoutRest
}: BadgeProps) => {
  const cls = resolveColorClassnames(color, variant, status ?? "default");
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <span className={joinClass(badgeRoot, cls, layoutCls, className)} style={style}>
      {dot && <span aria-hidden="true" className={badgeDot} />}
      {children}
    </span>
  );
};
