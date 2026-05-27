// StatusIcon — status 별 아이콘 geometry 의 단일 자리.
// Icon atom 의 children 으로 들어가는 svg 자식 (Icon 이 size/strokeWidth/viewBox 담당).

import type { ReactNode } from "react";

import type { StatusTypes } from "../../core";

import type { IconSize } from "./Icon";
import { Icon } from "./Icon";

export const STATUS_ICON_GEOMETRY: Record<Exclude<StatusTypes, "default">, ReactNode> = {
  error: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </>
  ),
  warning: (
    <>
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
  success: <polyline points="20 6 9 17 4 12" />,
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </>
  ),
};

export type StatusIconProps = {
  status: Exclude<StatusTypes, "default">;
  size?: IconSize;
  className?: string;
};

export const StatusIcon = ({ status, size = "md", className }: StatusIconProps) => (
  <Icon size={size} className={className}>
    {STATUS_ICON_GEOMETRY[status]}
  </Icon>
);
