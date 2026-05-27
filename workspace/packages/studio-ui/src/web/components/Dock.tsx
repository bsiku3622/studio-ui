// Dock — *floating bottom-center* navigation. Apple Dock + iOS bottom nav 의 자기 어휘.
// viewport-agnostic — desktop 의 floating dock 자리, mobile 의 bottom nav 자리에서 같이 사용.
//
// floating (default "fixed"):
//   "fixed"    — viewport 기준 floating (실제 모바일 자리)
//   "absolute" — 가장 가까운 positioned ancestor 기준 (device frame demo 자리)
//   "none"     — 자기 자리에서 inline (사용자가 직접 positioning)
//
// showLabels (default "active"):
//   "active" — active item 만 label 표시 (Material Expressive 어휘)
//   "all"    — 모든 item label
//   "none"   — icon-only (Apple Dock 어휘)
//
// 절대 규칙 3 — Box · sub-Atom 만 합성. raw HTML 없음.

import type { CSSProperties, ReactNode } from "react";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";

import { dockItem, dockItemActive, dockRoot, dockSurface } from "./Dock.css";

export type DockFloating = "fixed" | "absolute" | "none";
export type DockShowLabels = "active" | "all" | "none";

export type DockItem = {
  id: string;
  icon: ReactNode;
  label: string; // aria-label + (showLabels 결정에 따라) visible label
};

export type DockProps = {
  items: ReadonlyArray<DockItem>;
  active?: string;
  onActiveChange?: (id: string) => void;
  floating?: DockFloating;
  showLabels?: DockShowLabels;
  className?: string;
  style?: CSSProperties;
};

export const Dock = ({
  items,
  active,
  onActiveChange,
  floating = "fixed",
  showLabels = "active",
  className,
  style,
}: DockProps) => (
  <Box
    role="navigation"
    aria-label="Dock"
    className={joinClass(dockRoot[floating], className)}
    style={style}
  >
    <Box as="ul" className={dockSurface} style={{ listStyle: "none", margin: 0 }}>
      {items.map((it) => {
        const isActive = active === it.id;
        const showLabel =
          showLabels === "all" || (showLabels === "active" && isActive);
        return (
          <Box as="li" key={it.id} style={{ display: "inline-flex" }}>
            <Box
              as="button"
              type="button"
              onClick={() => onActiveChange?.(it.id)}
              aria-label={it.label}
              aria-current={isActive ? "page" : undefined}
              className={joinClass(dockItem, isActive ? dockItemActive : undefined)}
            >
              {it.icon}
              {showLabel && <Box as="span">{it.label}</Box>}
            </Box>
          </Box>
        );
      })}
    </Box>
  </Box>
);
