// Explorer registry — 공유 axis/control preset + colorComponent 팩토리.
// 색·variant·status·size 를 가진 흔한 컴포넌트는 한 줄로 entry 화.

import type { ComponentType } from "react";

import type { AxisSpec, ComponentEntry, ControlSpec, Layer } from "./types";

const mk = (vals: readonly string[]) =>
  vals.map((v) => ({ value: v, label: v }));

// ── axis preset — studio-ui 타입과 일치 ──
export const COLOR_AXIS: AxisSpec = {
  prop: "color",
  values: mk([
    "primary",
    "terracotta",
    "rust",
    "mustard",
    "sage",
    "mauve",
    "teal",
    "sky",
    "stone",
  ]),
};
export const VARIANT_AXIS: AxisSpec = {
  prop: "variant",
  values: mk(["solid", "tonal", "plain", "outline", "ghost"]),
};
export const STATUS_AXIS: AxisSpec = {
  prop: "status",
  values: mk(["default", "error", "warning", "success", "info"]),
};
export const SIZE_AXIS: AxisSpec = {
  prop: "size",
  values: mk(["xs", "sm", "md", "lg", "xl"]),
};

// ── control preset — axis 값을 enum 컨트롤로 ──
export const colorControl = (def = "primary"): ControlSpec => ({
  prop: "color",
  type: "enum",
  options: COLOR_AXIS.values,
  default: def,
});
export const variantControl = (def = "solid"): ControlSpec => ({
  prop: "variant",
  type: "enum",
  options: VARIANT_AXIS.values,
  default: def,
});
export const statusControl = (): ControlSpec => ({
  prop: "status",
  type: "enum",
  options: STATUS_AXIS.values,
  default: "default",
});
export const sizeControl = (def = "md"): ControlSpec => ({
  prop: "size",
  type: "enum",
  options: SIZE_AXIS.values,
  default: def,
});
export const disabledControl = (): ControlSpec => ({
  prop: "disabled",
  type: "boolean",
  default: false,
});
export const textControl = (
  prop: string,
  def = "",
  label?: string,
): ControlSpec => ({ prop, type: "text", label, default: def });
export const numberControl = (
  prop: string,
  cfg: { min?: number; max?: number; step?: number; default?: number } = {},
  label?: string,
): ControlSpec => ({ prop, type: "number", label, ...cfg });

// ── colorComponent 팩토리 — color × variant 를 가진 흔한 컴포넌트 ──
// 기본 컨트롤: color · variant · size · disabled (+ children 텍스트). status 는
// 지원 컴포넌트만 extraControls 로. size 는 이 시스템 거의 공통이라 기본 포함.
export const colorComponent = (cfg: {
  id: string;
  name: string;
  layer: Layer;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: ComponentType<any>;
  blurb?: string;
  children?: string;
  // size 컨트롤 제외 (size prop 없는 컴포넌트).
  noSize?: boolean;
  extraAxes?: AxisSpec[];
  extraControls?: ControlSpec[];
}): ComponentEntry => ({
  kind: "component",
  id: cfg.id,
  name: cfg.name,
  layer: cfg.layer,
  component: cfg.component,
  blurb: cfg.blurb,
  axes: [COLOR_AXIS, VARIANT_AXIS, ...(cfg.extraAxes ?? [])],
  controls: [
    colorControl(),
    variantControl(),
    ...(cfg.noSize ? [] : [sizeControl()]),
    disabledControl(),
    ...(cfg.children !== undefined
      ? [textControl("children", cfg.children, "label")]
      : []),
    ...(cfg.extraControls ?? []),
  ],
  baseProps: cfg.children !== undefined ? { children: cfg.children } : undefined,
  codeChildren: cfg.children,
});
