// StatCard — cream2 stat tile (label · value · delta · subtext). Primitive 합성만.
// Stack gap="sm" 으로 모든 자식 간격 통일 (cream2 의 6/8 미세 차이를 단일 step 으로).

import type { CSSProperties, ReactNode } from "react";

import { Inline, Stack, Text } from "../primitives";
import { Badge } from "../atoms";
import type { LayoutableProps } from "../resolvers/layout";

import { Card, type CardProps } from "./Card";

export type StatCardProps = {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  trend?: "up" | "down" | "flat";
  subtext?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & Pick<CardProps, "elevation" | "padding" | "color" | "variant" | "radius"> &
  LayoutableProps;

const trendColor = (t: StatCardProps["trend"]) =>
  t === "up" ? "sage" : t === "down" ? "rust" : "stone";

export const StatCard = ({
  label,
  value,
  delta,
  trend = "flat",
  subtext,
  elevation = "none",
  padding,
  color,
  variant,
  radius,
  className,
  style,
  ...layoutRest
}: StatCardProps) => (
  <Card
    elevation={elevation}
    padding={padding}
    color={color}
    variant={variant}
    radius={radius}
    className={className}
    style={style}
    {...layoutRest}
  >
    <Stack gap="xs">
      <Text variant="overline" as="div">
        {label}
      </Text>
      <Inline align="baseline" justify="between" gap="sm">
        <Text variant="h2" style={{ lineHeight: 1 }}>
          {value}
        </Text>
        {delta !== undefined && (
          <Badge color={trendColor(trend)} variant="plain">
            {delta}
          </Badge>
        )}
      </Inline>
      {subtext && (
        <Text variant="caption" as="div">
          {subtext}
        </Text>
      )}
    </Stack>
  </Card>
);
