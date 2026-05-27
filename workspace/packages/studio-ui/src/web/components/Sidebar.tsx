// Sidebar — Primitive 합성. <aside> 의미는 Box as.
// LayoutableProps forward — Sidebar 각 영역이 layout flow 안 자기 자리 결정.

import type { CSSProperties, ReactNode } from "react";

import { Box, Stack } from "../primitives";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import {
  sidebarBottom,
  sidebarRoot,
  sidebarSection,
  sidebarSectionTitlePad,
} from "./Sidebar.css";
import { Text } from "../primitives";

const SidebarRoot = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box as="aside" className={joinClass(sidebarRoot, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

const SidebarSection = ({
  title,
  children,
  className,
  style,
  ...layoutRest
}: {
  title?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Stack
    gap="xs"
    className={joinClass(sidebarSection, className)}
    style={style}
    {...layoutRest}
  >
    {title && (
      <Text variant="overline" as="div" className={sidebarSectionTitlePad}>
        {title}
      </Text>
    )}
    {children}
  </Stack>
);

const SidebarBottom = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box className={joinClass(sidebarBottom, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

export const Sidebar = Object.assign(SidebarRoot, {
  Section: SidebarSection,
  Bottom: SidebarBottom,
});
