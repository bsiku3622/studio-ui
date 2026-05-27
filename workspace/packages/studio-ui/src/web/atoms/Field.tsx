// Field — Surface 색을 받는 *유일한* Interactive atom. default size = md.
// LayoutableProps forward — Field 가 flex item 일 때 grow/width 등 자기 자리 결정.

import type { InputHTMLAttributes, Ref } from "react";

import {
  resolveColorClassnames,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { fieldRoot, fieldSize } from "./Field.css";

export type FieldProps = {
  color?: SurfaceColors;
  variant?: Exclude<ColorVariants, "tonal" | "plain">;
  status?: StatusTypes;
  size?: ShapeSizes;
  ref?: Ref<HTMLInputElement>;
} & LayoutableProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "size">;

export const Field = ({
  color = "elevated",
  variant = "outline",
  status = "default",
  size = "md",
  ref,
  className,
  ...rest
}: FieldProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const colorCls = resolveColorClassnames(color, variant, status);
  const layoutCls = resolveLayoutClass(layout);
  return (
    <input
      ref={ref}
      className={joinClass(
        "studio-ui-is-interactive",
        fieldRoot,
        fieldSize[size],
        colorCls,
        layoutCls,
        className,
      )}
      {...htmlRest}
    />
  );
};
