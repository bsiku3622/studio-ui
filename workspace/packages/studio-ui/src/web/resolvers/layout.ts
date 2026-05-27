// Layout resolver — Box-level layout prop 합집합 → className 문자열.
//
// 절대 규칙 2 — inline style 로 토큰 값 주입 금지. 모든 layout 결정도 className.
// 자세히는 layout-system.md § 7.
//
// 모든 Layoutable prop 은 `ResponsiveValue<T>` 받음 (viewport parity, cascading min-width):
//   width="lg"                                 → "studio-ui-layout-width-lg"           (모든 viewport)
//   width={{ tablet: "lg" }}                   → "studio-ui-layout-tablet-width-lg"    (768px+)
//   width={{ mobile: "full", desktop: "lg" }}  → "studio-ui-layout-width-full" + "studio-ui-layout-desktop-width-lg"
//
// 클래스 명명 — `studio-ui-layout-{bpPrefix-?}{root}`. bp 가 root 앞 (Tailwind 스타일).

import type {
  LayoutWidth,
  LayoutHeight,
  LayoutPosition,
  LayoutInsetSize,
  LayoutZIndex,
  LayoutTilt,
  LayoutSelfAlign,
  LayoutScrollAxis,
} from "../tokens/layout";
import {
  BREAKPOINT_CLASS_PREFIX,
  eachBreakpoint,
  type Breakpoint,
  type ResponsiveValue,
} from "../tokens/breakpoints";

// ───── Layout prop 합집합 — Templates 제외 모든 컴포넌트가 forward ────────────

export type LayoutableProps = {
  // 자기 크기
  width?: ResponsiveValue<LayoutWidth>;
  height?: ResponsiveValue<LayoutHeight>;
  minWidth?: ResponsiveValue<LayoutWidth>;
  maxWidth?: ResponsiveValue<LayoutWidth>;
  minHeight?: ResponsiveValue<LayoutHeight>;

  // 자기 자리
  position?: ResponsiveValue<LayoutPosition>;
  inset?: ResponsiveValue<LayoutInsetSize>;
  insetTop?: ResponsiveValue<LayoutInsetSize>;
  insetRight?: ResponsiveValue<LayoutInsetSize>;
  insetBottom?: ResponsiveValue<LayoutInsetSize>;
  insetLeft?: ResponsiveValue<LayoutInsetSize>;
  zIndex?: ResponsiveValue<LayoutZIndex>;

  // 자기 기울기 (회전 transform — position/inset 가족, 데코 배치)
  tilt?: ResponsiveValue<LayoutTilt>;

  // 자기 흐름 (부모 flex/grid 일 때 발현)
  // colSpan — 부모 Grid 에서 차지할 column 수 (1..12). grid 자식 자리.
  colSpan?: ResponsiveValue<number>;
  grow?: ResponsiveValue<boolean>;
  shrink?: ResponsiveValue<boolean>;
  selfAlign?: ResponsiveValue<LayoutSelfAlign>;

  // 자기 container 권한
  clip?: ResponsiveValue<boolean>;
  scroll?: ResponsiveValue<LayoutScrollAxis>;

  // 자기 출현 — 시각 0 점유 + a11y tree 존속 (sr-only).
  srOnly?: ResponsiveValue<boolean>;
};

export const LAYOUTABLE_PROP_KEYS = [
  "width",
  "height",
  "minWidth",
  "maxWidth",
  "minHeight",
  "position",
  "inset",
  "insetTop",
  "insetRight",
  "insetBottom",
  "insetLeft",
  "zIndex",
  "tilt",
  "colSpan",
  "grow",
  "shrink",
  "selfAlign",
  "clip",
  "scroll",
  "srOnly",
] as const satisfies readonly (keyof LayoutableProps)[];

// ───── resolver helper ────────────────────────────────────────────────────

// `studio-ui-layout-{bpPrefix-?}{root}` 의 자리. bp 가 root 앞.
const bpClass = (bp: Breakpoint, root: string): string =>
  `studio-ui-layout-${BREAKPOINT_CLASS_PREFIX[bp]}${root}`;

// 값 prop 의 className emit — `studio-ui-layout-{?bp-}{propRoot}-{value}`.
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

// boolean prop — true 일 때만 emit. `studio-ui-layout-{?bp-}{classRoot}`.
const emitBoolClass = (
  classes: string[],
  classRoot: string,
  value: ResponsiveValue<boolean> | undefined,
  emitWhen: boolean = true,
): void => {
  if (value === undefined) return;
  for (const [bp, v] of eachBreakpoint(value)) {
    if (v === emitWhen) classes.push(bpClass(bp, classRoot));
  }
};

// ───── resolver ───────────────────────────────────────────────────────────

export const resolveLayoutClass = (props: LayoutableProps): string => {
  const classes: string[] = [];

  // 자기 크기
  emitValueClass(classes, "width", props.width);
  emitValueClass(classes, "height", props.height);
  emitValueClass(classes, "min-width", props.minWidth);
  emitValueClass(classes, "max-width", props.maxWidth);
  emitValueClass(classes, "min-height", props.minHeight);

  // 자기 자리
  emitValueClass(classes, "position", props.position);
  emitValueClass(classes, "inset", props.inset);
  emitValueClass(classes, "inset-top", props.insetTop);
  emitValueClass(classes, "inset-right", props.insetRight);
  emitValueClass(classes, "inset-bottom", props.insetBottom);
  emitValueClass(classes, "inset-left", props.insetLeft);
  emitValueClass(classes, "z", props.zIndex);

  // 자기 기울기
  emitValueClass(classes, "tilt", props.tilt);

  // 자기 흐름
  if (props.colSpan !== undefined) {
    for (const [bp, v] of eachBreakpoint(props.colSpan)) {
      classes.push(bpClass(bp, `col-span-${v}`));
    }
  }
  emitBoolClass(classes, "grow", props.grow, true);
  emitBoolClass(classes, "no-shrink", props.shrink, false);
  emitValueClass(classes, "self-align", props.selfAlign);

  // 자기 container
  emitBoolClass(classes, "clip", props.clip, true);
  if (props.scroll !== undefined) {
    for (const [bp, v] of eachBreakpoint(props.scroll)) {
      if (v !== "none") classes.push(bpClass(bp, `scroll-${v}`));
    }
  }

  // 자기 출현
  emitBoolClass(classes, "sr-only", props.srOnly, true);

  return classes.join(" ");
};

// ───── prop 분리 helper — components 가 LayoutableProps 만 resolver 에 넘길 때 ──

export const splitLayoutProps = <P extends object>(
  props: P,
): [LayoutableProps, Omit<P, keyof LayoutableProps>] => {
  const layout: LayoutableProps = {};
  const rest = { ...props } as Omit<P, keyof LayoutableProps> & Partial<LayoutableProps>;
  for (const key of LAYOUTABLE_PROP_KEYS) {
    if (key in rest) {
      (layout as Record<string, unknown>)[key] = rest[key];
      delete (rest as Record<string, unknown>)[key];
    }
  }
  return [layout, rest as Omit<P, keyof LayoutableProps>];
};
