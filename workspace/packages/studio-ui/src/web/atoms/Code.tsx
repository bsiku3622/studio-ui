// Code — inline mono atom. `<code>` element. 주변 텍스트 안에 흐름.
// Kbd 와 형제 — Kbd 는 키캡 (border 있음, fixed height), Code 는 텍스트 인용 (border 없음, 인라인).
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { codeRoot } from "./Code.css";

export type CodeProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style">;

export const Code = ({ children, className, style, ...rest }: CodeProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  return (
    <code className={joinClass(codeRoot, layoutCls, className)} style={style} {...htmlRest}>
      {children}
    </code>
  );
};
