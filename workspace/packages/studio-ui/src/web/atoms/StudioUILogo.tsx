// StudioUILogo — Studio UI 디자인 시스템 워드마크.
//
// variant = Text 와 같은 어휘 (display~overline) → 크기만 결정.
// type    = 마크 형태:
//   default     — Studio UI●            ("Studio" weight 450, 나머지 800)
//   npm         — @studio-baeks/ ↵ studio-ui●   (2줄, slash 뒤 줄바꿈)
//   npm-inline  — @studio-baeks/studio-ui●       (1줄)
//
// 나머지 스펙(Bricolage · weight · tracking · line-height · terracotta dot)은 고정.

import type { CSSProperties, ElementType, HTMLAttributes, ReactNode, Ref } from "react";

import { resolveLayoutClass } from "../resolvers";
import type { LayoutableProps } from "../resolvers";
import { splitLayoutProps } from "../resolvers/layout";
import { joinClass } from "../internal/joinClass";
import type { TextVariants } from "../tokens";
import {
  brandWordmark,
  brandStudio,
  brandNpm,
  brandFaint,
  brandLine,
  brandDot,
  brandSection,
  brandSize,
} from "./brandLogo.css";

export type StudioUILogoType = "default" | "npm" | "npm-inline";

type LogoTag = "span" | "a" | "div";

export type StudioUILogoProps = {
  variant?: TextVariants;
  type?: StudioUILogoType;
  // 마크 뒤 muted 라벨 ("Docs" · "Demo" 등 chrome 자리).
  // 마크와 같은 Bricolage · tracking · weight 450 으로 렌더 — 외부 합성 불가.
  section?: ReactNode;
  as?: LogoTag;
  ref?: Ref<HTMLElement>;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps &
  Omit<HTMLAttributes<HTMLElement>, "className" | "style" | "color" | "children">;

const Dot = () => <span className={brandDot} aria-hidden="true" />;

const renderMark = (type: StudioUILogoType): ReactNode => {
  if (type === "default") {
    return (
      <>
        <span className={brandStudio}>Studio </span>UI<Dot />
      </>
    );
  }
  if (type === "npm") {
    return (
      <>
        <span className={brandLine}>
          <span className={brandFaint}>@studio-baeks</span>
          <span className={brandFaint}>/</span>
        </span>
        <span className={brandLine}>
          studio-ui<Dot />
        </span>
      </>
    );
  }
  // npm-inline
  return (
    <>
      <span className={brandFaint}>@studio-baeks</span>
      <span className={brandFaint}>/</span>studio-ui<Dot />
    </>
  );
};

export const StudioUILogo = ({
  variant = "h4",
  type = "default",
  section,
  as = "span",
  ref,
  className,
  style,
  ...rest
}: StudioUILogoProps) => {
  const [layout, restProps] = splitLayoutProps(rest);
  const Tag = as as ElementType;
  // 워드마크(default) 와 npm 은 tracking · case 가 달라 base 클래스가 다르다.
  const base = type === "default" ? brandWordmark : brandNpm;
  return (
    <Tag
      ref={ref}
      className={joinClass(
        base,
        brandSize[variant],
        resolveLayoutClass(layout),
        className,
      )}
      style={style}
      {...restProps}
    >
      {renderMark(type)}
      {section !== undefined && section !== null && section !== false && (
        <span className={brandSection}>{section}</span>
      )}
    </Tag>
  );
};
