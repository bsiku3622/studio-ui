// FilterPanel — filter controls + apply/reset.
// Generic: children = filter controls (Select · DatePicker · Checkbox · Slider 등).
// 호출자가 apply/reset 핸들러를 owner — FilterPanel 는 시각 + 버튼 이벤트.

import type { CSSProperties, ReactNode } from "react";

import { Box, Stack, Text } from "../primitives";
import { Button } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import {
  filterPanelFooter,
  filterPanelHeader,
  filterPanelRoot,
} from "./FilterPanel.css";

export type FilterPanelProps = {
  title?: ReactNode;
  onApply?: () => void;
  onReset?: () => void;
  applyLabel?: ReactNode;
  resetLabel?: ReactNode;
  // header 우측 슬롯 (close 등)
  headerEnd?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const FilterPanel = ({
  title = "Filters",
  onApply,
  onReset,
  applyLabel = "Apply",
  resetLabel = "Reset",
  headerEnd,
  children,
  className,
  style,
  ...layoutRest
}: FilterPanelProps) => (
  <Box className={joinClass(filterPanelRoot, className)} style={style} {...layoutRest}>
    {(title || headerEnd) && (
      <Box className={filterPanelHeader}>
        {title && (
          <Text variant="h3" as="h3">
            {title}
          </Text>
        )}
        {headerEnd}
      </Box>
    )}
    <Stack gap="md">{children}</Stack>
    {(onApply || onReset) && (
      <Box className={filterPanelFooter}>
        {onReset && (
          <Button size="sm" variant="ghost" color="stone" onClick={onReset}>
            {resetLabel}
          </Button>
        )}
        {onApply && (
          <Button size="sm" variant="solid" color="primary" onClick={onApply}>
            {applyLabel}
          </Button>
        )}
      </Box>
    )}
  </Box>
);
