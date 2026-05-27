// 빌드 타임 전용 — accent slot 의 *literal OKLCH 값*.
// resolver · provider · 컴포넌트 import 금지 (절대 규칙 5 의 색 격리).
//
// cream.html 의 hand-tuned 값을 그대로. per-color L 곡선이 다르므로 (yellow 가 더 밝고
// neutral chroma 가 거의 0) 단일 generator 로는 perceptual lightness 가 어긋남 — 그래서 직접 박는다.

import type { PaletteColors } from "./palette";
import type { AccentSlots } from "./colors";

// slot 순서: 100, 200, 300, 400, 500, 600, 700 (7 slot — 300 은 tonal.border 전용)
export type SlotCurveLC = readonly [number, number][];

export const ACCENT_HUE: Record<PaletteColors, number> = {
  terracotta: 30,
  rust: 18,
  mustard: 75,
  sage: 130,
  mauve: 340,
  teal: 200,
  sky: 235,
  stone: 75,
};

// Light mode — cream.html 그대로
export const ACCENT_LIGHT_LC: Record<PaletteColors, SlotCurveLC> = {
  terracotta: [
    [0.95, 0.022],
    [0.9, 0.045],
    [0.81, 0.082],
    [0.72, 0.118],
    [0.56, 0.165],
    [0.46, 0.158],
    [0.36, 0.13],
  ],
  rust: [
    [0.95, 0.022],
    [0.9, 0.045],
    [0.8, 0.08],
    [0.7, 0.115],
    [0.54, 0.155],
    [0.44, 0.15],
    [0.34, 0.125],
  ],
  mustard: [
    [0.96, 0.024],
    [0.92, 0.048],
    [0.85, 0.079],
    [0.78, 0.11],
    [0.66, 0.14],
    [0.54, 0.135],
    [0.4, 0.115],
  ],
  sage: [
    [0.95, 0.02],
    [0.91, 0.04],
    [0.825, 0.063],
    [0.74, 0.085],
    [0.6, 0.11],
    [0.48, 0.105],
    [0.36, 0.085],
  ],
  mauve: [
    [0.95, 0.022],
    [0.91, 0.045],
    [0.825, 0.068],
    [0.74, 0.09],
    [0.62, 0.115],
    [0.5, 0.11],
    [0.38, 0.09],
  ],
  teal: [
    [0.95, 0.022],
    [0.91, 0.045],
    [0.815, 0.068],
    [0.72, 0.09],
    [0.56, 0.115],
    [0.44, 0.11],
    [0.32, 0.088],
  ],
  sky: [
    [0.95, 0.018],
    [0.91, 0.035],
    [0.825, 0.048],
    [0.74, 0.06],
    [0.6, 0.08],
    [0.48, 0.078],
    [0.36, 0.063],
  ],
  stone: [
    [0.94, 0.006],
    [0.88, 0.008],
    [0.79, 0.009],
    [0.7, 0.01],
    [0.55, 0.01],
    [0.42, 0.01],
    [0.28, 0.008],
  ],
};

// Dark mode — L 은 mode 공통 (slot N 의 L 이 색 무관하게 같은 자리 = mode 의 perceptual depth).
// C 는 light 의 비율 그대로 (cream blue 의 dark 에서 도출한 ratio):
//   slot 100: ×1.82 / 200: ×1.51 / 300: ×1.305 / 400: ×1.10 / 500: ×0.96 / 600: ×0.79 / 700: ×0.46
// slot 100·200 L 만 micro-bump (anchor 0.24/0.32 → 0.28/0.38) — dark tonal bg 가
// canvas 와 거의 안 구별되던 문제 보정. chroma 비율은 anchor 그대로.
// slot 300 은 200↔400 의 국소 중점 (L·C-ratio 모두). 색별 곡선 위라 단일
// generator 가 아님. tonal.border 전용 — 필요 시 디자이너 hand-tune 여지.
const DARK_L: readonly number[] = [0.28, 0.38, 0.43, 0.48, 0.66, 0.78, 0.9];
const DARK_C_RATIO: readonly number[] = [1.82, 1.51, 1.305, 1.1, 0.96, 0.79, 0.46];

const round3 = (n: number): number => Math.round(n * 1000) / 1000;

const buildDarkLC = (lightLC: SlotCurveLC): SlotCurveLC =>
  lightLC.map(([, lightC], i) => [
    DARK_L[i] as number,
    round3((lightC as number) * (DARK_C_RATIO[i] as number)),
  ]);

export const ACCENT_DARK_LC: Record<PaletteColors, SlotCurveLC> = {
  terracotta: buildDarkLC(ACCENT_LIGHT_LC.terracotta),
  rust: buildDarkLC(ACCENT_LIGHT_LC.rust),
  mustard: buildDarkLC(ACCENT_LIGHT_LC.mustard),
  sage: buildDarkLC(ACCENT_LIGHT_LC.sage),
  mauve: buildDarkLC(ACCENT_LIGHT_LC.mauve),
  teal: buildDarkLC(ACCENT_LIGHT_LC.teal),
  sky: buildDarkLC(ACCENT_LIGHT_LC.sky),
  stone: buildDarkLC(ACCENT_LIGHT_LC.stone),
};

const SLOT_INDEX: Record<AccentSlots, number> = {
  "100": 0,
  "200": 1,
  "300": 2,
  "400": 3,
  "500": 4,
  "600": 5,
  "700": 6,
};

export const formatOklch = (
  color: PaletteColors,
  mode: "light" | "dark",
  slot: AccentSlots,
): string => {
  const lc = mode === "light" ? ACCENT_LIGHT_LC[color] : ACCENT_DARK_LC[color];
  const i = SLOT_INDEX[slot];
  const entry = lc[i];
  if (!entry) throw new Error(`accent-slots: missing ${color} ${mode} ${slot}`);
  const [L, C] = entry;
  return `oklch(${L} ${C} ${ACCENT_HUE[color]})`;
};
