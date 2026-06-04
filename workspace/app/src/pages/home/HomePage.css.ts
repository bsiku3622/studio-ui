import { style } from "@vanilla-extract/css";

import { tokens } from "@studio-baeks/studio-ui";

export const heroSection = style({
  minHeight: "46rem",
  borderBottom: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
});

export const heroGrid = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.2fr) minmax(20rem, 0.8fr)",
  gap: tokens.layout.section.gap,
  alignItems: "end",
  "@media": {
    "screen and (max-width: 920px)": {
      gridTemplateColumns: "1fr",
      alignItems: "start",
    },
  },
});

export const heroCopy = style({
  maxWidth: "54rem",
});

export const heroDeck = style({
  alignSelf: "center",
});

export const fieldPanel = style({
  borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.borderStrong}`,
  borderBottom: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.borderStrong}`,
});

export const fieldRow = style({
  display: "grid",
  gridTemplateColumns: "7rem minmax(0, 1fr) auto",
  gap: tokens.shapes.gap.lg,
  alignItems: "baseline",
  paddingTop: tokens.shapes.padding.md.layout,
  paddingBottom: tokens.shapes.padding.md.layout,
  borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  selectors: {
    "&:first-child": {
      borderTopWidth: 0,
    },
  },
  "@media": {
    "screen and (max-width: 720px)": {
      gridTemplateColumns: "1fr",
      gap: tokens.shapes.gap.xs,
    },
  },
});

export const systemRow = style({
  display: "grid",
  gridTemplateColumns: "3rem minmax(10rem, 15rem) minmax(0, 1fr) auto",
  gap: tokens.shapes.gap.lg,
  alignItems: "center",
  paddingTop: tokens.shapes.padding.lg.layout,
  paddingBottom: tokens.shapes.padding.lg.layout,
  borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  "@media": {
    "screen and (max-width: 860px)": {
      gridTemplateColumns: "1fr",
      alignItems: "start",
      gap: tokens.shapes.gap.sm,
    },
  },
});

export const metricGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.borderStrong}`,
  borderBottom: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.borderStrong}`,
  "@media": {
    "screen and (max-width: 720px)": {
      gridTemplateColumns: "1fr",
    },
  },
});

export const metricCell = style({
  paddingTop: tokens.shapes.padding.lg.layout,
  paddingBottom: tokens.shapes.padding.lg.layout,
  paddingLeft: tokens.shapes.padding.lg.layout,
  paddingRight: tokens.shapes.padding.lg.layout,
  borderLeft: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  selectors: {
    "&:first-child": {
      borderLeftWidth: 0,
    },
  },
  "@media": {
    "screen and (max-width: 720px)": {
      borderLeftWidth: 0,
      borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
      selectors: {
        "&:first-child": {
          borderTopWidth: 0,
        },
      },
    },
  },
});

export const showcaseGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: tokens.shapes.gap.lg,
  "@media": {
    "screen and (max-width: 980px)": {
      gridTemplateColumns: "1fr",
    },
  },
});

export const showcaseCard = style({
  minHeight: "19rem",
});

export const terminalPreview = style({
  border: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.borderStrong}`,
  background: tokens.color.surface.subtle,
});

export const terminalLine = style({
  display: "grid",
  gridTemplateColumns: "4rem minmax(0, 1fr) auto",
  gap: tokens.shapes.gap.sm,
  paddingTop: tokens.shapes.padding.xs.layout,
  paddingBottom: tokens.shapes.padding.xs.layout,
  borderTop: `${tokens.shapes.constants.borderWidth} solid ${tokens.color.semantic.border}`,
  selectors: {
    "&:first-child": {
      borderTopWidth: 0,
    },
  },
});
