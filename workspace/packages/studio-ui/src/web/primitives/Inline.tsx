// Inline — 가로 배치 + gap. Box 의 모든 prop 상속 (color · shape · layout).
// flex-direction · align · justify · wrap 이 Inline 의 *자기 정체성* (display-mode 권한, forward 안 됨).
// align · justify · wrap 은 ResponsiveValue 받음 (viewport 별 다른 값 가능).

import type { ReactNode } from "react";

import { Box, type BoxProps } from "./Box";
import { resolveFlexClass, type FlexAlignInline, type FlexJustify } from "../resolvers";
import type { ResponsiveValue } from "../tokens/breakpoints";
import { joinClass } from "../internal/joinClass";

export type InlineProps = {
  align?: ResponsiveValue<FlexAlignInline>;
  justify?: ResponsiveValue<FlexJustify>;
  wrap?: ResponsiveValue<boolean>;
  children?: ReactNode;
} & Omit<BoxProps, "children" | "wrap">;

// Inline 의 자기 default — align=center (text 자리 자연 정렬). wrap 미설정 시 nowrap (CSS 기본).
export const Inline = ({
  align = "center",
  justify,
  wrap,
  className,
  children,
  ...boxProps
}: InlineProps) => {
  const flexClass = resolveFlexClass({ align, justify, wrap }, "studio-ui-inline");
  return (
    <Box {...boxProps} className={joinClass(flexClass, className)}>
      {children}
    </Box>
  );
};
