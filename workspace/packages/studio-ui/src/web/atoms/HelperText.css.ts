import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

export const helperTextRoot = style({});

// status → color. default 는 muted, 나머지는 status-{X}-700.
export const helperTextStatus = styleVariants({
  default: { color: tokens.color.semantic.fgMuted },
  error: { color: tokens.color.status.error.s700 },
  warning: { color: tokens.color.status.warning.s700 },
  success: { color: tokens.color.status.success.s700 },
  info: { color: tokens.color.status.info.s700 },
});
