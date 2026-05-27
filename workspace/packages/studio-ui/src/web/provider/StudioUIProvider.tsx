// Provider — 값을 만들지 않는다. documentElement 의 inline style 로 CSS var 포인터 재지정.
// Provider 의 3 책임:
//   1. isDark — <html data-theme> 토글 (전 페이지 background 영향)
//   2. primaryColor — --studio-ui-accent-primary-{slot} 7 slot 을 선택 색으로 alias
//   3. statusColors — --studio-ui-status-{status}-{slot} 부분 override
//
// DOM wrapper 없음 — documentElement.style.setProperty 로 side-effect. App root 의 layout 영향 0.
//
// 하드코딩된 var 이름 없음 — pathToCssVar helper 로 path 에서 derive.

import { useEffect, type ReactNode } from "react";

import {
  ACCENT_SLOTS,
  pathToCssVar,
  type AccentColors,
  type PaletteColors,
  type StatusTypes,
} from "../../core";

export type StudioUIProviderProps = {
  isDark?: boolean;
  // 8 색 중 1 — Studio Baeks default = terracotta.
  primaryColor?: PaletteColors;
  // status 색 부분 override (default: error→rust, warning→mustard, success→sage, info→sky).
  statusColors?: Partial<Record<Exclude<StatusTypes, "default">, AccentColors>>;
  children: ReactNode;
};

const setVars = (
  primaryColor: PaletteColors,
  statusColors: StudioUIProviderProps["statusColors"],
): Array<readonly [string, string | null]> => {
  const out: Array<readonly [string, string | null]> = [];
  for (const slot of ACCENT_SLOTS) {
    out.push([
      pathToCssVar(["accent", "primary", slot]),
      `var(${pathToCssVar(["accent", primaryColor, slot])})`,
    ]);
  }
  // --system-border-focus 를 같은 자리에서 재선언 — declaring element 에서 eager resolve 되어 inherit.
  // 자식 .studio-ui-status-*:focus-visible 의 own declaration 은 그 element 에서 다시 resolve.
  out.push([
    pathToCssVar(["system", "border", "focus"]),
    `var(${pathToCssVar(["accent", "primary", "500"])})`,
  ]);
  if (statusColors) {
    for (const [status, color] of Object.entries(statusColors) as Array<
      [Exclude<StatusTypes, "default">, AccentColors]
    >) {
      for (const slot of ACCENT_SLOTS) {
        out.push([
          pathToCssVar(["status", status, slot]),
          `var(${pathToCssVar(["accent", color, slot])})`,
        ]);
      }
    }
  }
  return out;
};

export const StudioUIProvider = ({
  isDark = false,
  primaryColor = "terracotta",
  statusColors,
  children,
}: StudioUIProviderProps) => {
  // 1. isDark — <html> 의 data-theme attribute.
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  // 2 + 3. primaryColor / statusColors — documentElement 에 inline var 로 alias.
  // wrapper DOM 없음 — App root 가 직접 자식을 받음.
  useEffect(() => {
    const root = document.documentElement;
    const entries = setVars(primaryColor, statusColors);
    for (const [name, value] of entries) {
      if (value != null) root.style.setProperty(name, value);
    }
    return () => {
      for (const [name] of entries) {
        root.style.removeProperty(name);
      }
    };
  }, [primaryColor, statusColors]);

  return <>{children}</>;
};
