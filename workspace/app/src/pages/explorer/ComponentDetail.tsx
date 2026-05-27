// ComponentDetail — 컴포넌트 entry 상세. prop state 의 단일 소유자.
//   VariantMatrix (변형 전수) + PropsInspector + LivePreview + CodePreview.

import { useState } from "react";

import {
  Box,
  Card,
  Divider,
  Grid,
  Stack,
  Text,
  useBreakpoint,
} from "@studio-baeks/studio-ui";

import { DetailHeader } from "./_parts/DetailHeader";
import { VariantMatrix } from "./_parts/VariantMatrix";
import { PropsInspector, initControls } from "./_parts/PropsInspector";
import { LivePreview } from "./_parts/LivePreview";
import { CodePreview } from "./_parts/CodePreview";
import type { ComponentEntry } from "./registry/types";

export const ComponentDetail = ({ entry }: { entry: ComponentEntry }) => {
  const [props, setProps] = useState<Record<string, unknown>>(() =>
    initControls(entry.controls),
  );
  const isDesktop = useBreakpoint() !== "mobile";

  const merged = { ...entry.baseProps, ...props };
  const C = entry.component;
  const live = entry.render ? entry.render(merged) : <C {...merged} />;

  const showMatrix =
    !entry.interactiveOnly &&
    entry.axes !== undefined &&
    entry.axes.length > 0;

  const playground = (
    <>
      {entry.controls !== undefined && entry.controls.length > 0 && (
        <PropsInspector
          controls={entry.controls}
          value={props}
          onChange={setProps}
        />
      )}
      <LivePreview>{live}</LivePreview>
      <CodePreview entry={entry} props={merged} />
    </>
  );

  return (
    <Stack gap="xl">
      <DetailHeader entry={entry} />

      {showMatrix && (
        <Stack gap="md">
          <Text variant="h2" as="h2">
            Variants
          </Text>
          <Card>
            <VariantMatrix entry={entry} />
          </Card>
        </Stack>
      )}

      {entry.interactiveOnly && (
        <Box color="subtle" variant="solid" radius="md" padding="md">
          <Text variant="caption" muted>
            인터랙티브 컴포넌트 — 아래 live preview 로 동작을 확인하세요.
          </Text>
        </Box>
      )}

      <Divider />

      <Stack gap="md">
        <Text variant="h2" as="h2">
          Playground
        </Text>
        {isDesktop &&
        entry.controls !== undefined &&
        entry.controls.length > 0 ? (
          <Grid columns={3} columnGap="xl" rowGap="lg">
            <Box colSpan={1}>
              <PropsInspector
                controls={entry.controls}
                value={props}
                onChange={setProps}
              />
            </Box>
            <Box colSpan={2}>
              <Stack gap="lg">
                <LivePreview>{live}</LivePreview>
                <CodePreview entry={entry} props={merged} />
              </Stack>
            </Box>
          </Grid>
        ) : (
          <Stack gap="lg">{playground}</Stack>
        )}
      </Stack>
    </Stack>
  );
};
