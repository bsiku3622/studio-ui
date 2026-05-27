// Primitives registry entries (5).

import { createElement as h } from "react";

import { Box, Grid, Inline, Stack, Text } from "@studio-baeks/studio-ui";

import type { ComponentEntry } from "./types";

const swatch = (key: string) =>
  h(Box, {
    key,
    color: "primary",
    variant: "solid",
    radius: "sm",
    style: { width: "3rem", height: "3rem" },
  });

export const primitiveEntries: ComponentEntry[] = [
  {
    kind: "component",
    id: "box",
    name: "Box",
    layer: "Primitives",
    component: Box,
    blurb: "모든 색·shape·layout 의 조립 자리. color × variant.",
    baseProps: { padding: "lg", radius: "md", children: "Box", color: "primary" },
    axes: [
      {
        prop: "variant",
        values: (["solid", "tonal", "plain", "outline", "ghost"] as const).map((v) => ({
          value: v,
          label: v,
        })),
      },
      {
        prop: "color",
        values: (["primary", "sage", "stone"] as const).map((c) => ({
          value: c,
          label: c,
        })),
      },
    ],
    controls: [
      {
        prop: "color",
        type: "enum",
        options: (
          ["primary", "terracotta", "sage", "teal", "stone"] as const
        ).map((c) => ({ value: c, label: c })),
        default: "primary",
      },
      {
        prop: "variant",
        type: "enum",
        options: (["solid", "tonal", "plain", "outline", "ghost"] as const).map((v) => ({
          value: v,
          label: v,
        })),
        default: "solid",
      },
    ],
  },
  {
    kind: "component",
    id: "stack",
    name: "Stack",
    layer: "Primitives",
    component: Stack,
    blurb: "세로 flex. gap · align.",
    render: () =>
      h(Stack, { gap: "sm" }, swatch("a"), swatch("b"), swatch("c")),
  },
  {
    kind: "component",
    id: "inline",
    name: "Inline",
    layer: "Primitives",
    component: Inline,
    blurb: "가로 flex. gap · align · wrap.",
    render: () =>
      h(Inline, { gap: "sm" }, swatch("a"), swatch("b"), swatch("c")),
  },
  {
    kind: "component",
    id: "grid",
    name: "Grid",
    layer: "Primitives",
    component: Grid,
    blurb: "CSS grid. columns · rowGap · columnGap.",
    render: () =>
      h(
        Grid,
        { columns: 3, rowGap: "sm", columnGap: "sm" },
        swatch("a"),
        swatch("b"),
        swatch("c"),
        swatch("d"),
        swatch("e"),
        swatch("f"),
      ),
  },
  {
    kind: "component",
    id: "text",
    name: "Text",
    layer: "Primitives",
    component: Text,
    blurb: "모든 typography. variant ⟂ as 태그.",
    // 타일/프리뷰는 변형 램프로 — display(거대) 제외, 작은 variant + 라벨.
    render: () =>
      h(
        Stack,
        { gap: "sm" },
        ...(["h1", "h2", "h3", "h4", "body", "caption"] as const).map((v) =>
          h(
            Stack,
            { key: v, gap: "xs" },
            h(Text, { variant: "overline", muted: true }, v),
            h(
              Text,
              { variant: v, as: "p" },
              "The quick brown fox jumps over the lazy dog",
            ),
          ),
        ),
      ),
    baseProps: { children: "The quick brown fox" },
    axes: [
      {
        prop: "variant",
        values: (
          [
            "display",
            "h1",
            "h2",
            "h3",
            "h4",
            "body",
            "caption",
            "overline",
          ] as const
        ).map((v) => ({ value: v, label: v })),
      },
    ],
    controls: [
      {
        prop: "variant",
        type: "enum",
        options: (
          [
            "display",
            "h1",
            "h2",
            "h3",
            "h4",
            "body",
            "caption",
            "overline",
          ] as const
        ).map((v) => ({ value: v, label: v })),
        default: "body",
      },
      { prop: "muted", type: "boolean", default: false },
    ],
  },
];
