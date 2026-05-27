// LivePreview — 컴포넌트 한 인스턴스를 보여주는 stage. PropsInspector state 반영.
// 점 격자 backdrop 으로 인덱스 타일과 같은 미감.

import type { ReactNode } from "react";

import { Box, Dot, Inline, Stack, Text, tokens } from "@studio-baeks/studio-ui";

export const LivePreview = ({ children }: { children: ReactNode }) => (
  <Stack gap="sm">
    <Inline gap="sm" align="center">
      <Dot color="primary" size="xs" />
      <Text variant="overline" muted>
        Live preview
      </Text>
    </Inline>
    <Box
      color="elevated"
      radius="lg"
      texture="dots"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "12rem",
        padding: tokens.shapes.padding.xl.layout,
        border: `1px solid ${tokens.color.semantic.border}`,
      }}
    >
      {children}
    </Box>
  </Stack>
);
