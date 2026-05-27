// Foundations registry entries — 토큰 시각화.
// 섹션 제목은 작은 overline (muted) — 인덱스 타일 크롭 시 큰 제목 텍스트가
// 가운데를 차지하지 않고 *형태/스펙* 이 보이게. 내용은 풍성하게.

import { createElement as h } from "react";

import { Box, Inline, Stack, Text, tokens } from "@studio-baeks/studio-ui";
import { SURFACE_COLORS } from "@studio-baeks/studio-ui";

import type { FoundationEntry } from "../types";
import {
  ACCENT_LIST,
  PaletteSwatch,
  SIZES,
  SHADOWS,
  TEXT_VARIANTS,
  Z_TIERS,
} from "./_viz";

const ACCENT_SLOTS = ["s100", "s200", "s400", "s500", "s600", "s700"] as const;

// 작은 섹션 라벨 (큰 h2 대신 — 크롭 시 형태가 주인공).
const sectionLabel = (t: string) =>
  h(Text, { variant: "overline", muted: true }, t);

export const foundationEntries: FoundationEntry[] = [
  {
    kind: "foundation",
    id: "color",
    name: "Color",
    layer: "Foundations",
    blurb: "Semantic · Surface · Accent(8×6 slot) · Status. OKLCH 기반.",
    render: () =>
      h(
        Stack,
        { gap: "xl" },
        h(
          Stack,
          { gap: "md", key: "sem" },
          sectionLabel("Semantic"),
          h(
            Inline,
            { gap: "md", wrap: true },
            h(PaletteSwatch, { color: tokens.color.semantic.bg, label: "bg" }),
            h(PaletteSwatch, { color: tokens.color.semantic.fg, label: "fg" }),
            h(PaletteSwatch, {
              color: tokens.color.semantic.fgMuted,
              label: "fgMuted",
            }),
            h(PaletteSwatch, {
              color: tokens.color.semantic.border,
              label: "border",
            }),
          ),
        ),
        h(
          Stack,
          { gap: "md", key: "surf" },
          sectionLabel("Surface"),
          h(
            Inline,
            { gap: "md", wrap: true },
            ...SURFACE_COLORS.map((s) =>
              h(PaletteSwatch, {
                key: s,
                color: tokens.color.surface[s],
                label: s,
              }),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "md", key: "acc" },
          sectionLabel("Accent palette · 8 × 6 slot"),
          h(
            Stack,
            { gap: "sm" },
            ...ACCENT_LIST.map((accent) =>
              h(
                Inline,
                { key: accent, gap: "sm", align: "center" },
                h(
                  Text,
                  { variant: "caption", weight: "semibold", width: "sm" },
                  accent,
                ),
                ...ACCENT_SLOTS.map((slot) =>
                  h(Box, {
                    key: slot,
                    style: { background: tokens.color.accent[accent][slot] },
                    width: "xs",
                    height: "xs",
                    radius: "sm",
                    clip: true,
                  }),
                ),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "md", key: "stat" },
          sectionLabel("Status"),
          h(
            Inline,
            { gap: "md", wrap: true },
            ...(["error", "warning", "success", "info"] as const).map((st) =>
              h(PaletteSwatch, {
                key: st,
                color: tokens.color.status[st].s500,
                label: st,
              }),
            ),
          ),
        ),
      ),
  },
  {
    kind: "foundation",
    id: "shape",
    name: "Shape",
    layer: "Foundations",
    blurb: "Height · Padding · Radius · Gap · Font · Shadow ladder (xs..xl).",
    render: () => {
      const swatch = (label: string, node: ReturnType<typeof h>) =>
        h(
          Stack,
          { key: label, gap: "xs", align: "center" },
          node,
          h(Text, { variant: "caption", muted: true }, label),
        );
      return h(
        Stack,
        { gap: "xl" },
        h(
          Stack,
          { gap: "sm", key: "h" },
          sectionLabel("Height · interaction"),
          h(
            Inline,
            { gap: "lg", align: "end", wrap: true },
            ...SIZES.map((s) =>
              swatch(
                s,
                h(Box, {
                  color: "primary",
                  variant: "tonal",
                  radius: "sm",
                  style: {
                    width: tokens.shapes.height.md.interaction,
                    height: tokens.shapes.height[s].interaction,
                  },
                }),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "sm", key: "p" },
          sectionLabel("Padding · layout"),
          h(
            Inline,
            { gap: "lg", align: "end", wrap: true },
            ...SIZES.map((s) =>
              swatch(
                s,
                h(Box, {
                  color: "primary",
                  variant: "tonal",
                  radius: "sm",
                  style: {
                    width: tokens.shapes.padding[s].layout,
                    height: tokens.shapes.padding[s].layout,
                  },
                }),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "sm", key: "g" },
          sectionLabel("Gap · 두 면 사이 간격"),
          h(
            Stack,
            { gap: "sm" },
            ...SIZES.map((s) =>
              h(
                Inline,
                { key: s, gap: "sm", align: "center" },
                h(Text, { variant: "caption", muted: true, width: "xs" }, s),
                h(
                  Inline,
                  { gap: s },
                  ...[0, 1, 2, 3].map((i) =>
                    h(Box, {
                      key: i,
                      color: "primary",
                      variant: "tonal",
                      radius: "sm",
                      style: { width: "1.5rem", height: "1.5rem" },
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "sm", key: "f" },
          sectionLabel("Font size · chrome text"),
          h(
            Inline,
            { gap: "lg", align: "baseline", wrap: true },
            ...SIZES.map((s) =>
              swatch(
                s,
                h(
                  Text,
                  { as: "span", style: { fontSize: tokens.shapes.fontSize[s] } },
                  "Ag",
                ),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "sm", key: "r" },
          sectionLabel("Radius · layout"),
          h(
            Inline,
            { gap: "lg", wrap: true },
            ...(["sm", "md", "lg"] as const).map((s) =>
              swatch(
                s,
                h(Box, {
                  color: "primary",
                  variant: "tonal",
                  style: {
                    width: tokens.shapes.height.xl.interaction,
                    height: tokens.shapes.height.xl.interaction,
                    borderRadius: tokens.shapes.radius.layout[s],
                  },
                }),
              ),
            ),
          ),
        ),
        h(
          Stack,
          { gap: "sm", key: "sh" },
          sectionLabel("Shadow"),
          h(
            Inline,
            { gap: "xl", wrap: true },
            ...SHADOWS.map((s) =>
              swatch(
                s,
                h(Box, {
                  color: "elevated",
                  radius: "md",
                  style: {
                    width: tokens.shapes.height.xl.interaction,
                    height: tokens.shapes.height.xl.interaction,
                    boxShadow: tokens.shapes.shadow[s],
                  },
                }),
              ),
            ),
          ),
        ),
      );
    },
  },
  {
    kind: "foundation",
    id: "text",
    name: "Text",
    layer: "Foundations",
    blurb: "8 variant — display · h1~h4 · body · caption · overline.",
    render: () =>
      h(
        Stack,
        { gap: "md" },
        ...TEXT_VARIANTS.map((v) =>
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
  },
  {
    kind: "foundation",
    id: "motion",
    name: "Motion",
    layer: "Foundations",
    blurb: "4 role — press · state · enter · exit. reduced-motion 자동 대응.",
    render: () =>
      h(
        Stack,
        { gap: "lg" },
        ...(["press", "state", "enter", "exit"] as const).map((role) => {
          const dur = tokens.motion[role].duration;
          const ms = parseInt(dur, 10) || 0;
          return h(
            Stack,
            { key: role, gap: "xs" },
            h(
              Inline,
              { gap: "sm", align: "baseline", justify: "between" },
              h(Text, { variant: "overline", muted: true }, role),
              h(
                Text,
                {
                  variant: "caption",
                  muted: true,
                  style: { fontFamily: tokens.font.mono },
                },
                dur,
              ),
            ),
            h(Box, {
              color: "teal",
              variant: "tonal",
              radius: "sm",
              style: { height: "0.625rem", width: `${ms * 1.6}px` },
            }),
          );
        }),
        h(
          Text,
          { variant: "caption", muted: true },
          "duration × easing — 상태 전이는 짧게, 진입은 길게. OS reduced-motion 시 0 에 수렴.",
        ),
      ),
  },
  {
    kind: "foundation",
    id: "z-index",
    name: "Z-index",
    layer: "Foundations",
    blurb: "6 tier — base · raised · sticky · overlay · modal · toast. 10 간격.",
    render: () =>
      h(
        Stack,
        { gap: "md" },
        h(
          Box,
          { style: { position: "relative", height: "13rem" } },
          ...Z_TIERS.map((tier, i) =>
            h(
              Box,
              {
                key: tier,
                color: "elevated",
                radius: "md",
                shadow: "md",
                style: {
                  position: "absolute",
                  top: `${i * 1.5}rem`,
                  left: `${i * 2.6}rem`,
                  width: "12rem",
                  padding: "0.6rem 0.9rem",
                  border: `1px solid ${tokens.color.semantic.border}`,
                },
              },
              h(
                Inline,
                { gap: "md", align: "center", justify: "between" },
                h(Text, { variant: "caption", weight: "semibold" }, tier),
                h(
                  Text,
                  {
                    variant: "caption",
                    muted: true,
                    style: { fontFamily: tokens.font.mono },
                  },
                  `z ${i * 10}`,
                ),
              ),
            ),
          ),
        ),
        h(
          Text,
          { variant: "caption", muted: true },
          "base=0 · raised=10 · sticky=20 · overlay=30 · modal=40 · toast=50.",
        ),
      ),
  },
];
