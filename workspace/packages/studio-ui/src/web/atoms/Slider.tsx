// Slider — Form atom (range input). Native <input type="range"> 위에 vendor pseudo 스타일.
// 단일 intrinsic — track 6px (progressBarHeight) · thumb 16px (checkbox). ShapeSizes 비의존.
// color (AccentColors) — fill 색. .is-interactive 자동 부착.
// LayoutableProps forward — Slider 가 flex item 일 때 grow/width 등 자기 자리 결정.

import type { CSSProperties, InputHTMLAttributes, Ref } from "react";

import { resolveInteractionClass, type AccentColors } from "../../core";

import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { tokens } from "../tokens";
import { sliderColor, sliderRoot } from "./Slider.css";

export type SliderProps = {
  color?: AccentColors;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  ref?: Ref<HTMLInputElement>;
} & LayoutableProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "color" | "type" | "value" | "defaultValue" | "min" | "max" | "step">;

export const Slider = ({
  color = "primary",
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  ref,
  className,
  style,
  ...rest
}: SliderProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const interactionCls = resolveInteractionClass({ disabled });
  const layoutCls = resolveLayoutClass(layout);

  // background-size width — value/max 비율 (ProgressBar width% 와 동일 정당).
  // native range thumb 는 [r, W-r] 구간만 이동하므로 (r = thumb 반지름),
  // thumb 중심 x = pct%·W + thumb·(0.5 - pct/100). fill 끝을 thumb 중심에
  // 맞추려면 background-size width 에 같은 thumb 보정항을 더한다.
  const current = value ?? defaultValue ?? min;
  const pct = Math.max(0, Math.min(100, ((current - min) / (max - min)) * 100));
  const k = 0.5 - pct / 100; // thumb 보정 계수 (부호 가변)
  const thumb = tokens.shapes.atom.checkbox; // = var(--studio-ui-atom-checkbox)
  const fillWidth =
    k >= 0
      ? `calc(${pct}% + ${k} * ${thumb})`
      : `calc(${pct}% - ${-k} * ${thumb})`;
  const fillStyle: CSSProperties = {
    backgroundSize: `${fillWidth} 100%`,
    ...style,
  };

  return (
    <input
      ref={ref}
      type="range"
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={joinClass(
        "studio-ui-is-interactive",
        sliderRoot,
        sliderColor[color],
        interactionCls,
        layoutCls,
        className,
      )}
      style={fillStyle}
      {...htmlRest}
    />
  );
};
