// Shape · Text · Layout CSS emit — VALUES 에서 자동 derive.
//
// 같은 VALUES 를 tokens.ts 가 var() reference 객체로 wrapping. theme.css.ts 가
// CSS var :root emit + helper class emit. *한 곳에서 이름·값* 이 결정됨.
//
// 출력 (개념):
//   :root {
//     --studio-ui-shape-height-md-interaction: 2rem;       /* 32px (Button) */
//     --studio-ui-shape-height-md-layout: 12rem;           /* 192px (Card) */
//     --studio-ui-shape-padding-md-interaction: 0.75rem;   /* 12px (chrome X) */
//     --studio-ui-shape-padding-md-layout: 1rem;           /* 16px (block) */
//     --studio-ui-shape-radius-md: 0.375rem;               /* 6px (flat) */
//     --studio-ui-shape-gap-md: 1rem;
//     ... (전 shape · shadow · constants · atom · avatar · dot)
//     --studio-ui-layout-width-full: 100%;                 /* intent */
//     --studio-ui-layout-z-overlay: 30;
//     --studio-ui-layout-section-padding: 6rem;
//     ... (전 layout intent · z · chrome · section · text)
//   }
//
//   /* shape override classes — Box `padding="md"` 가 부착.
//      class 이름은 5 단 단순 (`-md`), 내부 var 만 intent 결정 (Box 는 layout primitive). */
//   .studio-ui-shape-padding-md   { padding: var(--studio-ui-shape-padding-md-layout); }
//   .studio-ui-shape-padding-x-md { padding-inline: var(--studio-ui-shape-padding-md-interaction); }
//   .studio-ui-shape-radius-md    { border-radius: var(--studio-ui-shape-radius-md); }
//   ...
//
//   /* layout classes — Box `width="md"` · `position="fixed"` · `clip` 등이 부착 */
//   .studio-ui-layout-width-md       { width: var(--studio-ui-shape-width-md-layout); }   /* ladder → shape */
//   .studio-ui-layout-width-full     { width: var(--studio-ui-layout-width-full); }       /* intent → layout */
//   .studio-ui-layout-position-fixed { position: fixed; }
//   .studio-ui-layout-clip           { overflow: hidden; }

import { globalStyle } from "@vanilla-extract/css";

import {
  SHAPE_VALUES,
  SHADOW_VALUES,
  SHAPE_CONSTANTS,
  ATOM_INTRINSIC,
  SHAPE_SIZES,
  RADIUS_LAYOUT_SIZES,
  SHADOW_LEVELS,
} from "../tokens/shapes";
import {
  TEXT_VARIANT_BASE,
  TEXT_VARIANT_RESPONSIVE,
  TEXT_WEIGHT,
  TEXT_TRACKING,
  TEXT_VARIANTS,
  TEXT_TRANSFORM,
  TEXT_DEFAULT_FG,
  TEXT_DISPLAY_FONT_VARIANTS,
  TEXT_MONO_FONT_VARIANTS,
} from "../tokens/text";
import {
  LAYOUT_WIDTH_INTENTS,
  LAYOUT_HEIGHT_INTENTS,
  LAYOUT_Z_TIERS,
  LAYOUT_CHROME,
  LAYOUT_SECTION,
  LAYOUT_POSITION_KEYS,
  LAYOUT_INSET_KEYS,
  LAYOUT_Z_TIER_KEYS,
  LAYOUT_TILT_KEYS,
  LAYOUT_TILT_DEGREES,
  LAYOUT_SIZE_INTENT_KEYS,
  LAYOUT_LADDER_SIZES,
  LAYOUT_SELF_ALIGN_KEYS,
} from "../tokens/layout";
import { BREAKPOINT_MIN_WIDTH, type Breakpoint } from "../tokens/breakpoints";
import {
  FLEX_ALIGN_INLINE_KEYS,
  FLEX_JUSTIFY_KEYS,
  FLEX_ALIGN_CSS,
  FLEX_JUSTIFY_CSS,
} from "../resolvers/flex";
import { walkValues, pathToCssVar } from "../../core";
import type { StyleRule } from "@vanilla-extract/css";

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 1 — :root 모든 shape · text · layout CSS var 일괄 emit                │
// ╰───────────────────────────────────────────────────────────────────────────╯

const rootVars: Record<string, string> = {};

// shape ladder per axis — walkValues 가 자기 트리 모양 따라 var 이름 생성.
//   intent split axis (height · width · padding): --shape-{axis}-{size}-{intent}
//   flat axis (gap · radius · fontSize · icon):   --shape-{axis}-{size}
for (const key of ["height", "width", "padding", "gap", "radius", "fontSize", "dot"] as const) {
  walkValues(SHAPE_VALUES[key], ["shape", key], (path, value) => {
    rootVars[pathToCssVar(path)] = value;
  });
}

// shadow ladder
walkValues(SHADOW_VALUES, ["shape", "shadow"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// shape constants — borderWidth · focusRingWidth · iconStrokeWidth · pillRadius · overlayBlur
walkValues(SHAPE_CONSTANTS, ["shape"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// atom intrinsic — Switch · Kbd · ProgressBar · Badge · Radio dot · Spinner border
walkValues(ATOM_INTRINSIC, ["atom"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// layout — width/height intent (keyword). screen 만 axis 별 값 다름.
// 절대값 ladder 는 shape (shapes.width · shapes.height.X.layout) 자리.
walkValues(LAYOUT_WIDTH_INTENTS, ["layout", "width"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});
walkValues(LAYOUT_HEIGHT_INTENTS, ["layout", "height"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// layout — zIndex tier
walkValues(LAYOUT_Z_TIERS, ["layout", "z"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// layout chrome — sidebar / appShellHeader / modal
walkValues(LAYOUT_CHROME, ["layout"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// layout section — Marketing 호흡 (Section template 전용)
walkValues(LAYOUT_SECTION, ["layout", "section"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// text variant base — variant × {size, weight, lineHeight, tracking}
walkValues(TEXT_VARIANT_BASE, ["text", "variant"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// text weight 축 — fontWeight (Text 의 weight prop)
walkValues(TEXT_WEIGHT, ["text", "weight"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

// text tracking 축 — chrome 라벨 letterSpacing (variant tracking 과 직교)
walkValues(TEXT_TRACKING, ["text", "tracking"], (path, value) => {
  rootVars[pathToCssVar(path)] = value;
});

globalStyle(":root", { vars: rootVars });

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 2 — Shape override ladder classes                                    │
// │   Box `padding="md"` 등이 부착. var set 안 함 (이미 :root 에 있음).      │
// ╰───────────────────────────────────────────────────────────────────────────╯

// Override classes — Box `padding="md"` / `paddingX="md"` / `radius="md"` 등의 backing.
// 클래스명은 Box prop API 와 1:1 매핑이라 그대로 유지 (`-padding-x-`, `-radius-`).
// 내부 var 가 intent 결정:
//   - padding (uniform)         → padding.{size}.layout    (Box 는 layout primitive)
//   - padding-x / padding-y     → padding.{size}.interaction (interactive 가로/세로 자리)
//   - radius                    → radius.layout.{size}     (Box 는 layout primitive)
//   - gap                       → gap.{size}               (flat)
// 컴포넌트가 *interaction* 자리를 원하면 css.ts 에서 직접 var 참조 (override class 안 씀).
for (const size of SHAPE_SIZES) {
  globalStyle(`.studio-ui-shape-padding-${size}`, {
    padding: `var(--studio-ui-shape-padding-${size}-layout)`,
  });
  globalStyle(`.studio-ui-shape-padding-x-${size}`, {
    paddingLeft: `var(--studio-ui-shape-padding-${size}-interaction)`,
    paddingRight: `var(--studio-ui-shape-padding-${size}-interaction)`,
  });
  globalStyle(`.studio-ui-shape-padding-y-${size}`, {
    paddingTop: `var(--studio-ui-shape-padding-${size}-interaction)`,
    paddingBottom: `var(--studio-ui-shape-padding-${size}-interaction)`,
  });
  globalStyle(`.studio-ui-shape-gap-${size}`, {
    gap: `var(--studio-ui-shape-gap-${size})`,
  });
  // measure — prose 줄길이 (Box measure prop). max-width 만 — 폭은 부모가 정함.
  globalStyle(`.studio-ui-shape-measure-${size}`, {
    maxWidth: `var(--studio-ui-shape-measure-${size})`,
  });
}

// radius — Box `radius` prop 의 backing. Box 는 layout primitive 라 layout 3 단.
// interactive 컴포넌트는 css.ts 에서 var(--studio-ui-shape-radius-interaction) 직접 참조.
for (const size of RADIUS_LAYOUT_SIZES) {
  globalStyle(`.studio-ui-shape-radius-${size}`, {
    borderRadius: `var(--studio-ui-shape-radius-layout-${size})`,
  });
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 3 — Shadow classes                                                   │
// ╰───────────────────────────────────────────────────────────────────────────╯

for (const level of SHADOW_LEVELS) {
  globalStyle(`.studio-ui-shape-shadow-${level}`, {
    boxShadow: `var(--studio-ui-shape-shadow-${level})`,
  });
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 4 — Text variant classes (default color 포함)                        │
// ╰───────────────────────────────────────────────────────────────────────────╯

const SEMANTIC_FG_MAP = {
  fg: "var(--studio-ui-semantic-fg)",
  fgMuted: "var(--studio-ui-semantic-fg-muted)",
} as const;

// variant base class — var 참조는 `text-variant-{name}-{field}`.
for (const variant of TEXT_VARIANTS) {
  globalStyle(`.studio-ui-text-${variant}`, {
    fontSize: `var(--studio-ui-text-variant-${variant}-size)`,
    fontWeight: `var(--studio-ui-text-variant-${variant}-weight)`,
    lineHeight: `var(--studio-ui-text-variant-${variant}-line-height)`,
    letterSpacing: `var(--studio-ui-text-variant-${variant}-tracking)`,
    color: SEMANTIC_FG_MAP[TEXT_DEFAULT_FG[variant]],
    // editorial face — display 만. technical face — overline 만. 나머지는
    // body global 의 font.sans 상속.
    ...(TEXT_DISPLAY_FONT_VARIANTS.has(variant)
      ? { fontFamily: "var(--studio-ui-font-display)" }
      : TEXT_MONO_FONT_VARIANTS.has(variant)
        ? { fontFamily: "var(--studio-ui-font-mono)" }
        : {}),
    ...(TEXT_TRANSFORM[variant]
      ? { textTransform: TEXT_TRANSFORM[variant] as "uppercase" }
      : {}),
  });
}

// color modifier — variant 의 default 색을 fg-muted 로 override (cream2 의 .muted)
globalStyle(".studio-ui-text-muted", {
  color: "var(--studio-ui-semantic-fg-muted)",
});

// variant viewport override — VARIANT_RESPONSIVE 의 자리만 @media block 으로 emit.
// VARIANT_BASE 가 mobile (base), 여기서 tablet/desktop 의 *바뀌는 field 만* override.
// 예: body 는 mobile 14px (touchable) → tablet+ 13px (cream/editorial 정체성).
const TEXT_FIELD_CSS = {
  size: "fontSize",
  weight: "fontWeight",
  lineHeight: "lineHeight",
  tracking: "letterSpacing",
} as const;

for (const [variant, byBreakpoint] of Object.entries(TEXT_VARIANT_RESPONSIVE)) {
  for (const [bp, fields] of Object.entries(byBreakpoint)) {
    const minWidth = BREAKPOINT_MIN_WIDTH[bp as "tablet" | "desktop"];
    const rule: StyleRule = {};
    for (const [field, value] of Object.entries(fields)) {
      rule[TEXT_FIELD_CSS[field as keyof typeof TEXT_FIELD_CSS]] = value;
    }
    globalStyle(`.studio-ui-text-${variant}`, {
      "@media": { [`screen and (min-width: ${minWidth})`]: rule },
    });
  }
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 5 — Layout 클래스 emit                                                │
// │   width/height (intent + ladder) · minWidth/maxWidth/minHeight ·          │
// │   position · inset (+ 4 단변) · zIndex · grow/shrink/selfAlign ·          │
// │   clip · scroll · srOnly                                                  │
// │                                                                            │
// │   각 룰은 mobile (base, no @media) · tablet (min-width: 768px) ·          │
// │   desktop (min-width: 1280px) 3 변이로 emit. 클래스 이름은                │
// │   `studio-ui-layout-{?bp-}{root}` (bp 가 root 앞).                        │
// │                                                                            │
// │   width/height 의 *ladder 자리* (xs..xl) 는 shape (shapes.width ·        │
// │   shapes.height.X.layout) var 를 참조. *intent 자리* (full/auto/...) 는  │
// │   layout var 를 참조. 클래스 이름은 같은 namespace 라 외부 API 동일.    │
// ╰───────────────────────────────────────────────────────────────────────────╯

// 한 룰의 mobile/tablet/desktop 3 자리를 자동 emit. 클래스 이름의 root 만 받음.
const layoutRule = (root: string, rule: StyleRule): void => {
  globalStyle(`.studio-ui-layout-${root}`, rule);
  globalStyle(`.studio-ui-layout-tablet-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.tablet})`]: rule },
  });
  globalStyle(`.studio-ui-layout-desktop-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.desktop})`]: rule },
  });
};

// width / height — 두 자리 (intent + ladder) 가 같은 namespace 사용.
// intent 자리는 layout var, ladder 자리는 shape var.

// intent (full · auto · fit · min · max · screen) — layout var
for (const key of LAYOUT_SIZE_INTENT_KEYS) {
  layoutRule(`width-${key}`, { width: `var(--studio-ui-layout-width-${key})` });
  layoutRule(`min-width-${key}`, { minWidth: `var(--studio-ui-layout-width-${key})` });
  layoutRule(`max-width-${key}`, { maxWidth: `var(--studio-ui-layout-width-${key})` });
  layoutRule(`height-${key}`, { height: `var(--studio-ui-layout-height-${key})` });
  layoutRule(`min-height-${key}`, { minHeight: `var(--studio-ui-layout-height-${key})` });
}

// ladder (xs..xl) — shape var. width 는 layout intent 만 (interaction width 시스템에 없음).
for (const key of LAYOUT_LADDER_SIZES) {
  layoutRule(`width-${key}`, { width: `var(--studio-ui-shape-width-${key}-layout)` });
  layoutRule(`min-width-${key}`, { minWidth: `var(--studio-ui-shape-width-${key}-layout)` });
  layoutRule(`max-width-${key}`, { maxWidth: `var(--studio-ui-shape-width-${key}-layout)` });
  layoutRule(`height-${key}`, { height: `var(--studio-ui-shape-height-${key}-layout)` });
  layoutRule(`min-height-${key}`, { minHeight: `var(--studio-ui-shape-height-${key}-layout)` });
}

// "0" literal — flex item ellipsis 안전망 자리 (min-width/height: 0)
layoutRule("width-0", { width: "0" });
layoutRule("height-0", { height: "0" });
layoutRule("min-width-0", { minWidth: "0" });
layoutRule("max-width-0", { maxWidth: "0" });
layoutRule("min-height-0", { minHeight: "0" });

// position — value 가 keyword 자체 (var 불필요)
for (const pos of LAYOUT_POSITION_KEYS) {
  layoutRule(`position-${pos}`, { position: pos });
}

// inset — 4 단변 + 합본. shape.padding.{size}.layout 값 재사용 (+ "0")
const insetValue = (key: (typeof LAYOUT_INSET_KEYS)[number]): string =>
  key === "0" ? "0" : `var(--studio-ui-shape-padding-${key}-layout)`;

for (const key of LAYOUT_INSET_KEYS) {
  const v = insetValue(key);
  layoutRule(`inset-${key}`, { top: v, right: v, bottom: v, left: v });
  layoutRule(`inset-top-${key}`, { top: v });
  layoutRule(`inset-right-${key}`, { right: v });
  layoutRule(`inset-bottom-${key}`, { bottom: v });
  layoutRule(`inset-left-${key}`, { left: v });
}

// zIndex tier
for (const tier of LAYOUT_Z_TIER_KEYS) {
  layoutRule(`z-${tier}`, { zIndex: `var(--studio-ui-layout-z-${tier})` });
}

// tilt — 자기 기울기 (회전 transform). position keyword 처럼 var 없이
// degree literal 직접 (단일 출처 = LAYOUT_TILT_DEGREES). 부호 key → 클래스
// root 가 `tilt--md` (이중 하이픈, 유효).
for (const key of LAYOUT_TILT_KEYS) {
  layoutRule(`tilt-${key}`, { transform: `rotate(${LAYOUT_TILT_DEGREES[key]})` });
}

// colSpan — 부모 Grid 에서 차지할 column 수 (1..12). grid 자식 자리.
for (let n = 1; n <= 12; n += 1) {
  layoutRule(`col-span-${n}`, { gridColumn: `span ${n}` });
}

// grow / shrink — boolean
layoutRule("grow", { flex: "1 1 0%" });
layoutRule("no-shrink", { flexShrink: 0 });

// selfAlign — align-self
const SELF_ALIGN_MAP: Record<(typeof LAYOUT_SELF_ALIGN_KEYS)[number], string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
};
for (const key of LAYOUT_SELF_ALIGN_KEYS) {
  layoutRule(`self-align-${key}`, { alignSelf: SELF_ALIGN_MAP[key] });
}

// clip — overflow: hidden
layoutRule("clip", { overflow: "hidden" });

// scroll — axis 별. overscroll-behavior: contain 을 기본 동봉 —
// 끝에서 부모로 스크롤 체이닝(바운스 중첩)이 전파되지 않게 한다.
layoutRule("scroll-y", { overflowY: "auto", overscrollBehaviorY: "contain" });
layoutRule("scroll-x", { overflowX: "auto", overscrollBehaviorX: "contain" });
layoutRule("scroll-both", { overflow: "auto", overscrollBehavior: "contain" });

// srOnly — 자기 출현. 시각 0 점유 + a11y tree 존속 (sr-only 표준 recipe).
layoutRule("sr-only", {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
});

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 6 — Flex display-mode classes (Stack · Inline 의 align/justify/wrap) │
// │   클래스 이름 — `studio-ui-flex-{?bp-}{root}`. layoutRule 와 동일 패턴.   │
// │   base — `.studio-ui-stack` (column) · `.studio-ui-inline` (row).         │
// ╰───────────────────────────────────────────────────────────────────────────╯

globalStyle(".studio-ui-stack", {
  display: "flex",
  flexDirection: "column",
});
globalStyle(".studio-ui-inline", {
  display: "flex",
  flexDirection: "row",
});

const flexRule = (root: string, rule: StyleRule): void => {
  globalStyle(`.studio-ui-flex-${root}`, rule);
  globalStyle(`.studio-ui-flex-tablet-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.tablet})`]: rule },
  });
  globalStyle(`.studio-ui-flex-desktop-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.desktop})`]: rule },
  });
};

for (const key of FLEX_ALIGN_INLINE_KEYS) {
  flexRule(`align-${key}`, { alignItems: FLEX_ALIGN_CSS[key] });
}
for (const key of FLEX_JUSTIFY_KEYS) {
  flexRule(`justify-${key}`, { justifyContent: FLEX_JUSTIFY_CSS[key] });
}
flexRule("wrap", { flexWrap: "wrap" });
flexRule("nowrap", { flexWrap: "nowrap" });

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 7 — Grid display-mode classes (Grid 의 columns/rows/rowGap/columnGap)│
// │   base — `.studio-ui-grid` { display: grid; grid-template-* : var(...) }   │
// │   columns/rows 는 inline style 의 CSS custom property 채널 (사용자 자유   │
// │   입력은 enum 불가). mobile/tablet/desktop 각각 var 자리 + @media fallback│
// │   chain 으로 cascading. 클래스 이름은 `studio-ui-grid-{?bp-}{root}`.      │
// ╰───────────────────────────────────────────────────────────────────────────╯

// `var(--studio-ui-grid-template-cols-{bp})` chain — desktop 이 tablet/mobile 로 fallback,
// tablet 이 mobile 로 fallback. CSS 의 cascading min-width 메커니즘과 동일 의도.
const colsVar = (chain: readonly Breakpoint[]): string => {
  // chain: ["mobile"] → var(--...-mobile)
  // chain: ["tablet","mobile"] → var(--...-tablet, var(--...-mobile))
  let expr = `var(--studio-ui-grid-template-cols-${chain[chain.length - 1]})`;
  for (let i = chain.length - 2; i >= 0; i--) {
    expr = `var(--studio-ui-grid-template-cols-${chain[i]}, ${expr})`;
  }
  return expr;
};
const rowsVar = (chain: readonly Breakpoint[]): string => {
  let expr = `var(--studio-ui-grid-template-rows-${chain[chain.length - 1]})`;
  for (let i = chain.length - 2; i >= 0; i--) {
    expr = `var(--studio-ui-grid-template-rows-${chain[i]}, ${expr})`;
  }
  return expr;
};

globalStyle(".studio-ui-grid", {
  display: "grid",
  gridTemplateColumns: colsVar(["mobile"]),
  gridTemplateRows: rowsVar(["mobile"]),
  "@media": {
    [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.tablet})`]: {
      gridTemplateColumns: colsVar(["tablet", "mobile"]),
      gridTemplateRows: rowsVar(["tablet", "mobile"]),
    },
    [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.desktop})`]: {
      gridTemplateColumns: colsVar(["desktop", "tablet", "mobile"]),
      gridTemplateRows: rowsVar(["desktop", "tablet", "mobile"]),
    },
  },
});

// rowGap / columnGap — Shape gap ladder 값 (var) 을 viewport 별로 적용.
const gridRule = (root: string, rule: StyleRule): void => {
  globalStyle(`.studio-ui-grid-${root}`, rule);
  globalStyle(`.studio-ui-grid-tablet-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.tablet})`]: rule },
  });
  globalStyle(`.studio-ui-grid-desktop-${root}`, {
    "@media": { [`screen and (min-width: ${BREAKPOINT_MIN_WIDTH.desktop})`]: rule },
  });
};

for (const size of SHAPE_SIZES) {
  gridRule(`row-gap-${size}`, { rowGap: `var(--studio-ui-shape-gap-${size})` });
  gridRule(`column-gap-${size}`, { columnGap: `var(--studio-ui-shape-gap-${size})` });
}
