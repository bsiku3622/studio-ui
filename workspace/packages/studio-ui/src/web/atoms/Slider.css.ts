import { globalStyle, style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside } from "../internal/recipes";

// Slider — Form atom. Native <input type="range"> + vendor pseudo styling.
// 단일 intrinsic — track = progressBarHeight (6px), thumb = checkbox (16px).
// Checkbox · Switch · ProgressBar 와 같은 single-fixed pattern. ShapeSizes 비의존.
//
// 시각: input 자체가 track. background-color = subtle / background-image = accent fill.
// 가로 fill 비율은 background-size width inline (% — value/max 동적 비율, ProgressBar 와 동일 정당).

export const sliderRoot = style({
  appearance: "none",
  WebkitAppearance: "none",
  width: "100%",
  height: tokens.shapes.atom.checkbox,
  background: "transparent",
  cursor: "pointer",
  outline: "none",
  margin: 0,
  padding: 0,
  backgroundColor: tokens.color.surface.subtle,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "left center",
  borderRadius: tokens.shapes.constants.pillRadius,
  selectors: {
    "&:focus-visible": focusRingOutside,
  },
});

// AccentColors → fill 색. background-image 의 linear-gradient (solid color) 로 표현.
export const sliderColor = styleVariants({
  terracotta: { backgroundImage: `linear-gradient(${tokens.color.accent.terracotta.s500}, ${tokens.color.accent.terracotta.s500})` },
  rust: { backgroundImage: `linear-gradient(${tokens.color.accent.rust.s500}, ${tokens.color.accent.rust.s500})` },
  mustard: { backgroundImage: `linear-gradient(${tokens.color.accent.mustard.s500}, ${tokens.color.accent.mustard.s500})` },
  sage: { backgroundImage: `linear-gradient(${tokens.color.accent.sage.s500}, ${tokens.color.accent.sage.s500})` },
  mauve: { backgroundImage: `linear-gradient(${tokens.color.accent.mauve.s500}, ${tokens.color.accent.mauve.s500})` },
  teal: { backgroundImage: `linear-gradient(${tokens.color.accent.teal.s500}, ${tokens.color.accent.teal.s500})` },
  sky: { backgroundImage: `linear-gradient(${tokens.color.accent.sky.s500}, ${tokens.color.accent.sky.s500})` },
  stone: { backgroundImage: `linear-gradient(${tokens.color.accent.stone.s500}, ${tokens.color.accent.stone.s500})` },
  primary: { backgroundImage: `linear-gradient(${tokens.color.accent.primary.s500}, ${tokens.color.accent.primary.s500})` },
});

// WebKit — track pseudo 는 transparent (input background 가 시각 track).
globalStyle(`.${sliderRoot}::-webkit-slider-runnable-track`, {
  background: "transparent",
  height: tokens.shapes.atom.progressBarHeight,
});
globalStyle(`.${sliderRoot}::-webkit-slider-thumb`, {
  WebkitAppearance: "none",
  appearance: "none",
  width: tokens.shapes.atom.checkbox,
  height: tokens.shapes.atom.checkbox,
  borderRadius: "50%",
  background: tokens.color.surface.elevated,
  border: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  boxShadow: tokens.shapes.shadow.sm,
  // thumb 중심을 track 중심에 정렬 (track 은 input 의 height 안에서 center).
  marginTop: `calc((${tokens.shapes.atom.progressBarHeight} - ${tokens.shapes.atom.checkbox}) / 2)`,
  cursor: "pointer",
  transition: `transform ${tokens.motion.press.duration} ${tokens.motion.press.easing}`,
});
globalStyle(`.${sliderRoot}:active::-webkit-slider-thumb`, {
  transform: "scale(1.08)",
});

// Firefox — track 자체에 색 (input background 가 안 보임).
globalStyle(`.${sliderRoot}::-moz-range-track`, {
  background: tokens.color.surface.subtle,
  height: tokens.shapes.atom.progressBarHeight,
  borderRadius: tokens.shapes.constants.pillRadius,
  border: "none",
});
globalStyle(`.${sliderRoot}::-moz-range-progress`, {
  background: "currentColor",
  height: tokens.shapes.atom.progressBarHeight,
  borderRadius: tokens.shapes.constants.pillRadius,
});
globalStyle(`.${sliderRoot}::-moz-range-thumb`, {
  width: tokens.shapes.atom.checkbox,
  height: tokens.shapes.atom.checkbox,
  borderRadius: "50%",
  background: tokens.color.surface.elevated,
  border: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  boxShadow: tokens.shapes.shadow.sm,
  cursor: "pointer",
});

// Dark — surface.elevated(#242424) 가 track·페이지와 거의 같아 노브가 사라진다.
// 다크의 cream 은 글자·인터랙션에 남는다는 정체성을 따라 thumb 를 warm cream fg 로.
globalStyle(`[data-theme=dark] .${sliderRoot}::-webkit-slider-thumb`, {
  background: tokens.color.semantic.fg,
  borderColor: tokens.color.semantic.borderStrong,
});
globalStyle(`[data-theme=dark] .${sliderRoot}::-moz-range-thumb`, {
  background: tokens.color.semantic.fg,
  borderColor: tokens.color.semantic.borderStrong,
});
