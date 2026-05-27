// Flex resolver — Stack/Inline 의 display-mode prop (align · justify · wrap)
// 합집합 → className 문자열.
//
// 절대 규칙 2 — inline style 로 토큰 값 주입 금지. display-mode 도 className.
// Box-level layout 과 같은 ResponsiveValue 메커니즘 — viewport parity 의 cascading min-width.
//
//   align="center"                                 → "studio-ui-flex-align-center"
//   align={{ mobile: "start", desktop: "center" }} → "studio-ui-flex-align-start studio-ui-flex-desktop-align-center"
//   wrap={true}                                    → "studio-ui-flex-wrap"
//   wrap={false}                                   → "studio-ui-flex-nowrap"
//   wrap={{ mobile: true, desktop: false }}        → "studio-ui-flex-wrap studio-ui-flex-desktop-nowrap"
//
// 클래스 명명 — `studio-ui-flex-{bpPrefix-?}{root}`. layout resolver 와 동일 패턴.

import {
  BREAKPOINT_CLASS_PREFIX,
  eachBreakpoint,
  type Breakpoint,
  type ResponsiveValue,
} from "../tokens/breakpoints";

// ───── value space ───────────────────────────────────────────────────────

// Stack 은 baseline 자리 없음 (column flex 의 cross-axis 는 horizontal — baseline 의미 없음).
// Inline 만 baseline 추가 (text vertical alignment).
export const FLEX_ALIGN_BASE_KEYS = ["start", "center", "end", "stretch"] as const;
export const FLEX_ALIGN_INLINE_KEYS = [
  ...FLEX_ALIGN_BASE_KEYS,
  "baseline",
] as const;
export const FLEX_JUSTIFY_KEYS = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
] as const;

export type FlexAlignBase = (typeof FLEX_ALIGN_BASE_KEYS)[number];
export type FlexAlignInline = (typeof FLEX_ALIGN_INLINE_KEYS)[number];
export type FlexJustify = (typeof FLEX_JUSTIFY_KEYS)[number];

// CSS value 매핑 — flex-maps 와 같은 의미, 이 파일이 css 도 emit 하니 한 자리에 둠.
export const FLEX_ALIGN_CSS: Record<FlexAlignInline, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  baseline: "baseline",
};
export const FLEX_JUSTIFY_CSS: Record<FlexJustify, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
};

// ───── prop 합집합 ────────────────────────────────────────────────────────

export type FlexableProps<Align extends FlexAlignInline = FlexAlignInline> = {
  align?: ResponsiveValue<Align>;
  justify?: ResponsiveValue<FlexJustify>;
  wrap?: ResponsiveValue<boolean>;
};

// ───── resolver helper ───────────────────────────────────────────────────

const bpClass = (bp: Breakpoint, root: string): string =>
  `studio-ui-flex-${BREAKPOINT_CLASS_PREFIX[bp]}${root}`;

const emitValueClass = <T extends string>(
  classes: string[],
  propRoot: string,
  value: ResponsiveValue<T> | undefined,
): void => {
  if (value === undefined) return;
  for (const [bp, v] of eachBreakpoint(value)) {
    classes.push(bpClass(bp, `${propRoot}-${v}`));
  }
};

// boolean wrap — true → "wrap", false → "nowrap". 두 자리 모두 emittable
// (responsive override 위해 false 도 클래스 출력 필요).
const emitWrapClass = (
  classes: string[],
  value: ResponsiveValue<boolean> | undefined,
): void => {
  if (value === undefined) return;
  for (const [bp, v] of eachBreakpoint(value)) {
    classes.push(bpClass(bp, v ? "wrap" : "nowrap"));
  }
};

// ───── resolver ───────────────────────────────────────────────────────────

// baseClass — 컴포넌트 정체성 (display:flex + flex-direction). Stack/Inline 이 자기 자리 전달.
export const resolveFlexClass = (
  props: FlexableProps,
  baseClass: string,
): string => {
  const classes: string[] = [baseClass];
  emitValueClass(classes, "align", props.align);
  emitValueClass(classes, "justify", props.justify);
  emitWrapClass(classes, props.wrap);
  return classes.join(" ");
};

// ───── prop 분리 helper ──────────────────────────────────────────────────

export const FLEXABLE_PROP_KEYS = ["align", "justify", "wrap"] as const satisfies
  readonly (keyof FlexableProps)[];

export const splitFlexProps = <P extends object>(
  props: P,
): [FlexableProps, Omit<P, keyof FlexableProps>] => {
  const flex: FlexableProps = {};
  const rest = { ...props } as Omit<P, keyof FlexableProps> & Partial<FlexableProps>;
  for (const key of FLEXABLE_PROP_KEYS) {
    if (key in rest) {
      (flex as Record<string, unknown>)[key] = rest[key];
      delete (rest as Record<string, unknown>)[key];
    }
  }
  return [flex, rest as Omit<P, keyof FlexableProps>];
};
