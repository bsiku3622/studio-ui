// L0 — Color Palette
// codegen 전용. resolver · provider · 컴포넌트 import 금지 (절대 규칙 5).

export type PaletteSeed = { H: number; C500: number };

// Studio Baeks 공식 팔레트 — 8 colors (cream/editorial 톤).
// 자세한 정체성은 docs/overview/theory.md.
export const palette = {
  terracotta: { H: 30, C500: 0.165 },
  rust: { H: 18, C500: 0.155 },
  mustard: { H: 75, C500: 0.14 },
  sage: { H: 130, C500: 0.11 },
  mauve: { H: 340, C500: 0.115 },
  teal: { H: 200, C500: 0.115 },
  sky: { H: 235, C500: 0.08 },
  stone: { H: 75, C500: 0.01 },
} satisfies Record<string, PaletteSeed>;

export type PaletteColors = keyof typeof palette;

// 팔레트 컬러 이름 순서 보장 배열 — 키만 export, OKLCH 값은 codegen 만 import (규칙 5).
export const PALETTE_COLORS = [
  "terracotta",
  "rust",
  "mustard",
  "sage",
  "mauve",
  "teal",
  "sky",
  "stone",
] as const satisfies readonly PaletteColors[];
