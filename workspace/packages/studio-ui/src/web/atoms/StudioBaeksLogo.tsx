// StudioBaeksLogo — Studio Baeks 부모 브랜드 워드마크.
// 단일 형태 (전부 weight 800 + terracotta 정원 마침표). type 없음.
//
// variant 는 Text 와 *같은 어휘* (display~overline) — 크기만 결정. 나머지
// (Bricolage · weight · tracking · line-height · dot) 는 브랜드 스펙 고정.
// 일반 Text 처럼 쓰되 마크 디자인은 항상 일관.

import type { CSSProperties, ElementType, HTMLAttributes, ReactNode, Ref } from "react";

import { resolveLayoutClass } from "../resolvers";
import type { LayoutableProps } from "../resolvers";
import { splitLayoutProps } from "../resolvers/layout";
import { joinClass } from "../internal/joinClass";
import type { TextVariants } from "../tokens";
import { brandWordmark, brandDot, brandSection, brandSize } from "./brandLogo.css";

type LogoTag = "span" | "a" | "div";

export type StudioBaeksLogoProps = {
  variant?: TextVariants;
  // 마크 뒤 muted 라벨. StudioUILogo.section 과 같은 자리.
  section?: ReactNode;
  as?: LogoTag;
  ref?: Ref<HTMLElement>;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<HTMLAttributes<HTMLElement>, "className" | "style" | "color" | "children">;

export const StudioBaeksLogo = ({
  variant = "h4",
  section,
  as = "span",
  ref,
  className,
  style,
  ...rest
}: StudioBaeksLogoProps) => {
  const [layout, restProps] = splitLayoutProps(rest);
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      className={joinClass(
        brandWordmark,
        brandSize[variant],
        resolveLayoutClass(layout),
        className,
      )}
      style={style}
      {...restProps}
    >
      Studio Baeks<span className={brandDot} aria-hidden="true" />
      {section !== undefined && section !== null && section !== false && (
        <span className={brandSection}>{section}</span>
      )}
    </Tag>
  );
};
