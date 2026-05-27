import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, stateTransition } from "../internal/recipes";

// Textarea — Surface 색을 받는 multiline interactive atom. Field 의 자매.
// size ladder 는 paddingX/Y · fontSize · radius 만 (height 는 multiline 이라
// native `rows` / autoResize 가 소유 — sizeLadderRules 의 고정 height 미사용).

export const textareaRoot = style({
  fontFamily: "inherit",
  outline: "none",
  width: "100%",
  display: "block",
  resize: "vertical",
  lineHeight: tokens.text.variant.body.lineHeight,
  // color 는 surface/status 클래스가 책임 (Field 와 동일 정당).
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  transition: stateTransition("border-color", "background-color"),
  selectors: {
    "&:focus-visible": focusRingInside,
    "&::placeholder": { color: tokens.color.semantic.fgMuted },
    "&:disabled": {
      opacity: tokens.color.system.disabledOpacity,
      cursor: "not-allowed",
      resize: "none",
    },
  },
});

// autoResize=true 일 때 스크롤바·수동 resize 제거 (높이는 JS 가 소유).
export const textareaAuto = style({
  resize: "none",
  overflow: "hidden",
});

const padY = (s: "xs" | "sm" | "md" | "lg" | "xl") => ({
  paddingTop: tokens.shapes.padding[s].interaction,
  paddingBottom: tokens.shapes.padding[s].interaction,
  paddingLeft: tokens.shapes.padding[s].interaction,
  paddingRight: tokens.shapes.padding[s].interaction,
  fontSize: tokens.shapes.fontSize[s],
  borderRadius: tokens.shapes.radius.interaction,
});

export const textareaSize = styleVariants({
  xs: padY("xs"),
  sm: padY("sm"),
  md: padY("md"),
  lg: padY("lg"),
  xl: padY("xl"),
});
