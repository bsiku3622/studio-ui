// Textarea — Surface 색을 받는 multiline interactive atom (Field 의 자매).
// default size = md. autoResize=true 면 내용에 맞춰 높이 자동 (height 는 JS 소유).
// LayoutableProps forward — flex item 일 때 grow/width 등 자기 자리 결정.

import {
  useCallback,
  useEffect,
  useRef,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";

import {
  resolveColorClassnames,
  type ColorVariants,
  type StatusTypes,
  type SurfaceColors,
} from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass, splitLayoutProps } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { textareaAuto, textareaRoot, textareaSize } from "./Textarea.css";

export type TextareaProps = {
  color?: SurfaceColors;
  variant?: Exclude<ColorVariants, "tonal" | "plain">;
  status?: StatusTypes;
  size?: ShapeSizes;
  // 내용에 맞춰 높이 자동 확장 (수동 resize · 스크롤바 제거).
  autoResize?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
} & LayoutableProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "color">;

export const Textarea = ({
  color = "elevated",
  variant = "outline",
  status = "default",
  size = "md",
  autoResize = false,
  rows = 4,
  ref,
  className,
  onInput,
  ...rest
}: TextareaProps) => {
  const [layout, htmlRest] = splitLayoutProps(rest);
  const colorCls = resolveColorClassnames(color, variant, status);
  const layoutCls = resolveLayoutClass(layout);

  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  const setRef = (node: HTMLTextAreaElement | null) => {
    innerRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as { current: HTMLTextAreaElement | null }).current = node;
  };

  const fit = useCallback(() => {
    const el = innerRef.current;
    if (!el || !autoResize) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [autoResize]);

  // 마운트 · value 변경(controlled) 시 높이 재계산.
  useEffect(() => {
    fit();
  }, [fit, htmlRest.value]);

  return (
    <textarea
      ref={setRef}
      rows={rows}
      className={joinClass(
        "studio-ui-is-interactive",
        textareaRoot,
        textareaSize[size],
        autoResize && textareaAuto,
        colorCls,
        layoutCls,
        className,
      )}
      onInput={(e) => {
        fit();
        onInput?.(e);
      }}
      {...htmlRest}
    />
  );
};
