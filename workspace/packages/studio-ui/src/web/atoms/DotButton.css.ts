import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingOutside, stateTransition } from "../internal/recipes";

// DotButton — 선택 가능한 원형 색 스와치 (Dot 의 인터랙티브 짝).
// 색은 항상 solid (진짜 색을 보여줘야 하는 게 스와치의 존재 이유 — 비선택을
// tonal 로 흐리면 색 식별 불가). 선택은 중립 high-contrast ring 으로 표현.
// 자기 ladder 없음 — height.interaction 5 단 재사용 (Avatar/IconBox 와 같은 정당).

export const dotButtonRoot = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  borderRadius: "50%",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  cursor: "pointer",
  outline: "none",
  padding: 0,
  transition: stateTransition("background-color", "border-color", "color"),
  selectors: {
    "&:focus-visible": focusRingOutside,
    "&:disabled": {
      opacity: tokens.color.system.disabledOpacity,
      cursor: "not-allowed",
    },
  },
});

const sq = (s: "xs" | "sm" | "md" | "lg" | "xl") => ({
  width: tokens.shapes.height[s].interaction,
  height: tokens.shapes.height[s].interaction,
});

export const dotButtonSize = styleVariants({
  xs: sq("xs"),
  sm: sq("sm"),
  md: sq("md"),
  lg: sq("lg"),
  xl: sq("xl"),
});

// 선택 표시 — 색을 가리지 않는 중립 ring (fg + offset). 토큰만.
export const dotButtonSelected = style({
  outline: `${tokens.shapes.constants.focusRingWidth} solid ${tokens.color.semantic.fg}`,
  outlineOffset: tokens.shapes.constants.focusRingOffset,
});
