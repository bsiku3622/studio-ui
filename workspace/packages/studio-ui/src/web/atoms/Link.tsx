// Link — semantic anchor atom. text variant 는 주변 컨텍스트가 결정 (inline 자리).
// color = AccentColors (default primary). underline: 'hover' (default) | 'always'.
// .is-interactive — hover/focus 가 link 자기 자리.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { AnchorHTMLAttributes, CSSProperties, ReactNode, Ref } from "react";

import type { AccentColors } from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { linkColor, linkRoot, linkUnderline } from "./Link.css";

export type LinkProps = {
  color?: AccentColors;
  underline?: "hover" | "always";
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "style" | "color">;

export const Link = ({
  color = "primary",
  underline = "hover",
  children,
  ref,
  className,
  style,
  ...rest
}: LinkProps) => {
  const [layout, anchorRest] = splitLayoutProps(rest);
  const layoutCls = resolveLayoutClass(layout);
  return (
    <a
      ref={ref}
      className={joinClass(
        "studio-ui-is-interactive",
        linkRoot,
        linkColor[color],
        underline === "always" ? linkUnderline : undefined,
        layoutCls,
        className,
      )}
      style={style}
      {...anchorRest}
    >
      {children}
    </a>
  );
};
