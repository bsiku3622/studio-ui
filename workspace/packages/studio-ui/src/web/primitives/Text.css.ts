import { styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Text accent color — `color` prop (AccentColors) 의 backing.
// Link.css.ts 의 linkColor 와 같은 패턴. editorial 정체성에서 거대 display
// 안의 한 fragment (예: 한글 절) 를 accent 로 강조하는 자리.
//
// slot 500 = vivid (cream 위 결정적 한 점). 본문 안 inline 강조가 아니라
// *masthead 강조* 라 Link 의 s700(가독 inline) 보다 진한 500 을 쓴다.
// muted 와 직교 — color 가 지정되면 color 가 이긴다.
export const textColor = styleVariants({
  terracotta: { color: tokens.color.accent.terracotta.s500 },
  rust: { color: tokens.color.accent.rust.s500 },
  mustard: { color: tokens.color.accent.mustard.s500 },
  sage: { color: tokens.color.accent.sage.s500 },
  mauve: { color: tokens.color.accent.mauve.s500 },
  teal: { color: tokens.color.accent.teal.s500 },
  sky: { color: tokens.color.accent.sky.s500 },
  stone: { color: tokens.color.accent.stone.s500 },
  primary: { color: tokens.color.accent.primary.s500 },
});

// weight override — variant 의 기본 weight 위에 얹는 명시 override.
// 절대 규칙 2 — 토큰값(text.weight)은 inline style 이 아닌 className 으로만.
export const textWeight = styleVariants({
  normal: { fontWeight: tokens.text.weight.normal },
  medium: { fontWeight: tokens.text.weight.medium },
  semibold: { fontWeight: tokens.text.weight.semibold },
  bold: { fontWeight: tokens.text.weight.bold },
});
