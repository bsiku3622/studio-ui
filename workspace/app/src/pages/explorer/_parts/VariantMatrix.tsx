// VariantMatrix — 컴포넌트를 변형 축(axes)에 걸쳐 렌더.
//   0 축 — 단일 렌더
//   1 축 — Inline wrap, 값마다 한 인스턴스 + caption
//   2 축 — axes[0] = 행, axes[1] = 열 grid
//   3+ 축 — axes[2..] 값마다 2축 grid 블록 반복

import type { ReactNode } from "react";

import { Box, Grid, Inline, Stack, Text } from "@studio-baeks/studio-ui";

import type { AxisSpec, ComponentEntry } from "../registry/types";

const renderCell = (
  entry: ComponentEntry,
  cellProps: Record<string, unknown>,
): ReactNode => {
  const props = { ...entry.baseProps, ...cellProps };
  if (entry.render) return entry.render(props);
  const C = entry.component;
  return <C {...props} />;
};

// axes[0] 행 · axes[1] 열 grid.
const Grid2 = ({
  entry,
  rowAxis,
  colAxis,
  fixed,
}: {
  entry: ComponentEntry;
  rowAxis: AxisSpec;
  colAxis: AxisSpec;
  fixed: Record<string, unknown>;
}) => (
  <Stack gap="sm">
    {/* 열 헤더 */}
    <Grid columns={colAxis.values.length + 1} columnGap="md" rowGap="md">
      <Box />
      {colAxis.values.map((c) => (
        <Text key={String(c.value)} variant="caption" muted>
          {c.label}
        </Text>
      ))}
      {rowAxis.values.map((r) => (
        <Box key={String(r.value)} style={{ display: "contents" }}>
          <Inline align="center">
            <Text variant="caption" muted>
              {r.label}
            </Text>
          </Inline>
          {colAxis.values.map((c) => (
            <Inline key={String(c.value)} align="center">
              {renderCell(entry, {
                ...fixed,
                [rowAxis.prop]: r.value,
                [colAxis.prop]: c.value,
              })}
            </Inline>
          ))}
        </Box>
      ))}
    </Grid>
  </Stack>
);

export const VariantMatrix = ({ entry }: { entry: ComponentEntry }) => {
  const axes = entry.axes ?? [];

  if (axes.length === 0) {
    return (
      <Inline align="center">{renderCell(entry, {})}</Inline>
    );
  }

  if (axes.length === 1) {
    const a = axes[0]!;
    return (
      <Inline gap="lg" wrap align="center">
        {a.values.map((v) => (
          <Stack key={String(v.value)} gap="xs" align="center">
            {renderCell(entry, { [a.prop]: v.value })}
            <Text variant="caption" muted>
              {v.label}
            </Text>
          </Stack>
        ))}
      </Inline>
    );
  }

  if (axes.length === 2) {
    return (
      <Box style={{ overflowX: "auto" }}>
        <Grid2 entry={entry} rowAxis={axes[0]!} colAxis={axes[1]!} fixed={{}} />
      </Box>
    );
  }

  // 3+ 축 — axes[2] 값마다 블록.
  const third = axes[2]!;
  return (
    <Stack gap="xl">
      {third.values.map((tv) => (
        <Stack key={String(tv.value)} gap="sm">
          <Text variant="overline" muted>
            {third.prop}: {tv.label}
          </Text>
          <Box style={{ overflowX: "auto" }}>
            <Grid2
              entry={entry}
              rowAxis={axes[0]!}
              colAxis={axes[1]!}
              fixed={{ [third.prop]: tv.value }}
            />
          </Box>
        </Stack>
      ))}
    </Stack>
  );
};
