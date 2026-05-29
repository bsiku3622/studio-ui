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
    // Warm cream — canvas 부터 cream(#faf9f7). 면·rule·글자 모두 한 warm tone 에서
    // 도출 (Modern Editorial 정체성을 light 면 전체에 커밋 — 순백+cool gray 거부).
    // 카드는 elevated(white) 가 cream canvas 위로 살짝 떠 분리 + warm hairline rule.
    bg: "#faf9f7",
    fg: "#1a1a1a",
    fgMuted: "#8a8580",
    fgDisabled: "#bfbab3",
    border: "#e5e1da",
    borderStrong: "#d8d2c7",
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
    // Warm cream 3 단 — canvas(cream) → subtle(더 짙은 cream, recessed: 사이드바·table head)
    // → elevated(white, raised: card·modal 이 cream 위로 떠오름). dark 의 depth 모델 mirror.
    canvas: "#faf9f7",
    subtle: "#f2efea",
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
