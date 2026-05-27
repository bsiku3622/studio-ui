import {
  isSurfaceColor,
  type AccentColors,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../tokens/colors";

// (color, variant, status) → className 문자열.
// spec.md § 4.1.
//
// status 결정 자리:
//   - default 일 때 → (color × variant) class. color 가 그대로 자리.
//   - default 가 아닐 때 → (status × variant) class 가 *우선*. color prop 무시.
//     이유: status 는 *의미 시그널* 의 자리, color 는 별개. Provider 의 statusColors
//     override 가 *전 시스템에* 일관 작용하려면 status 가 자기 자리에서 var 부름.
//     status modifier class 도 추가 — focus ring color 자리.
export const resolveColorClassnames = (
  color: AccentColors | SurfaceColors,
  variant: ColorVariants,
  status: StatusTypes = "default",
): string => {
  if (status !== "default") {
    return `studio-ui-color-status-${status}-${variant} studio-ui-status-${status}`;
  }
  const scope: "surface" | "accent" = isSurfaceColor(color) ? "surface" : "accent";
  return `studio-ui-${scope}-${color}-${variant}`;
};
