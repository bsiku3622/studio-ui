// View 머리 — 좁은 호흡(밀도). Breadcrumb + 제목 + 우측 액션.

import { Breadcrumb, Inline, Stack, Text } from "@studio-baeks/studio-ui";
import type { ReactNode } from "react";

export const ViewHeader = ({
  crumbs,
  title,
  subtitle,
  actions,
}: {
  crumbs: string[];
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) => (
  <Stack gap="sm">
    <Breadcrumb
      items={crumbs.map((c, i) => ({
        label: c,
        href: i < crumbs.length - 1 ? "#" : undefined,
      }))}
    />
    <Inline gap="md" align="center" justify="between" wrap>
      <Stack gap="xs">
        <Text variant="h2" as="h1">
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption" muted>
            {subtitle}
          </Text>
        )}
      </Stack>
      {actions && (
        <Inline gap="xs" align="center" wrap>
          {actions}
        </Inline>
      )}
    </Inline>
  </Stack>
);
