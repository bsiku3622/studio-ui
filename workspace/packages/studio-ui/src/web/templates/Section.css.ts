import { style, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// Section — Marketing / 잡지 호흡 layout.
// full-bleed bg + 컨테이너 max-width + block padding.
// tall=true 분기는 inline (min-height: 100vh) 로 — Section.tsx 가 직접.

export const sectionBleed = style({
  width: "100%",
});

// container — max-width 가운데 정렬. 잡지 어휘 (한 호흡 폭).
// 값은 docs content max 와 별개 — Marketing 은 더 넓음 (72rem = 1152px).
export const sectionContainer = style({
  maxWidth: tokens.layout.chrome.sectionContainerMaxWidth,
  marginLeft: "auto",
  marginRight: "auto",
  height: "100%",
});

// paddingY — Section template 의 자기 어휘.
// "xl" = 페이지 sub-section 자기 길이. "section" = Marketing 호흡 (96px).
export const sectionPaddingY = styleVariants({
  xl: {
    paddingTop: tokens.shapes.padding.xl.layout,
    paddingBottom: tokens.shapes.padding.xl.layout,
  },
  section: {
    paddingTop: tokens.layout.section.padding,
    paddingBottom: tokens.layout.section.padding,
  },
});

// 좌우 padding — 화면 가장자리와 container 사이 (작은 viewport 대비).
export const sectionPaddingX = style({
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
});

// gap — children 사이. tall=true 면 section, 아니면 xl.
export const sectionGap = styleVariants({
  xl: { gap: tokens.shapes.gap.xl },
  section: { gap: tokens.layout.section.gap },
});

// inner column — flex column 으로 vertical-center 분기.
export const sectionInner = style({
  display: "flex",
  flexDirection: "column",
  height: "100%",
});

export const sectionInnerCenter = style({
  justifyContent: "center",
});
