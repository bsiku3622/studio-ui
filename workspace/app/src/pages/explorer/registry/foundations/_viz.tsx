// Foundation viz helpers — shared across foundationEntries render fns.
// Extracted from FoundationPage.tsx. No raw HTML, no raw hex/var literals.

import type { ReactNode } from "react";

import { Box, Inline, Stack, Tag, Text, tokens } from "@studio-baeks/studio-ui";
import type { AccentColors } from "@studio-baeks/studio-ui";

// ── Constants / arrays ────────────────────────────────────────────────────

export const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export const SHADOWS = ["sm", "md", "lg"] as const;
export const TRI = ["sm", "md", "lg"] as const; // avatar · dot 자기 3 단
export const TEXT_VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "body",
  "caption",
  "overline",
] as const;
export const HEADING_VARIANTS = ["display", "h1", "h2", "h3", "h4"] as const;
export const Z_TIERS = [
  "base",
  "raised",
  "sticky",
  "overlay",
  "modal",
  "toast",
] as const;

// 데모용 accent 리스트. (core 가 PALETTE_COLORS 를 public API 로 노출 안 함.)
export const ACCENT_LIST: AccentColors[] = [
  "terracotta",
  "rust",
  "mustard",
  "sage",
  "mauve",
  "teal",
  "sky",
  "stone",
];

// 전역 1D — shapes.ts SHAPE_CONSTANTS
export const SHAPE_CONSTANT_KEYS = [
  "borderWidth",
  "focusRingWidth",
  "focusRingOffset",
  "iconStrokeWidth",
  "pillRadius",
  "overlayBlur",
] as const;

// atom intrinsic — shapes.ts ATOM_INTRINSIC (임시 자리 — 향후 ladder 흡수 대상)
export const ATOM_INTRINSIC_KEYS = [
  "checkbox",
  "radio",
  "toggleWidth",
  "toggleHeight",
  "toggleThumb",
  "kbdHeight",
  "kbdPaddingX",
  "radioDot",
  "progressBarHeight",
  "badgePaddingX",
  "spinnerBorderWidth",
] as const;

// ratio bucket 배지 색.
export const BUCKET_COLOR = {
  loose: "terracotta",
  tight: "teal",
  flat: "stone",
} as const;
export type Bucket = keyof typeof BUCKET_COLOR;

// ── Visual helper components ───────────────────────────────────────────────

export const PaletteSwatch = ({
  color,
  label,
}: {
  color: string;
  label: string;
}) => (
  <Stack gap="xs" align="center">
    <Box
      style={{ background: color }}
      width="xs"
      height="xs"
      radius="md"
      clip
    />
    <Text variant="caption" muted>
      {label}
    </Text>
  </Stack>
);

// 한 ladder 행 — overline 라벨 + bucket 배지 + 컨텐츠.
export const LadderRow = ({
  label,
  bucket,
  children,
}: {
  label: string;
  bucket?: Bucket;
  children: ReactNode;
}) => (
  <Stack gap="sm">
    <Inline gap="sm" align="center">
      <Text variant="overline">{label}</Text>
      {bucket && (
        <Tag size="xs" color={BUCKET_COLOR[bucket]} variant="plain">
          {bucket}
        </Tag>
      )}
    </Inline>
    {children}
  </Stack>
);

// 값 라벨 (xs..xl) 붙은 세로 묶음.
export const Swatch = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <Stack gap="xs" align="center">
    {children}
    <Text variant="caption" muted>
      {label}
    </Text>
  </Stack>
);

// 절대값이 큰 자리 (height.layout · width.layout, 64~384px) 의 가로 막대.
export const SizeBar = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <Inline gap="sm" align="center">
    <Text variant="caption" muted width="xs">
      {label}
    </Text>
    <Box
      style={{
        background: tokens.color.accent.primary.s400,
        width: value,
        height: "0.625rem",
      }}
      radius="sm"
    />
  </Inline>
);
