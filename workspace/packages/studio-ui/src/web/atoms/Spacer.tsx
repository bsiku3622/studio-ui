// Spacer — *빈 공간 채우기* 의 정직한 명명.
// margin 부재의 짝 — 시스템에 margin prop 이 없으므로 "오른쪽으로 밀기" 같은
// 비대칭 push 자리는 Spacer 가 표현 (layout-system.md § 8).
// 구현: grow 한 빈 Box. 외부 LayoutableProps 도 받아 override 가능.

import { Box, type BoxProps } from "../primitives";

export type SpacerProps = Omit<BoxProps, "children" | "color" | "variant" | "status">;

export const Spacer = ({ grow = true, ...rest }: SpacerProps) => (
  <Box grow={grow} {...rest} />
);
