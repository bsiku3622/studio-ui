// Tooltip — small floating tip. Portal'd + position:fixed.
// hover/focus 로 표시. Popover 와 형제: Popover=click toggle, Tooltip=hover-only.
// API: <Tooltip content="text" side="top"><Button>...</Button></Tooltip>
// children = 단일 trigger element. wrapping span 이 hover/focus 이벤트 owner.

import {
  cloneElement,
  isValidElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";

import { tooltipContent, tooltipWrapper } from "./Tooltip.css";
import type { PopoverAlign, PopoverSide } from "./Popover";

const GAP_PX = 6;

const computeTooltipPosition = (
  triggerEl: HTMLElement,
  contentEl: HTMLElement | null,
  side: PopoverSide,
  align: PopoverAlign,
): { top: number; left: number } => {
  const tr = triggerEl.getBoundingClientRect();
  const cw = contentEl?.offsetWidth ?? 0;
  const ch = contentEl?.offsetHeight ?? 0;

  let top = 0;
  let left = 0;

  if (side === "bottom") top = tr.bottom + GAP_PX;
  else if (side === "top") top = tr.top - ch - GAP_PX;
  else if (side === "right") left = tr.right + GAP_PX;
  else if (side === "left") left = tr.left - cw - GAP_PX;

  if (side === "bottom" || side === "top") {
    if (align === "start") left = tr.left;
    else if (align === "center") left = tr.left + tr.width / 2 - cw / 2;
    else if (align === "end") left = tr.right - cw;
  } else {
    if (align === "start") top = tr.top;
    else if (align === "center") top = tr.top + tr.height / 2 - ch / 2;
    else if (align === "end") top = tr.bottom - ch;
  }

  return { top, left };
};

export type TooltipProps = {
  content: ReactNode;
  side?: PopoverSide;
  align?: PopoverAlign;
  // delay before showing (ms). default 0.
  delay?: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export const Tooltip = ({
  content,
  side = "top",
  align = "center",
  delay = 0,
  children,
  className,
  style,
}: TooltipProps) => {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const contentRef = useRef<HTMLSpanElement | null>(null);
  const tipId = useId();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (delay > 0) {
      timerRef.current = setTimeout(() => setOpen(true), delay);
    } else {
      setOpen(true);
    }
  };
  const hide = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setOpen(false);
  };

  useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }
    const trigger = wrapperRef.current;
    if (!trigger) return;

    const recompute = () => {
      setPos(computeTooltipPosition(trigger, contentRef.current, side, align));
    };

    recompute();
    window.addEventListener("scroll", recompute, true);
    window.addEventListener("resize", recompute);
    return () => {
      window.removeEventListener("scroll", recompute, true);
      window.removeEventListener("resize", recompute);
    };
  }, [open, side, align]);

  // 실제 포커스되는 trigger element 에 aria-describedby 를 직접 연결.
  // tip 이 DOM 에 없을 땐(닫힘) 참조를 끊는다.
  const describedChild =
    isValidElement(children) && open
      ? cloneElement(children as ReactElement, {
          "aria-describedby": tipId,
        } as { "aria-describedby": string })
      : children;

  return (
    <Box
      as="span"
      ref={wrapperRef}
      className={joinClass(tooltipWrapper, className)}
      style={style}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {describedChild}
      {open && typeof document !== "undefined"
        ? createPortal(
            <Box
              as="span"
              ref={contentRef}
              id={tipId}
              role="tooltip"
              data-side={side}
              data-align={align}
              className={tooltipContent}
              style={{
                position: "fixed",
                top: pos?.top ?? 0,
                left: pos?.left ?? 0,
                visibility: pos ? "visible" : "hidden",
              }}
            >
              {content}
            </Box>,
            document.body,
          )
        : null}
    </Box>
  );
};
