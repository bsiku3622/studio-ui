// Kbd — Marker atom. Atom intrinsic 18px height + 5px paddingX.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, ReactNode } from "react";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { kbdRoot } from "./Kbd.css";

export type KbdProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Kbd = ({ children, className, style, ...layoutRest }: KbdProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <kbd className={joinClass(kbdRoot, layoutCls, className)} style={style}>
      {children}
    </kbd>
  );
};
