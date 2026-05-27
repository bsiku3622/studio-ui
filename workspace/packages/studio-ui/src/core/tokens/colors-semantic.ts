// Semantic · Interaction · Surface — cream/editorial literal tone.
// 이 자리의 색은 palette 에서 derive 하지 않는다 — warm tone 정체성을 generator 의
// 평균 색조로 깎이지 않게 보존하기 위함.

import type { ColorVariants } from "./colors-accent";

// ───── Semantic ─────────────────────────────────────────────────────────────

export type SemanticColors = {
  bg: string;
  fg: string;
  fgMuted: string;
  fgDisabled: string;
  border: string;
  borderStrong: string;
};

export const semanticColorTokens: Record<"light" | "dark", SemanticColors> = {
  light: {
    // Quiet Cream — *barely* warm. cream 정체성 유지하되 simulizer 의 clean white
    // 처럼 *공기처럼 사라지는* 배경 역할. 카드/콘텐츠가 surface 의 warmth 에 물들지 않도록.
    bg: "#fbfaf7",
    fg: "#1a1a1a",
    fgMuted: "#8a8580",
    fgDisabled: "#bfbab3",
    border: "#e8e4dd",
    borderStrong: "#cfcabf",
  },
  dark: {
    // light fg (#1a1a1a) 를 다크 bg 로 — 검정도 cream coffee 도 아닌 중간 자리.
    // fg 는 warm cream 유지 → 글자에 정체성이 남는다.
    bg: "#1a1a1a",
    fg: "#ede8e0",
    fgMuted: "#9b918a",
    fgDisabled: "#4a423c",
    border: "#2c2c2c",
    borderStrong: "#3a3a3a",
  },
};

// ───── Interaction overlay (warm-toned alpha) ───────────────────────────────

export type InteractionColors = {
  overlayHover: string;
  overlayActive: string;
  overlaySelected: string;
  overlayDim: string;
};

// RGB triplet 의도:
//   Light (40,30,20) — warm coffee undertone (검정 아님 — cream 위에 검정 alpha 깔면 색이 빠진다).
//   Dark  (255,245,230) — warm cream undertone (순백 아님 — coffee 위에 순백 alpha 깔면 차갑게 빠진다).
// Alpha ladder (0.04/0.06/0.08/0.4) — hover < selected < active < dim 의 강도.
export const interactionColorTokens: Record<"light" | "dark", InteractionColors> = {
  light: {
    overlayHover: "rgba(40, 30, 20, 0.04)",
    overlayActive: "rgba(40, 30, 20, 0.08)",
    overlaySelected: "rgba(40, 30, 20, 0.06)",
    overlayDim: "rgba(40, 30, 20, 0.4)",
  },
  dark: {
    overlayHover: "rgba(255, 245, 230, 0.04)",
    overlayActive: "rgba(255, 245, 230, 0.08)",
    overlaySelected: "rgba(255, 245, 230, 0.06)",
    overlayDim: "rgba(255, 245, 230, 0.4)",
  },
};

// ───── Surface (literal warm tone) ──────────────────────────────────────────

export const SURFACE_COLORS = ["canvas", "subtle", "elevated", "overlay"] as const;
export type SurfaceColors = (typeof SURFACE_COLORS)[number];

export const isSurfaceColor = (c: string): c is SurfaceColors =>
  (SURFACE_COLORS as readonly string[]).includes(c);

export const surfaceColorSlots: Record<"light" | "dark", Record<SurfaceColors, string>> = {
  light: {
    // Surface ladder — cream warmth 는 *살짝* 만, contrast 와 elevation 위계 강조.
    // elevated 는 거의 white — 카드/모달이 *떠오르는* 느낌을 명확히.
    canvas: "#fbfaf7",
    subtle: "#f4f2ec",
    elevated: "#ffffff",
    overlay: "rgba(40, 30, 20, 0.5)",
  },
  dark: {
    canvas: "#1a1a1a",
    subtle: "#141414", // 더 깊이 — sidebar / table head 처럼 recessed
    elevated: "#242424", // 더 떠 — card / modal 처럼 raised
    overlay: "rgba(0, 0, 0, 0.7)",
  },
};

// ───── Surface variant profile — overlay 모델 (tonal 미적용) ────────────────

export type SurfaceColorProfile = {
  bg: string;
  bgHover: string;
  bgActive: string;
  fg: string;
  border: string;
};

// surface 는 면 *레벨* (canvas..overlay) — tint 계열(plain·tonal)은 적용 안 함.
export const surfaceColorProfile: Record<
  Exclude<ColorVariants, "tonal" | "plain">,
  SurfaceColorProfile
> = {
  solid: {
    bg: "var(--studio-ui-surface-{level})",
    bgHover: "var(--studio-ui-interaction-overlay-hover)",
    bgActive: "var(--studio-ui-interaction-overlay-active)",
    fg: "var(--studio-ui-semantic-fg)",
    border: "var(--studio-ui-semantic-border)",
  },
  outline: {
    bg: "transparent",
    bgHover: "var(--studio-ui-interaction-overlay-hover)",
    bgActive: "var(--studio-ui-interaction-overlay-active)",
    fg: "var(--studio-ui-semantic-fg)",
    border: "var(--studio-ui-semantic-border)",
  },
  ghost: {
    bg: "transparent",
    bgHover: "var(--studio-ui-interaction-overlay-hover)",
    bgActive: "var(--studio-ui-interaction-overlay-active)",
    fg: "var(--studio-ui-semantic-fg)",
    border: "transparent",
  },
};
