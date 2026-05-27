// Text — 모든 typography 의 단일 컴포넌트. 9 variant (display~overline) 를
// 한 어휘로 가짐. variant 가 size · weight · lineHeight · tracking · 기본 color
// 를 결정. `as` 로 의미 태그 (h1~h6 · p · span · label · div) 를 별도 지정 —
// 시각 위계 (variant) ⟂ 의미 태그 (as).
//
// 명시 override: `weight` (fontWeight 축) · `muted` (fg → fgMuted).
// LayoutableProps forward — Text 가 flex item 일 때 grow/selfAlign 등 자기 자리 결정.

import type {
  CSSProperties,
  ElementType,
  HTMLAttributes,
  ReactNode,
  Ref,
} from "react";

import type { AccentColors } from "../../core";

import { resolveTextClass, resolveLayoutClass } from "../resolvers";
import type { LayoutableProps } from "../resolvers";
import { joinClass } from "../internal/joinClass";
import { splitLayoutProps } from "../resolvers/layout";
import type { TextVariants, TextWeight } from "../tokens";
import { textColor, textWeight } from "./Text.css";

type TextTag =
  | "span"
  | "p"
  | "label"
  | "div"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

export type TextProps = {
  variant?: TextVariants;
  as?: TextTag;
  weight?: TextWeight;
  // accent 텍스트색 (AccentColors). muted 와 직교 — color 가 이긴다.
  // editorial 거대 display 안 fragment 강조 등. variant 기본색 override.
  color?: AccentColors;
  muted?: boolean;
  ref?: Ref<HTMLElement>;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<
    HTMLAttributes<HTMLElement>,
    "children" | "className" | "style" | "color"
  >;

// variant → 기본 의미 태그. `as` prop 으로 override.
// heading 류 (display~h4) 는 자기 위계 태그, 본문 류는 span.
// display 의 default 가 h2 — page 의 h1 은 별도 의미 heading 이 사용 (display 는 *시각* 위계).
const DEFAULT_TAG: Record<TextVariants, TextTag> = {
  display: "h2",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "span",
  caption: "span",
  overline: "span",
};

export const Text = ({
  variant = "body",
  as,
  weight,
  color,
  muted,
  ref,
  className,
  style,
  children,
  ...rest
}: TextProps) => {
  const [layout, restProps] = splitLayoutProps(rest);
  const textClass = resolveTextClass(variant);
  const layoutClass = resolveLayoutClass(layout);
  const Tag = (as ?? DEFAULT_TAG[variant]) as ElementType;
  return (
    <Tag
      ref={ref}
      className={joinClass(
        textClass,
        // color (accent) 가 muted 보다 우선 — 둘 다 주면 color.
        color ? textColor[color] : muted ? "studio-ui-text-muted" : undefined,
        // weight override — 토큰값은 className 으로만 (절대 규칙 2).
        weight ? textWeight[weight] : undefined,
        layoutClass,
        className,
      )}
      style={style}
      {...restProps}
    >
      {children}
    </Tag>
  );
};
