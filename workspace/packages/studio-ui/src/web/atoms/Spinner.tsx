// Spinner — Marker atom. Icon 과 같은 5단 ladder 공유.
// 회전 애니메이션 (motion 시스템 외 — 자체 keyframes, motion 의 의미적 role 과 무관).
// aria-label 은 prop — 호출자가 자기 컨텍스트에 맞게 설정 (i18n). 미지정 시 status role 만.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties } from "react";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { spinnerRoot, spinnerSize } from "./Spinner.css";

export type SpinnerSize = ShapeSizes;

export type SpinnerProps = {
  size?: SpinnerSize;
  // 호출자가 명시. Button 등 이미 label 있는 컨텍스트 안에서는 미지정 — 중복 방지.
  "aria-label"?: string;
  // status role 도 호출자가 결정. 기본 비활성 (중복 방지).
  role?: string;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Spinner = ({
  size = "md",
  "aria-label": ariaLabel,
  role,
  className,
  style,
  ...layoutRest
}: SpinnerProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      className={joinClass(spinnerRoot, spinnerSize[size], layoutCls, className)}
      style={style}
    />
  );
};
