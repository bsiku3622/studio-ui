// AlertBanner — status tonal 박스 + StatusIcon + Stack. Primitive + Atom only.
// Inline 이 Box prop 전부 받으므로 padding/radius 직접. cream2 비대칭 (12 14) → md 정정 (Rule D).
// LayoutableProps forward — alert 가 flex item 일 때 self-alignment 등 결정.
//
// 색 결정:
//   - tonal 박스 = status 의 분위기 (배경 + icon + title)
//   - title    = tonal fg (status 강조) + semibold
//   - body     = fg-muted (가독성 우선, status 색 따라가지 않음)
// 진한 본문 한 덩어리 자리는 가독성이 systemic 결정. status 색은 title 자리에서 한 번이면 충분.

import type { CSSProperties, ReactNode } from "react";

import { resolveColorClassnames, type StatusTypes } from "../../core";

import { Box, Inline, Stack, Text } from "../primitives";
import { StatusIcon } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

export type AlertBannerProps = {
  status?: Exclude<StatusTypes, "default">;
  title?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const AlertBanner = ({
  status = "info",
  title,
  children,
  action,
  className,
  style,
  ...layoutRest
}: AlertBannerProps) => {
  // resolveColorClassnames 가 status 자리에서 자기 (status × variant) class 반환.
  // color prop 무시. 첫 인자는 placeholder ("stone").
  const tonalCls = resolveColorClassnames("stone", "plain", status);

  return (
    <Inline
      gap="lg"
      align="start"
      padding="md"
      radius="md"
      role="alert"
      className={joinClass(tonalCls, className)}
      style={style}
      {...layoutRest}
    >
      <StatusIcon status={status} size="lg" />
      <Stack gap="xs" grow minWidth="0">
        {title && (
          <Text variant="body" as="div" weight="semibold">
            {title}
          </Text>
        )}
        {children && (
          <Text variant="caption" as="div" muted>
            {children}
          </Text>
        )}
      </Stack>
      {action && <Box shrink={false}>{action}</Box>}
    </Inline>
  );
};
