// FoundationDetail — foundation entry 상세. 토큰 시각화 (matrix·inspector 없음).

import { Stack } from "@studio-baeks/studio-ui";

import { DetailHeader } from "./_parts/DetailHeader";
import type { FoundationEntry } from "./registry/types";

export const FoundationDetail = ({ entry }: { entry: FoundationEntry }) => (
  <Stack gap="xl">
    <DetailHeader entry={entry} />
    {entry.render()}
  </Stack>
);
