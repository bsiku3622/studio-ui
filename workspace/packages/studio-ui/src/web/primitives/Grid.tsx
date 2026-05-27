// Grid — 2 차원 배치 + gap. Box 의 모든 prop 상속 (color · shape · layout).
// columns · rows · rowGap · columnGap 이 Grid 의 *자기 정체성* (display-mode 권한, forward 안 됨).
// 4 prop 모두 ResponsiveValue 받음 (viewport 별 다른 값 가능).
//
// columns · rows 는 `number | string` (사용자 자유 입력) — CSS variable 채널.
// rowGap · columnGap 은 ShapeSizes ladder — pure className.

import type { ReactNode } from "react";

import { Box, type BoxProps } from "./Box";
import { resolveGridClass } from "../resolvers";
import type { ShapeSizes } from "../tokens";
import type { ResponsiveValue } from "../tokens/breakpoints";
import { joinClass } from "../internal/joinClass";

export type GridProps = {
  columns?: ResponsiveValue<number | string>;
  rows?: ResponsiveValue<number | string>;
  rowGap?: ResponsiveValue<ShapeSizes>;
  columnGap?: ResponsiveValue<ShapeSizes>;
  children?: ReactNode;
} & Omit<BoxProps, "children">;

export const Grid = ({
  columns,
  rows,
  rowGap,
  columnGap,
  className,
  style,
  children,
  ...boxProps
}: GridProps) => {
  const { className: gridClass, style: gridStyle } = resolveGridClass({
    columns,
    rows,
    rowGap,
    columnGap,
  });
  return (
    <Box
      {...boxProps}
      className={joinClass(gridClass, className)}
      style={{ ...gridStyle, ...style }}
    >
      {children}
    </Box>
  );
};
