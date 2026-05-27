// ExplorerEntry — /explorer/:entry. getEntry → kind 별 detail dispatch.

import { useParams } from "react-router-dom";

import { Stack, Text } from "@studio-baeks/studio-ui";

import { getEntry } from "./registry";
import { ComponentDetail } from "./ComponentDetail";
import { FoundationDetail } from "./FoundationDetail";

export const ExplorerEntry = () => {
  const { entry: id } = useParams();
  const entry = id !== undefined ? getEntry(id) : undefined;

  if (entry === undefined) {
    return (
      <Stack gap="sm">
        <Text variant="display" as="h1">
          Not found
        </Text>
        <Text variant="body" muted>
          "{id}" 항목이 registry 에 없습니다.
        </Text>
      </Stack>
    );
  }

  return entry.kind === "foundation" ? (
    <FoundationDetail entry={entry} />
  ) : (
    <ComponentDetail entry={entry} />
  );
};
