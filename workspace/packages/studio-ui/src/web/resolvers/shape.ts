// Shape override resolver — (override prop 들) → className 문자열.
//
// 클래스 이름 컨벤션은 core 의 path-to-name helper 와 정확히 일치 (대신 -- 접두 없음).
// 예: { padding: "md" }   → "studio-ui-shape-padding-md"
//     { paddingX: "lg" }  → "studio-ui-shape-padding-x-lg"

import { kebab } from "../../core";
import type { ShapeOverrideKeys, ShapeSizes, RadiusLayoutSize } from "../tokens";

// 각 override 슬롯은 자기 정확한 도메인 타입을 든다 (색 resolver 선례와 같은 원리 —
// resolver 가 규칙의 주인). radius 는 비대칭 split 이라 RadiusLayoutSize(sm/md/lg),
// 나머지는 ShapeSizes(xs~xl).
type ShapeOverrides = Partial<{
  [K in ShapeOverrideKeys]: K extends "radius" ? RadiusLayoutSize : ShapeSizes;
}>;

export const resolveShapeClass = (overrides?: ShapeOverrides): string => {
  if (!overrides) return "";
  return Object.entries(overrides)
    .filter(([, size]) => size !== undefined)
    .map(([key, size]) => `studio-ui-shape-${kebab(key)}-${size as ShapeSizes}`)
    .join(" ");
};
