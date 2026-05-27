// FocusFrame — Focus 아키타입 템플릿. nav 없는 단일 작업 한 칸.
//
// 아키타입 정의축 (D1) — Focus 는 *nav chrome 이 없다*. login/signup/recover ·
// onboarding step · paywall · 전체화면 empty/error 같은 *한 작업* 자리.
//
// AuthLayout 의 일반화 — AuthLayout 은 children 을 <Card> 로 강제 감쌌다.
// FocusFrame 은 강제하지 않는다 (404 는 카드가 아니다). 카드가 필요한 자리는
// 소비자가 children 을 <Card> 로 감싼다. chrome 만 — header(위) · footer(아래).

import type { CSSProperties, ReactNode } from "react";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";

import {
  focusColumn,
  focusFooter,
  focusHeader,
  focusRoot,
  focusWidth,
} from "./FocusFrame.css";

export type FocusFrameWidth = "sm" | "md" | "lg" | "xl";

export type FocusFrameProps = {
  // 패널 위 헤더 (logo · title 등). 가운데 정렬. optional.
  header?: ReactNode;
  // 패널 아래 footer (legal · credit 등). 가운데 정렬. optional.
  footer?: ReactNode;
  // 중앙 칸 max-width — width ladder. 기본 xl (AuthLayout parity).
  width?: FocusFrameWidth;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const FocusFrame = ({
  header,
  footer,
  width = "xl",
  children,
  className,
  style,
}: FocusFrameProps) => (
  <Box className={joinClass(focusRoot, className)} style={style}>
    <Box className={joinClass(focusColumn, focusWidth[width])}>
      {header !== undefined && <Box className={focusHeader}>{header}</Box>}
      <Box>{children}</Box>
      {footer !== undefined && <Box className={focusFooter}>{footer}</Box>}
    </Box>
  </Box>
);
