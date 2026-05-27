// Drawer (Sheet) — side panel. Modal 의 측면 변형.
// side: 'right' (default) | 'left' | 'top' | 'bottom'.
// portal, backdrop, ESC, click-outside 동일. body scroll lock 도 Modal 과 동일 ref-count.

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { Box, Text } from "../primitives";
import { IconButton } from "../atoms";
import { joinClass } from "../internal/joinClass";
import { useDialogA11y } from "../internal/useDialogA11y";
import type { LayoutableProps } from "../resolvers/layout";

import {
  drawerBackdrop,
  drawerBody,
  drawerFooter,
  drawerHeader,
  drawerHeaderEnd,
  drawerPanel,
  drawerRoot,
  drawerSide,
} from "./Drawer.css";

export type DrawerSide = "right" | "left" | "top" | "bottom";

export type DrawerProps = {
  open: boolean;
  onClose?: () => void;
  side?: DrawerSide;
  title?: ReactNode;
  closable?: boolean;
  closeLabel?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const DrawerRoot = ({
  open,
  onClose,
  side = "right",
  title,
  closable = true,
  closeLabel = "Close",
  children,
  className,
  style,
}: DrawerProps) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y(open, dialogRef);

  useEffect(() => {
    if (!open || !onClose) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // body scroll lock (Modal 과 같은 ref-count). 키는 drawer 와 modal 이 공유 — 둘 다 lock 함.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const dataset = body.dataset;
    const count = Number(dataset.studioUiModalCount ?? "0");
    if (count === 0) {
      dataset.studioUiModalPrevOverflow = body.style.overflow;
      body.style.overflow = "hidden";
    }
    dataset.studioUiModalCount = String(count + 1);
    return () => {
      const next = Number(dataset.studioUiModalCount ?? "1") - 1;
      if (next <= 0) {
        body.style.overflow = dataset.studioUiModalPrevOverflow ?? "";
        delete dataset.studioUiModalCount;
        delete dataset.studioUiModalPrevOverflow;
      } else {
        dataset.studioUiModalCount = String(next);
      }
    };
  }, [open]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <Box
      ref={dialogRef}
      className={drawerRoot}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      tabIndex={-1}
    >
      <Box className={drawerBackdrop} onClick={onClose} aria-hidden="true" />
      <Box
        className={joinClass(drawerPanel, drawerSide[side], className)}
        style={style}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || closable) && (
          <Box className={joinClass(drawerHeader, !title ? drawerHeaderEnd : undefined)}>
            {title && (
              <Text id={titleId} variant="h3" as="h2">
                {title}
              </Text>
            )}
            {closable && onClose && (
              <IconButton
                color="stone"
                variant="ghost"
                size="sm"
                aria-label={closeLabel}
                onClick={onClose}
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </IconButton>
            )}
          </Box>
        )}
        {children}
      </Box>
    </Box>,
    document.body,
  );
};

const DrawerBody = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box className={joinClass(drawerBody, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

const DrawerFooter = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box className={joinClass(drawerFooter, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

export const Drawer = Object.assign(DrawerRoot, {
  Body: DrawerBody,
  Footer: DrawerFooter,
});
