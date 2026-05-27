// Menu + MenuItem — vertical list of actions.
// NavItem 과 형제: NavItem=navigation aria-current=page, MenuItem=action onClick.
// Compound API: <Menu><Menu.Item icon=... trailing=... onClick=...>Label</Menu.Item></Menu>
// LayoutableProps forward — Menu wrapper 가 flex item 일 때 자기 자리 결정.

import {
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";

import { resolveColorClassnames, resolveInteractionClass } from "../../core";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";
import { splitLayoutProps } from "../resolvers/layout";

import {
  menuItem,
  menuItemIcon,
  menuItemLabel,
  menuItemTrailing,
  menuRoot,
} from "./Menu.css";

export type MenuProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

// WAI-ARIA Menu 패턴 — roving tabindex (enabled item 하나만 Tab 진입점,
// 나머지 -1) + ↑/↓/Home/End 방향키 focus 이동. 위임 처리(root keydown +
// DOM query)로 MenuItem 은 그대로 둔다.
const enabledItems = (root: HTMLElement | null) =>
  root
    ? Array.from(
        root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])'),
      )
    : [];

const MenuRoot = ({ children, className, style, ...layoutRest }: MenuProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // roving 초기화 — 첫 enabled item 만 tabIndex 0.
  useEffect(() => {
    const items = enabledItems(rootRef.current);
    items.forEach((el, i) => {
      el.tabIndex = i === 0 ? 0 : -1;
    });
  }, [children]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const items = enabledItems(rootRef.current);
    if (items.length === 0) return;
    const active = document.activeElement as HTMLButtonElement | null;
    const idx = active ? items.indexOf(active) : -1;
    e.preventDefault();
    let next = idx;
    if (e.key === "ArrowDown") next = idx < 0 ? 0 : (idx + 1) % items.length;
    else if (e.key === "ArrowUp") next = idx < 0 ? items.length - 1 : (idx - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    const target = items[next];
    if (!target) return;
    items.forEach((el, i) => {
      el.tabIndex = i === next ? 0 : -1;
    });
    target.focus();
  };

  return (
    <Box
      ref={rootRef}
      role="menu"
      onKeyDown={handleKeyDown}
      className={joinClass(menuRoot, className)}
      style={style}
      {...layoutRest}
    >
      {children}
    </Box>
  );
};

export type MenuItemProps = {
  icon?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className" | "style" | "color">;

const MenuItem = ({
  icon,
  trailing,
  disabled,
  type = "button",
  ref,
  children,
  className,
  style,
  ...rest
}: MenuItemProps) => {
  const [, htmlRest] = splitLayoutProps(rest);
  const interactionCls = resolveInteractionClass({ disabled });
  return (
    <Box
      as="button"
      ref={ref}
      type={type}
      role="menuitem"
      disabled={disabled}
      className={joinClass(
        "studio-ui-is-interactive",
        menuItem,
        resolveColorClassnames("canvas", "ghost"),
        interactionCls,
        className,
      )}
      style={style}
      {...htmlRest}
    >
      {icon && (
        <Box as="span" aria-hidden="true" className={menuItemIcon}>
          {icon}
        </Box>
      )}
      <Box as="span" className={menuItemLabel}>{children}</Box>
      {trailing && <Box as="span" className={menuItemTrailing}>{trailing}</Box>}
    </Box>
  );
};

export const Menu = Object.assign(MenuRoot, {
  Item: MenuItem,
});
