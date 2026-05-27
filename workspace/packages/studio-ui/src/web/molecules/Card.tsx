// Card — Box wrapper with default = elevated · md padding · md radius · sm shadow · clip:true.
// 외부 사용자는 Box prop 으로 모두 override 가능. padding · shadow 는 "none" 으로 비활성 가능.
// clip default true — radius 있는 컨테이너의 자식이 모서리 밖으로 삐져나오지 않게 (layout-system.md § 3).

import type { ReactNode } from "react";

import { Box, type BoxProps } from "../primitives";
import type { ShapeSizes, ShadowLevels } from "../tokens";

export type CardProps = Omit<BoxProps, "children" | "padding" | "shadow"> & {
  children?: ReactNode;
  // padding ladder 단계. 'none' 이면 미적용 (Box 의 padding prop 으로 전달 안 함).
  padding?: ShapeSizes | "none";
  // 그림자 ladder 단계. 'none' 이면 미적용.
  elevation?: ShadowLevels | "none";
};

export const Card = ({
  elevation = "sm",
  color = "elevated",
  variant = "solid",
  padding = "md",
  radius = "md",
  clip = true,
  children,
  ...rest
}: CardProps) => (
  <Box
    color={color}
    variant={variant}
    padding={padding === "none" ? undefined : padding}
    radius={radius}
    shadow={elevation === "none" ? undefined : elevation}
    clip={clip}
    {...rest}
  >
    {children}
  </Box>
);
