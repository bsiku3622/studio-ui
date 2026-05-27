import { keyframes, style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

const pulse = keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.55 },
});

// Skeleton — loading placeholder. surface.subtle 배경 + pulse animation.
// width/height 는 LayoutableProps 가 결정 (호출자가 자기 자리에 맞춤).
export const skeletonRoot = style({
  background: tokens.color.surface.subtle,
  animation: `${pulse} ${tokens.motion.loop.pulse} ${tokens.motion.state.easing} infinite`,
  flexShrink: 0,
});
