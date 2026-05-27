import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import {
  focusRingInside,
  sizeLadderRules,
  stateTransition,
} from "../internal/recipes";

// Field — Surface 색을 받는 *유일한* Interactive atom. 5단 size ladder (공통 sizeLadderRules).

export const fieldRoot = style({
  fontFamily: "inherit",
  outline: "none",
  width: "100%",
  // color 는 surface/status 클래스가 책임 (default → semantic.fg, status → status-{n}-700).
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  transition: stateTransition("border-color", "background-color"),
  selectors: {
    "&:focus-visible": focusRingInside,
    "&::placeholder": { color: tokens.color.semantic.fgMuted },
    "&:disabled": {
      opacity: tokens.color.system.disabledOpacity,
      cursor: "not-allowed",
    },
  },
});

export const fieldSize = styleVariants(sizeLadderRules);
