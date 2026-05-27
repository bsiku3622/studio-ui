// frame — *Frame 아키타입 패밀리 공유 자리.
//
// AppFrame · PageFrame 이 같은 nav IA 와 같은 breakpoint·pattern resolve 어휘를
// 쓴다. 한 곳에서 정의해 세 템플릿이 같은 규칙으로 nav 를 기계적 렌더한다.
//
// 작명 — 템플릿 패밀리는 `*Frame` (AppFrame · PageFrame · FocusFrame). nav 데이터
// 타입은 App·Page 가 공유하므로 archetype 중립인 `FrameNavItem`.

import type { ReactNode } from "react";

// breakpoint 어휘는 공개 hook 에 거주 — 여기선 재노출만 (단일 정의 위치).
export { readBreakpoint, useBreakpoint } from "../hooks/useBreakpoint";

// 1차 내비게이션 IA — 한 항목. data 표현이라 모든 pattern 으로 기계적 렌더 가능.
// icon 은 *raw SVG primitives* (path/line/rect 등) 권장 — Frame 이 NavItem 경우엔
// <Icon size="md"> 으로 wrap, rail/dock 의 IconButton 경우 그대로 전달.
// trailing 은 string 으로 좁힘(2A 고정 어휘). 표시 자리 없는 pattern 에선 무시.
export type FrameNavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  group?: string;
  disabled?: boolean;
  trailing?: string;
};


// nav IA 를 group 단위로 (first-seen 순서 보존).
export const groupNav = (
  items: ReadonlyArray<FrameNavItem>,
): Array<{ title: string | undefined; items: FrameNavItem[] }> => {
  const out: Array<{ title: string | undefined; items: FrameNavItem[] }> = [];
  const index = new Map<string | undefined, number>();
  for (const it of items) {
    let i = index.get(it.group);
    if (i === undefined) {
      i = out.length;
      index.set(it.group, i);
      out.push({ title: it.group, items: [] });
    }
    out[i]!.items.push(it);
  }
  return out;
};
