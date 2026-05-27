// LoadingOverlay — full-page (or parent-bounded) overlay with center spinner.
// scope='page' (default) → position:fixed, z=overlay. portal 안 함 (DOM 자리 그대로, fixed 가 viewport 고정).
// scope='parent' → 직접 부모의 position:relative 안에서 absolute. (호출자가 부모 relative 보장 책임.)

import type { CSSProperties, ReactNode } from "react";

import { Box } from "../primitives";
import { Spinner } from "../atoms";
import { joinClass } from "../internal/joinClass";

import {
  overlayBase,
  overlayMessage,
  overlayPage,
  overlayParent,
} from "./LoadingOverlay.css";

export type LoadingOverlayProps = {
  open: boolean;
  scope?: "page" | "parent";
  message?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const LoadingOverlay = ({
  open,
  scope = "page",
  message,
  className,
  style,
}: LoadingOverlayProps) => {
  if (!open) return null;
  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={joinClass(
        overlayBase,
        scope === "page" ? overlayPage : overlayParent,
        className,
      )}
      style={style}
    >
      <Spinner size="lg" aria-label={typeof message === "string" ? message : "Loading"} role="status" />
      {message && <Box className={overlayMessage}>{message}</Box>}
    </Box>
  );
};
