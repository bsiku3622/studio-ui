// CodePreview — 현재 prop state 의 JSX 를 시스템 CodeBlock 으로. read-only + 복사.

import { CodeBlock, Stack, Text } from "@studio-baeks/studio-ui";

import { generateJsx } from "../codegen";
import type { ComponentEntry } from "../registry/types";

export const CodePreview = ({
  entry,
  props,
}: {
  entry: ComponentEntry;
  props: Record<string, unknown>;
}) => (
  <Stack gap="sm">
    <Text variant="overline" muted>
      Code
    </Text>
    <CodeBlock language="tsx" code={generateJsx(entry, props)} />
  </Stack>
);
