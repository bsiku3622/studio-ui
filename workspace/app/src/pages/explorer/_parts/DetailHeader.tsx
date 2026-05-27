// DetailHeader — entry 상세 뷰 상단. 이름 + layer 배지 + 한 줄 설명.

import { Box, Inline, Stack, Tag, Text } from "@studio-baeks/studio-ui";

import type { Entry } from "../registry/types";

export const DetailHeader = ({ entry }: { entry: Entry }) => (
  <Stack gap="sm">
    <Inline gap="sm" align="center">
      <Tag size="sm" color="primary" variant="plain">
        {entry.layer}
      </Tag>
    </Inline>
    <Text variant="h1" as="h1">
      {entry.name}
    </Text>
    {entry.blurb !== undefined && (
      <Box measure="lg">
        <Text variant="body" muted>
          {entry.blurb}
        </Text>
      </Box>
    )}
  </Stack>
);
