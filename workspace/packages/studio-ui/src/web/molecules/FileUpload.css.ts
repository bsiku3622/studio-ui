import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { focusRingInside, stateTransition } from "../internal/recipes";

// FileUpload — dropzone (점선 테두리) + 파일 리스트. controlled molecule.
// 색·테두리는 토큰. drag-over 는 surface.subtle 로 강조.

export const fileDropzone = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  textAlign: "center",
  cursor: "pointer",
  background: tokens.color.surface.elevated,
  color: tokens.color.semantic.fg,
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "dashed",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.layout.md,
  paddingTop: tokens.shapes.padding.xl.layout,
  paddingBottom: tokens.shapes.padding.xl.layout,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  transition: stateTransition("border-color", "background-color"),
  selectors: {
    "&:focus-visible": focusRingInside,
  },
});

export const fileDropzoneDrag = style({
  background: tokens.color.surface.subtle,
  borderColor: tokens.color.accent.primary.s500,
});

export const fileDropzoneDisabled = style({
  opacity: tokens.color.system.disabledOpacity,
  cursor: "not-allowed",
});

export const fileNativeInput = style({
  position: "absolute",
  width: 0,
  height: 0,
  opacity: 0,
  pointerEvents: "none",
});

export const fileRow = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.shapes.gap.sm,
  width: "100%",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderColor: tokens.color.semantic.border,
  borderRadius: tokens.shapes.radius.interaction,
  paddingTop: tokens.shapes.padding.sm.interaction,
  paddingBottom: tokens.shapes.padding.sm.interaction,
  paddingLeft: tokens.shapes.padding.md.interaction,
  paddingRight: tokens.shapes.padding.md.interaction,
});
