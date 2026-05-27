// Modal — overlay + dialog. Primitive 합성 (Box + Text + IconButton).
// ModalBody / ModalFooter 는 LayoutableProps forward (Modal 자체는 portal + 전체 화면이라 layout prop 불필요).

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { Box, Text } from "../primitives";
import { IconButton } from "../atoms";

import { joinClass } from "../internal/joinClass";
import { useDialogA11y } from "../internal/useDialogA11y";
import type { LayoutableProps } from "../resolvers/layout";

import {
  modalBackdrop,
  modalBody,
  modalDialog,
  modalFooter,
  modalHeader,
  modalHeaderEnd,
  modalRoot,
} from "./Modal.css";

export type ModalProps = {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  closable?: boolean;
  closeLabel?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxWidth?: number | string;
};

const ModalRoot = ({
  open,
  onClose,
  title,
  closable = true,
  closeLabel = "Close",
  children,
  className,
  style,
  maxWidth,
}: ModalProps) => {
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

  useEffect(() => {
    if (!open) return;
    // Ref-count — 중첩 Modal 시 body scroll lock 이 안정적으로 누적되도록.
    // 첫 modal 이 prev 를 저장. 마지막 modal 이 닫힐 때 prev 복원.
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
      className={modalRoot}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      tabIndex={-1}
    >
      <Box className={modalBackdrop} onClick={onClose} aria-hidden="true" />
      <Box
        className={joinClass(modalDialog, className)}
        style={{ ...(maxWidth ? { maxWidth } : {}), ...style }}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || closable) && (
          <Box className={joinClass(modalHeader, !title ? modalHeaderEnd : undefined)}>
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

const ModalBody = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box className={joinClass(modalBody, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

const ModalFooter = ({
  children,
  className,
  style,
  ...layoutRest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps) => (
  <Box className={joinClass(modalFooter, className)} style={style} {...layoutRest}>
    {children}
  </Box>
);

export const Modal = Object.assign(ModalRoot, {
  Body: ModalBody,
  Footer: ModalFooter,
});
