// Stack — 세로 배치 + gap. Box 의 모든 prop 상속 (color · shape · layout).
// flex-direction · align · justify · wrap 이 Stack 의 *자기 정체성* (display-mode 권한, forward 안 됨).
// align · justify · wrap 은 ResponsiveValue 받음 (viewport 별 다른 값 가능).

import type { ReactNode } from "react";

import { Box, type BoxProps } from "./Box";
import { resolveFlexClass, type FlexAlignBase, type FlexJustify } from "../resolvers";
import type { ResponsiveValue } from "../tokens/breakpoints";
import { joinClass } from "../internal/joinClass";

export type StackProps = {
  align?: ResponsiveValue<FlexAlignBase>;
  justify?: ResponsiveValue<FlexJustify>;
  wrap?: ResponsiveValue<boolean>;
  children?: ReactNode;
} & Omit<BoxProps, "children" | "wrap">;

export const Stack = ({
  align,
  justify,
  wrap,
  className,
  children,
  ...boxProps
}: StackProps) => {
  const flexClass = resolveFlexClass({ align, justify, wrap }, "studio-ui-stack");
  return (
    <Box {...boxProps} className={joinClass(flexClass, className)}>
      {children}
    </Box>
  );
};
