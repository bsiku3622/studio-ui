// Avatar — Marker atom. 자기 ladder 없음 — height.interaction (5 단) 사용.
// color prop 은 AccentColors — primary 가 default. resolveColorClassnames 의 solid variant 로 색 적용.
//
// Fallback 정책: children 이 *string* 일 때 시스템이 grapheme cluster 단위로
// 최대 2 개만 표시한다. 영문 이니셜 ("SB"), 한글 ("박세", "박세영"→"박세"),
// ZWJ emoji sequence (🧑🏿‍🚀) 모두 안전. 사용자가 매번 잘라줄 필요 없음.
// 다른 ReactNode (Icon · img · 자유 마크업) 는 자르지 않고 그대로.

import type { CSSProperties, ReactNode } from "react";

import { resolveColorClassnames, type AccentColors } from "../../core";

import type { ShapeSizes } from "../tokens";
import { joinClass } from "../internal/joinClass";
import { truncateGraphemes } from "../internal/grapheme";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { avatarImg, avatarRoot, avatarSize } from "./Avatar.css";

// Avatar fallback 의 시각 단위 자리 — 시스템 결정 (사용자 prop 아님).
const AVATAR_INITIAL_MAX = 2;

// Avatar 는 height.interaction 5 단을 그대로 쓴다.
export type AvatarSize = ShapeSizes;

export type AvatarProps = {
  size?: AvatarSize;
  src?: string;
  alt?: string;
  // AccentColors. 미지정 시 primary.
  color?: AccentColors;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const Avatar = ({
  size = "md",
  src,
  alt,
  color = "primary",
  children,
  className,
  style,
  ...layoutRest
}: AvatarProps) => {
  const colorCls = resolveColorClassnames(color, "solid");
  const layoutCls = resolveLayoutClass(layoutRest);
  const fallback =
    typeof children === "string"
      ? truncateGraphemes(children, AVATAR_INITIAL_MAX)
      : children;
  return (
    <span
      className={joinClass(avatarRoot, avatarSize[size], colorCls, layoutCls, className)}
      aria-label={alt}
      style={style}
    >
      {src ? <img src={src} alt={alt ?? ""} className={avatarImg} /> : fallback}
    </span>
  );
};
