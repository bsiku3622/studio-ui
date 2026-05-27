// ThemeContext — App.tsx 의 isDark · primaryColor · statusColors state 를
// DevPanel · /demo/theme-lab 양쪽에서 같은 setter 로 읽고 쓰기 위한 자리.
// Context 자체는 토큰을 만들지 않는다 — react state 전달만.

import { createContext, useContext, type Dispatch, type SetStateAction } from "react";

import type { AccentColors, PaletteColors, StatusTypes } from "@studio-baeks/studio-ui";

export type ThemeStatusColors = Partial<
  Record<Exclude<StatusTypes, "default">, AccentColors>
>;

export type ThemeContextValue = {
  isDark: boolean;
  setIsDark: Dispatch<SetStateAction<boolean>>;
  primaryColor: PaletteColors;
  setPrimaryColor: Dispatch<SetStateAction<PaletteColors>>;
  statusColors: ThemeStatusColors;
  setStatusColors: Dispatch<SetStateAction<ThemeStatusColors>>;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export const useThemeContext = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeContext must be used within ThemeContext.Provider");
  }
  return ctx;
};
