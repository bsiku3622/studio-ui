// Label — Marker atom. caption variant 위에 medium weight + fg 색.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, LabelHTMLAttributes, ReactNode } from "react";

import { resolveTextClass } from "../resolvers";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { labelRequiredStar, labelRoot } from "./Label.css";

export type LabelProps = {
  htmlFor?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<
    LabelHTMLAttributes<HTMLLabelElement>,
    "children" | "className" | "style" | "htmlFor"
  >;

export const Label = ({
  htmlFor,
  required,
  children,
  className,
  style,
  ...rest
}: LabelProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  return (
    <label
      htmlFor={htmlFor}
      className={joinClass(resolveTextClass("caption"), labelRoot, layoutCls, className)}
      style={style}
      {...htmlRest}
    >
      {children}
      {required && (
        <span aria-hidden="true" className={labelRequiredStar}>
          *
        </span>
      )}
    </label>
  );
};
