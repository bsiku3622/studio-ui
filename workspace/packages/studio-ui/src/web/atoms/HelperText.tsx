// HelperText — Marker atom. caption variant 위에 status 색 적용.
// LayoutableProps forward — flex item 일 때 self-alignment 등 결정.

import type { CSSProperties, ReactNode } from "react";

import type { StatusTypes } from "../../core";

import { resolveTextClass } from "../resolvers";
import { joinClass } from "../internal/joinClass";
import { resolveLayoutClass } from "../resolvers/layout";
import type { LayoutableProps } from "../resolvers/layout";

import { helperTextRoot, helperTextStatus } from "./HelperText.css";

export type HelperTextProps = {
  status?: StatusTypes;
  // id — TextField 가 Field 의 aria-describedby 로 연결하기 위해 노출.
  id?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const HelperText = ({
  status = "default",
  id,
  children,
  className,
  style,
  ...layoutRest
}: HelperTextProps) => {
  const layoutCls = resolveLayoutClass(layoutRest);
  return (
    <span
      id={id}
      className={joinClass(
        resolveTextClass("caption"),
        helperTextRoot,
        helperTextStatus[status],
        layoutCls,
        className,
      )}
      style={style}
    >
      {children}
    </span>
  );
};
