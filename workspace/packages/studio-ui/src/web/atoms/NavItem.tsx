// NavItem — navigation item. 두 variant:
//   - sidebar (default): 한 row 의 자기 자리. block, width 100%, active = primary tonal bg
//   - inline: 가로 nav 의 자기 자리 (Navbar 등). content width, bg 없음, active = primary 색만
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { ButtonHTMLAttributes, CSSProperties, ReactNode, Ref } from "react";

import { resolveColorClassnames, resolveInteractionClass } from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import {
  navItemActive,
  navItemIcon,
  navItemInline,
  navItemInlineActive,
  navItemLabel,
  navItemRoot,
  navItemTrailing,
} from "./NavItem.css";

export type NavItemVariant = "sidebar" | "inline";

export type NavItemProps = {
  variant?: NavItemVariant;
  active?: boolean;
  icon?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "style"
  >;

export const NavItem = ({
  variant = "sidebar",
  active = false,
  icon,
  trailing,
  disabled,
  type = "button",
  ref,
  children,
  className,
  style,
  ...rest
}: NavItemProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const interactionCls = resolveInteractionClass({ disabled });
  const layoutCls = resolveLayoutClass(layout);
  const isInline = variant === "inline";
  // sidebar 색은 resolveColorClassnames 소유 (inline 은 css.ts 가 직접 — typographic).
  const colorCls = isInline
    ? undefined
    : active
      ? resolveColorClassnames("primary", "plain")
      : resolveColorClassnames("canvas", "ghost");
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-current={active ? "page" : undefined}
      className={joinClass(
        "studio-ui-is-interactive",
        isInline ? navItemInline : navItemRoot,
        active
          ? isInline
            ? navItemInlineActive
            : navItemActive
          : undefined,
        colorCls,
        interactionCls,
        layoutCls,
        className,
      )}
      style={style}
      {...htmlRest}
    >
      {icon && (
        <span aria-hidden="true" className={navItemIcon}>
          {icon}
        </span>
      )}
      <span className={navItemLabel}>{children}</span>
      {trailing && <span className={navItemTrailing}>{trailing}</span>}
    </button>
  );
};
