// Toast — floating notification. controlled visual.
// 단일 toast 시각. 여러 toast 는 Toast.Region 안에 적층.
// Region 은 body 에 portal'd, z-tier=toast.
// 자동 dismiss: duration prop (ms) — setTimeout 으로 onClose.

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

import type { StatusTypes } from "../../core";

import { Box, Stack, Text } from "../primitives";
import { IconButton, StatusIcon } from "../atoms";
import { joinClass } from "../internal/joinClass";

import { toastBody, toastRoot, toasterRegion } from "./Toast.css";

export type ToastProps = {
  open: boolean;
  onClose: () => void;
  status?: Exclude<StatusTypes, "default">;
  title?: ReactNode;
  description?: ReactNode;
  // ms 후 자동 close. 0 = no auto-dismiss. default 5000.
  duration?: number;
  closable?: boolean;
  closeLabel?: string;
  className?: string;
  style?: CSSProperties;
};

const ToastSingle = ({
  open,
  onClose,
  status,
  title,
  description,
  duration = 5000,
  closable = true,
  closeLabel = "Close",
  className,
  style,
}: ToastProps) => {
  useEffect(() => {
    if (!open || duration <= 0) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);

  if (!open) return null;
  return (
    <Box role="status" aria-live="polite" className={joinClass(toastRoot, className)} style={style}>
      {status && <StatusIcon status={status} size="lg" />}
      <Box className={toastBody}>
        <Stack gap="xs">
          {title && (
            <Text variant="body" weight="semibold">
              {title}
            </Text>
          )}
          {description && (
            <Text variant="caption" muted>
              {description}
            </Text>
          )}
        </Stack>
      </Box>
      {closable && (
        <IconButton size="sm" variant="ghost" color="stone" aria-label={closeLabel} onClick={onClose}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </IconButton>
      )}
    </Box>
  );
};

// Toaster region — toast 들이 적층되는 portal 영역. 여러 toast 를 children 으로.
const ToastRegion = ({ children }: { children: ReactNode }) => {
  if (typeof document === "undefined") return null;
  return createPortal(
    <Box className={toasterRegion}>{children}</Box>,
    document.body,
  );
};

export const Toast = Object.assign(ToastSingle, {
  Region: ToastRegion,
});
