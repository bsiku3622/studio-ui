// Accent · Status · Variant — palette 8 색 × slot ladder × variant 4 + status 4.

import type { PaletteColors } from "./palette";

// ───── Accent ───────────────────────────────────────────────────────────────

export type AccentColors = PaletteColors | "primary";
export type AccentSlots = "100" | "200" | "300" | "400" | "500" | "600" | "700";

export const ACCENT_SLOTS: readonly AccentSlots[] = [
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
] as const;

// ───── Variant · Status ─────────────────────────────────────────────────────

// 강도 ladder — solid(강조) → tonal(옅은 면 + 경계) → plain(옅은 면, border
// 없음) → outline(경계만) → ghost(없음).
// tonal·plain 은 같은 면색, 차이는 *border 유무* — tonal 이 outline 있는 버전.
export type ColorVariants = "solid" | "tonal" | "plain" | "outline" | "ghost";
export type StatusTypes = "default" | "error" | "warning" | "success" | "info";

export const StatusColorMap: Record<Exclude<StatusTypes, "default">, AccentColors> = {
  error: "rust",
  warning: "mustard",
  success: "sage",
  info: "sky",
};

// ───── Accent variant profile — slot-shift hover 모델 ───────────────────────

export type AccentColorProfile = {
  bg: string;
  bgHover: string;
  bgActive: string;
  fg: string;
  border: string;
};

const T = (slot: AccentSlots): string => `var(--studio-ui-accent-{color}-${slot})`;

export const accentColorProfile: Record<ColorVariants, AccentColorProfile> = {
  solid: {
    bg: T("500"),
    bgHover: T("600"),
    bgActive: T("700"),
    fg: "var(--studio-ui-accent-{color}-canvas)",
    border: "transparent",
  },
  tonal: {
    bg: T("100"),
    bgHover: T("200"),
    bgActive: T("200"),
    fg: T("600"),
    border: T("300"),
  },
  plain: {
    bg: T("100"),
    bgHover: T("200"),
    bgActive: T("200"),
    fg: T("600"),
    border: "transparent",
  },
  outline: {
    bg: "transparent",
    bgHover: T("100"),
    bgActive: T("100"),
    fg: T("600"),
    border: T("400"),
  },
  ghost: {
    bg: "transparent",
    bgHover: T("100"),
    bgActive: T("100"),
    fg: T("600"),
    border: "transparent",
  },
};
