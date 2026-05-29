// Card — Box wrapper with default = elevated · md padding · md radius · flat(no shadow) · clip:true.
// cream canvas 위로 white elevated 면 + warm hairline border 가 카드를 정의한다 (떠 있는
// SaaS 그림자 카드 대신 ppt-system 식 평면 bordered 패널). 그림자가 필요한 자리만
// elevation prop 으로 opt-in. 외부 사용자는 Box prop 으로 모두 override 가능.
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
  elevation = "none",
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
