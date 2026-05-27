import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";
import { markerEllipsis, sizeLadderRules } from "../internal/recipes";

// Tag — non-interactive label. Badge 와 형제:
//   - Badge: xs ladder + radius sm — 메타데이터 indicator (compact, 텍스트 옆 동반).
//   - Tag:   sm ladder + pill radius — 카테고리 label (standalone, presence 있음).
// 색은 resolveColorClassnames 가 클래스로 적용.
export const tagRoot = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.shapes.gap.xs,
  // fontFamily: "inherit",
  fontWeight: 500,
  lineHeight: 1,
  whiteSpace: "nowrap",
  borderWidth: tokens.shapes.constants.borderWidth,
  borderStyle: "solid",
  borderRadius: tokens.shapes.constants.pillRadius,
  flexShrink: 0,
  // 안전망: Tag 는 짧은 라벨이 자기 자리지만, 라벨이 부모 폭을 넘으면 ellipsis.
  ...markerEllipsis,
});

// size ladder 재사용 — Button/Field 와 같은 5단 (sizeLadderRules).
// 단, borderRadius 는 ladder 의 자리 무시하고 pill 로 override.
const pillSize = Object.fromEntries(
  Object.entries(sizeLadderRules).map(([k, rules]) => [
    k,
    { ...rules, borderRadius: tokens.shapes.constants.pillRadius },
  ]),
) as typeof sizeLadderRules;

export const tagSize = styleVariants(pillSize);
