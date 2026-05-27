// Grid resolver — Grid 의 display-mode prop (columns · rows · rowGap · columnGap)
// 합집합 → { className, style } 튜플.
//
// 두 채널 :
//   1. rowGap · columnGap — ShapeSizes ladder. pure className.
//        rowGap="md"                              → "studio-ui-grid-row-gap-md"
//        columnGap={{ tablet: "lg" }}             → "studio-ui-grid-tablet-column-gap-lg"
//   2. columns · rows — `number | string` (사용자 자유 입력, enum 불가능).
//      CSS variable 채널 — inline style 이 viewport 별 var 를 set 하고
//      클래스 (`studio-ui-grid-base`) 가 @media 안에서 fallback chain 으로 읽음.
//        columns={3}                              → style: { --studio-ui-grid-template-cols-mobile: "repeat(3, minmax(0, 1fr))" }
//        columns={{ mobile: 1, desktop: 4 }}      → style 에 mobile + desktop 두 var set.
//      절대 규칙 2 의 "토큰 값 inline 주입 금지" 는 *토큰* 자리 — 사용자 자유 입력은 별도.
//      CSS custom property 자리 (값이 아니라 channel) 만 inline 으로 쓰고, 적용은 @media class.

import type { CSSProperties } from "react";

import type { ShapeSizes } from "../tokens";
import {
  BREAKPOINT_CLASS_PREFIX,
  BREAKPOINTS,
  eachBreakpoint,
  isResponsiveObject,
  type Breakpoint,
  type ResponsiveValue,
} from "../tokens/breakpoints";

// ───── prop 합집합 ────────────────────────────────────────────────────────

export type GridableProps = {
  columns?: ResponsiveValue<number | string>;
  rows?: ResponsiveValue<number | string>;
  rowGap?: ResponsiveValue<ShapeSizes>;
  columnGap?: ResponsiveValue<ShapeSizes>;
};

// ───── helper ────────────────────────────────────────────────────────────

const bpClass = (bp: Breakpoint, root: string): string =>
  `studio-ui-grid-${BREAKPOINT_CLASS_PREFIX[bp]}${root}`;

const emitGapClass = (
  classes: string[],
  propRoot: string,
  value: ResponsiveValue<ShapeSizes> | undefined,
): void => {
  if (value === undefined) return;
  for (const [bp, v] of eachBreakpoint(value)) {
    classes.push(bpClass(bp, `${propRoot}-${v}`));
  }
};

// columns | rows 값 정규화 — number → `repeat(n, minmax(0, 1fr))`, string → 그대로.
const normalizeTemplate = (value: number | string): string =>
  typeof value === "number" ? `repeat(${value}, minmax(0, 1fr))` : value;

// columns/rows 의 CSS custom property 이름.
// mobile/tablet/desktop 별 다른 var 자리. @media class 가 fallback chain 으로 읽음.
const templateVarName = (axis: "cols" | "rows", bp: Breakpoint): string =>
  `--studio-ui-grid-template-${axis}-${bp}`;

const emitTemplateVars = (
  style: Record<string, string>,
  axis: "cols" | "rows",
  value: ResponsiveValue<number | string> | undefined,
): void => {
  if (value === undefined) return;
  if (!isResponsiveObject(value)) {
    style[templateVarName(axis, "mobile")] = normalizeTemplate(value);
    return;
  }
  for (const bp of BREAKPOINTS) {
    const v = value[bp];
    if (v !== undefined) style[templateVarName(axis, bp)] = normalizeTemplate(v);
  }
};

// ───── resolver ───────────────────────────────────────────────────────────

export const resolveGridClass = (
  props: GridableProps,
): { className: string; style: CSSProperties } => {
  const classes: string[] = ["studio-ui-grid"];
  emitGapClass(classes, "row-gap", props.rowGap);
  emitGapClass(classes, "column-gap", props.columnGap);

  const vars: Record<string, string> = {};
  emitTemplateVars(vars, "cols", props.columns);
  emitTemplateVars(vars, "rows", props.rows);

  return {
    className: classes.join(" "),
    style: vars as CSSProperties,
  };
};

// ───── prop 분리 helper ──────────────────────────────────────────────────

export const GRIDABLE_PROP_KEYS = [
  "columns",
  "rows",
  "rowGap",
  "columnGap",
] as const satisfies readonly (keyof GridableProps)[];

export const splitGridProps = <P extends object>(
  props: P,
): [GridableProps, Omit<P, keyof GridableProps>] => {
  const grid: GridableProps = {};
  const rest = { ...props } as Omit<P, keyof GridableProps> & Partial<GridableProps>;
  for (const key of GRIDABLE_PROP_KEYS) {
    if (key in rest) {
      (grid as Record<string, unknown>)[key] = rest[key];
      delete (rest as Record<string, unknown>)[key];
    }
  }
  return [grid, rest as Omit<P, keyof GridableProps>];
};
