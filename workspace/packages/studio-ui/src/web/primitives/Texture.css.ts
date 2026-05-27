import { styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Surface texture — Shape facet (radius·shadow 가족). 배경 패턴.
// ink = semantic.border · stroke = borderWidth · period = textureCell.
// 색·치수 전부 토큰 — 소비자는 Box texture prop 만.

const ink = tokens.color.semantic.border;
const bw = tokens.shapes.constants.borderWidth;
const cell = tokens.shapes.constants.textureCell;

export const textureVariant = styleVariants({
  dots: {
    backgroundImage: `radial-gradient(${ink} ${bw}, transparent ${bw})`,
    backgroundSize: `${cell} ${cell}`,
  },
  grid: {
    backgroundImage: `linear-gradient(${ink} ${bw}, transparent ${bw}), linear-gradient(90deg, ${ink} ${bw}, transparent ${bw})`,
    backgroundSize: `${cell} ${cell}`,
  },
  lines: {
    backgroundImage: `linear-gradient(${ink} ${bw}, transparent ${bw})`,
    backgroundSize: `100% ${cell}`,
  },
});
