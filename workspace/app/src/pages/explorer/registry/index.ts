// Explorer registry — 전 layer entry 를 한 배열로. sidebar IA 도 여기서 파생.

import type { FrameNavItem } from "@studio-baeks/studio-ui";

import type { Entry } from "./types";
import { foundationEntries } from "./foundations";
import { primitiveEntries } from "./primitives";
import { atomEntries } from "./atoms";
import { moleculeEntries } from "./molecules";
import { componentEntries } from "./components";
import { templateEntries } from "./templates";

export const ENTRIES: Entry[] = [
  ...foundationEntries,
  ...primitiveEntries,
  ...atomEntries,
  ...moleculeEntries,
  ...componentEntries,
  ...templateEntries,
];

export const getEntry = (id: string): Entry | undefined =>
  ENTRIES.find((e) => e.id === id);

// AppFrame.local.items — layer 가 곧 sidebar group.
export const navItems: FrameNavItem[] = ENTRIES.map((e) => ({
  id: e.id,
  label: e.name,
  group: e.layer,
}));
