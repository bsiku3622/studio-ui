// Skeleton — loading placeholder. Box wrapper + pulse animation class.
// 시각 정체성: surface.subtle 배경 + opacity pulse. radius ladder default md.
// width/height 등 자기 크기는 LayoutableProps 가 결정 — 호출자가 placeholder 자리에 맞춤.

import { Box, type BoxProps } from "../primitives";
import { joinClass } from "../internal/joinClass";

import { skeletonRoot } from "./Skeleton.css";

export type SkeletonProps = Omit<BoxProps, "color" | "variant" | "status" | "children">;

export const Skeleton = ({ radius = "md", className, ...rest }: SkeletonProps) => (
  <Box
    aria-hidden="true"
    radius={radius}
    className={joinClass(skeletonRoot, className)}
    {...rest}
  />
);
