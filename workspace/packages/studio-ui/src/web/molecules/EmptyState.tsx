// EmptyState — Icon + heading + body + CTA. centered Stack.
// 사용:
//   <EmptyState icon={<Icon>…</Icon>} title="No results" description="…" action={<Button>…</Button>} />

import type { CSSProperties, ReactNode } from "react";

import { Stack, Text } from "../primitives";
import type { LayoutableProps } from "../resolvers/layout";

export type EmptyStateProps = {
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  className,
  style,
  ...layoutRest
}: EmptyStateProps) => (
  <Stack
    align="center"
    justify="center"
    gap="md"
    padding="xl"
    className={className}
    style={style}
    {...layoutRest}
  >
    {icon}
    {title && (
      <Text variant="h3" as="h3">
        {title}
      </Text>
    )}
    {description && (
      <Text variant="body" muted>
        {description}
      </Text>
    )}
    {action}
  </Stack>
);
