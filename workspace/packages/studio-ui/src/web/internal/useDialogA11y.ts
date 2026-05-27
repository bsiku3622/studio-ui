// Dialog a11y — focus 관리 + 외부 isolation. Modal · Drawer · CommandPalette 공용.
//
// 메커니즘:
//   - inert attribute 로 dialog 외 body 자식 전체 격리 (브라우저가 Tab / a11y tree 자동 차단).
//   - module-level 스택으로 nested dialog 처리 — top dialog 만 살리고 나머지 inert.
//   - initial focus: dialog root 자체. 단, focus 가 이미 안에 있으면 (autoFocus 자식) 건드리지 않음.
//   - return focus: open 직전 activeElement snapshot → close 시 복귀.
//
// 책임 *밖*: Escape 핸들러, body scroll lock — 컴포넌트가 각자 처리 (이미 작동 중).

import { useEffect, type RefObject } from "react";

// dialog root (= portal root = role="dialog" element) 의 stack.
const dialogStack: HTMLElement[] = [];

const refreshInert = () => {
  const top = dialogStack[dialogStack.length - 1];
  for (const child of Array.from(document.body.children) as HTMLElement[]) {
    if (top && child !== top) {
      child.setAttribute("inert", "");
    } else {
      child.removeAttribute("inert");
    }
  }
};

export const useDialogA11y = <E extends HTMLElement>(
  open: boolean,
  dialogRef: RefObject<E | null>,
) => {
  useEffect(() => {
    if (!open) return;
    if (typeof document === "undefined") return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement as HTMLElement | null;

    dialogStack.push(dialog);
    refreshInert();

    // initial focus — dialog root. 자식 autoFocus 가 이미 focus 잡았다면 그대로 둠.
    if (!dialog.contains(document.activeElement)) {
      dialog.focus();
    }

    return () => {
      const idx = dialogStack.indexOf(dialog);
      if (idx >= 0) dialogStack.splice(idx, 1);
      refreshInert();

      // previousFocus 가 dialog 안 (= 사라질 자리) 이면 복귀 무의미. 그 외엔 복귀.
      if (previousFocus && !dialog.contains(previousFocus)) {
        previousFocus.focus?.();
      }
    };
  }, [open, dialogRef]);
};
