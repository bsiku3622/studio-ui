// Box — 모든 Primitive 의 base. color · shape · layout resolver 를 합성.
// raw HTML 을 렌더하는 유일한 자리 (Atom 은 자기 root tag 별도).
//
// 절대 규칙 2 — inline style 로 토큰 값 주입 금지. 모든 시각은 className.

import type {
  CSSProperties,
  ComponentPropsWithoutRef,
  ComponentRef,
  ElementType,
  ReactNode,
  Ref,
} from "react";

import { resolveColorClassnames } from "../../core";
import type {
  AccentColors,
  ColorVariants,
  StatusTypes,
  SurfaceColors,
} from "../../core";

import { resolveShapeClass, resolveLayoutClass } from "../resolvers";
import type { LayoutableProps } from "../resolvers";
import type {
  ShadowLevels,
  ShapeSizes,
  RadiusLayoutSize,
  TextureTypes,
} from "../tokens";
import { joinClass } from "../internal/joinClass";
import { textureVariant } from "./Texture.css";
import { bgEffectVariant, type BgEffect } from "./Effect.css";

// Box 가 자기 소유로 가지는 prop 들 — polymorphic 합집합에서 제외할 키 집합.
// Color · Shape (override) · Layout (forward set) · polymorphic.
type BoxOwnProps<As extends ElementType> = {
  // Color
  color?: AccentColors | SurfaceColors;
  variant?: ColorVariants;
  status?: StatusTypes;

  // Shape override
  padding?: ShapeSizes;
  paddingX?: ShapeSizes;
  paddingY?: ShapeSizes;
  radius?: RadiusLayoutSize;
  gap?: ShapeSizes;
  // prose 줄길이 (max-width). width ladder 와 직교한 가독 폭 축.
  measure?: ShapeSizes;
  shadow?: ShadowLevels;
  // surface texture — 배경 패턴 (Shape facet).
  texture?: TextureTypes;
  // bg effect — 모던 decorative bg 합성 효과 (glass · noise · aurora).
  // texture (반복 패턴) 와 직교한 별도 facet. 동시 사용 가능.
  bg?: BgEffect;

  // polymorphic
  as?: As;
  ref?: Ref<ComponentRef<As>>;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export type BoxProps<As extends ElementType = "div"> = BoxOwnProps<As> &
  Omit<ComponentPropsWithoutRef<As>, keyof BoxOwnProps<As>>;

export const Box = <As extends ElementType = "div">({
  // Color
  color,
  variant = "solid",
  status,
  // Shape override
  padding,
  paddingX,
  paddingY,
  radius,
  gap,
  measure,
  shadow,
  texture,
  bg,
  // Layout
  width,
  height,
  minWidth,
  maxWidth,
  minHeight,
  position,
  inset,
  insetTop,
  insetRight,
  insetBottom,
  insetLeft,
  zIndex,
  tilt,
  colSpan,
  grow,
  shrink,
  selfAlign,
  clip,
  scroll,
  srOnly,
  // polymorphic
  as,
  ref,
  className,
  style,
  children,
  ...rest
}: BoxProps<As>) => {
  const colorClass = color
    ? resolveColorClassnames(color, variant, status ?? "default")
    : "";
  const shapeClass = resolveShapeClass({
    padding,
    paddingX,
    paddingY,
    radius,
    gap,
    measure,
  });
  const shadowClass = shadow ? `studio-ui-shape-shadow-${shadow}` : undefined;
  const textureClass = texture ? textureVariant[texture] : undefined;
  const bgEffectClass = bg ? bgEffectVariant[bg] : undefined;
  const layoutClass = resolveLayoutClass({
    width,
    height,
    minWidth,
    maxWidth,
    minHeight,
    position,
    inset,
    insetTop,
    insetRight,
    insetBottom,
    insetLeft,
    zIndex,
    tilt,
    colSpan,
    grow,
    shrink,
    selfAlign,
    clip,
    scroll,
    srOnly,
  });

  const Tag = (as ?? "div") as ElementType;

  return (
    <Tag
      ref={ref as Ref<unknown>}
      className={joinClass(
        colorClass,
        shapeClass,
        shadowClass,
        textureClass,
        bgEffectClass,
        layoutClass,
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
};
