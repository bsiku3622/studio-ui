// useBreakpoint — 현재 viewport 의 시스템 breakpoint 를 구독.
//
// 시스템 breakpoint: mobile <768 · tablet 768~1279 · desktop ≥1280.
// Box-level ResponsiveValue 는 CSS media query 로 처리되지만, *렌더 분기*
// (모바일에서 다른 컴포넌트 트리)가 필요할 때 이 hook 으로 JS 에서 읽는다.
//
// *Frame 템플릿이 nav chrome 전환에 내부적으로 쓰던 것을 정식 공개
// (절대 규칙 4 — 로컬 hack 대신 시스템 자리 제공).

import { useEffect, useState } from "react";

import type { Breakpoint } from "../tokens";

export const readBreakpoint = (): Breakpoint => {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w >= 1280) return "desktop";
  if (w >= 768) return "tablet";
  return "mobile";
};

export const useBreakpoint = (): Breakpoint => {
  const [bp, setBp] = useState<Breakpoint>(readBreakpoint);
  useEffect(() => {
    const onResize = () => setBp(readBreakpoint());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return bp;
};
