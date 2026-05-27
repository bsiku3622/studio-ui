import { style } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Code (inline) — `<code>` atom. mono + 주변 fontSize 상속 + surface.subtle 배경.
// kbdPaddingX 재사용 (5px), radius xs. Kbd 와 형제 — Kbd 는 키캡 (border 있음, 18px height),
// Code 는 텍스트 인용 (border 없음, 행에 흐름).
export const codeRoot = style({
  display: "inline",
  fontFamily: tokens.font.mono,
  fontSize: "0.9em", // 주변 텍스트 대비 살짝 작게 (visual balance).
  background: tokens.color.surface.subtle,
  color: tokens.color.semantic.fg,
  borderRadius: tokens.shapes.radius.interaction,
  paddingLeft: tokens.shapes.atom.kbdPaddingX,
  paddingRight: tokens.shapes.atom.kbdPaddingX,
  paddingTop: "0.125em",
  paddingBottom: "0.125em",
});
