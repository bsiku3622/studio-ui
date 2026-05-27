// Popover — generic floating container. Portal-to-scroll-parent + absolute-positioned.
// Compound API (Tabs 패턴):
//   <Popover.Root open={open} onOpenChange={setOpen} side="bottom" align="start">
//     <Popover.Trigger><Button>Open</Button></Popover.Trigger>
//     <Popover.Content>...</Popover.Content>
//   </Popover.Root>
//
// 정책:
//   - controlled open. Trigger click → onOpenChange(!open).
//   - Content 는 *trigger 의 closest scroll parent* 로 portal (body 아님). position: absolute,
//     scroll parent 기준 좌표. Card 같은 중간 overflow:hidden 부모를 escape 하면서, scroll
//     container 의 *content* 안에 자리잡아 scroll 시 compositor 가 native 이동 — JS scroll
//     처리 0, scroll event delivery 지연으로 popup 이 처지던 자리도 회피.
//   - scroll parent 가 없으면 (body 자체가 scroll) document.body 로 fallback.
//   - 좌표 = trigger viewport rect → scroll parent 기준 absolute 좌표 변환 (open 시점 한 번).
//   - Auto-flip: preferred side/align 이 viewport 에서 잘리면 반대편으로 flip. 양쪽 다 부족이면
//     preferred 유지. resolved side/align 은 data-side/data-align 으로 노출.
//   - ESC + outside click 으로 자동 닫힘. content 가 root 의 DOM 밖이라 outside-click 은
//     root + content 양쪽 체크.

import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AriaRole,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";

import { popoverContent, popoverRoot, popoverTrigger } from "./Popover.css";

export type PopoverSide = "top" | "right" | "bottom" | "left";
export type PopoverAlign = "start" | "center" | "end";

type PopoverContextValue = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side: PopoverSide;
  align: PopoverAlign;
  rootRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
};

const PopoverContext = createContext<PopoverContextValue | null>(null);

const usePopover = () => {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error("Popover.* must be used inside <Popover.Root>.");
  return ctx;
};

export type PopoverRootProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: PopoverSide;
  align?: PopoverAlign;
  // ESC + outside click 자동 닫힘. default true.
  dismissOnOutside?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const PopoverRoot = ({
  open,
  onOpenChange,
  side = "bottom",
  align = "start",
  dismissOnOutside = true,
  children,
  className,
  style,
}: PopoverRootProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || !dismissOnOutside) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      // content 가 portal 자리라 root 밖 — root + content 양쪽 체크.
      const inRoot = rootRef.current?.contains(target);
      const inContent = contentRef.current?.contains(target);
      if (!inRoot && !inContent) onOpenChange(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, dismissOnOutside, onOpenChange]);

  return (
    <PopoverContext.Provider value={{ open, onOpenChange, side, align, rootRef, contentRef }}>
      <Box ref={rootRef} className={joinClass(popoverRoot, className)} style={style}>
        {children}
      </Box>
    </PopoverContext.Provider>
  );
};

// Trigger 는 *단일 focusable element* (Button 등) 를 받아 그 위에 직접
// aria-expanded + onClick 을 얹는다 (cloneElement). 예전엔 span wrapper 에
// 얹어 실제 포커스되는 버튼이 expanded 상태를 못 읽었다.
// aria-haspopup 은 소비자 몫 (Dropdown 은 "menu" 를 직접 지정).
const PopoverTrigger = ({ children }: { children: ReactNode }) => {
  const { open, onOpenChange } = usePopover();
  const toggle = () => onOpenChange(!open);

  if (isValidElement(children)) {
    const child = children as ReactElement<{
      onClick?: (e: ReactMouseEvent) => void;
    }>;
    return cloneElement(child, {
      "aria-expanded": open,
      onClick: (e: ReactMouseEvent) => {
        child.props.onClick?.(e);
        toggle();
      },
    } as Partial<typeof child.props> & { "aria-expanded": boolean });
  }

  // element 가 아닌 child — focus 보장 불가, single element 권장.
  return (
    <Box as="span" className={popoverTrigger} onClick={toggle} aria-expanded={open}>
      {children}
    </Box>
  );
};

export type PopoverContentProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  // ARIA role — default "dialog". listbox/menu 등 wrapping role 이 필요한
  // 소비자(Select/Menu)는 자기 의미론으로 override 한다.
  role?: AriaRole;
  // a11y wiring 용 — combobox 의 aria-controls 가 가리킬 id 등.
  id?: string;
};

// 좌표 계산: trigger viewport rect → scroll parent 기준 absolute 좌표 변환.
// 한 번만 (open 시점). 그 후 popup 은 scroll parent 의 content 안에 자리잡아 native 이동.
const GAP_PX = 4;

// trigger 위로 올라가며 overflow auto/scroll/overlay 인 ancestor 찾기.
// 없으면 document.body (body 자체가 scroll 인 자리).
const findScrollParent = (el: HTMLElement): HTMLElement => {
  let cur: HTMLElement | null = el.parentElement;
  while (cur) {
    const cs = getComputedStyle(cur);
    const overflow = `${cs.overflow}${cs.overflowY}${cs.overflowX}`;
    if (/(auto|scroll|overlay)/.test(overflow)) return cur;
    cur = cur.parentElement;
  }
  return document.body;
};

// Side flip: preferred 자리가 viewport 에서 잘리고 반대편은 들어가면 반대편 선택.
// 양쪽 다 부족 → preferred 유지 (그 자리에서 그나마 보이게).
const resolveSide = (
  tr: DOMRect,
  cw: number,
  ch: number,
  preferred: PopoverSide,
): PopoverSide => {
  if (typeof window === "undefined") return preferred;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fits: Record<PopoverSide, boolean> = {
    bottom: tr.bottom + GAP_PX + ch <= vh,
    top: tr.top - GAP_PX - ch >= 0,
    right: tr.right + GAP_PX + cw <= vw,
    left: tr.left - GAP_PX - cw >= 0,
  };
  const opposite: Record<PopoverSide, PopoverSide> = {
    bottom: "top",
    top: "bottom",
    right: "left",
    left: "right",
  };
  if (!fits[preferred] && fits[opposite[preferred]]) return opposite[preferred];
  return preferred;
};

// Align flip: resolved side 의 직교 축 (bottom/top → horizontal, left/right → vertical) 에서
// preferred align 이 잘리고 반대편은 들어가면 반대편 선택. center 는 flip 대상 아님.
const resolveAlign = (
  tr: DOMRect,
  cw: number,
  ch: number,
  side: PopoverSide,
  preferred: PopoverAlign,
): PopoverAlign => {
  if (typeof window === "undefined" || preferred === "center") return preferred;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (side === "bottom" || side === "top") {
    const startFits = tr.left + cw <= vw;
    const endFits = tr.right - cw >= 0;
    if (preferred === "start" && !startFits && endFits) return "end";
    if (preferred === "end" && !endFits && startFits) return "start";
  } else {
    const startFits = tr.top + ch <= vh;
    const endFits = tr.bottom - ch >= 0;
    if (preferred === "start" && !startFits && endFits) return "end";
    if (preferred === "end" && !endFits && startFits) return "start";
  }
  return preferred;
};

const computePosition = (
  triggerEl: HTMLElement,
  contentEl: HTMLElement | null,
  scrollParent: HTMLElement,
  preferredSide: PopoverSide,
  preferredAlign: PopoverAlign,
): { top: number; left: number; side: PopoverSide; align: PopoverAlign } => {
  const tr = triggerEl.getBoundingClientRect();
  const sr = scrollParent.getBoundingClientRect();
  const cw = contentEl?.offsetWidth ?? 0;
  const ch = contentEl?.offsetHeight ?? 0;

  // content size 가 0 이면 (첫 측정 전) flip 판단 무의미 — preferred 그대로.
  const side = cw === 0 && ch === 0 ? preferredSide : resolveSide(tr, cw, ch, preferredSide);
  const align = cw === 0 && ch === 0 ? preferredAlign : resolveAlign(tr, cw, ch, side, preferredAlign);

  // trigger 의 scroll parent 기준 좌표 = viewport delta + scrollParent 의 scroll offset.
  // body 가 scroll parent 인 자리는 scrollLeft/Top 이 보통 0 이지만 안전하게 동일 식.
  const relTop = tr.top - sr.top + scrollParent.scrollTop;
  const relLeft = tr.left - sr.left + scrollParent.scrollLeft;
  const tw = tr.width;
  const th = tr.height;

  let top = 0;
  let left = 0;

  if (side === "bottom") top = relTop + th + GAP_PX;
  else if (side === "top") top = relTop - ch - GAP_PX;
  else if (side === "right") left = relLeft + tw + GAP_PX;
  else if (side === "left") left = relLeft - cw - GAP_PX;

  if (side === "bottom" || side === "top") {
    if (align === "start") left = relLeft;
    else if (align === "center") left = relLeft + tw / 2 - cw / 2;
    else if (align === "end") left = relLeft + tw - cw;
  } else {
    if (align === "start") top = relTop;
    else if (align === "center") top = relTop + th / 2 - ch / 2;
    else if (align === "end") top = relTop + th - ch;
  }

  return { top, left, side, align };
};

type ResolvedPos = { top: number; left: number; side: PopoverSide; align: PopoverAlign };

const PopoverContent = ({
  children,
  className,
  style,
  role = "dialog",
  id,
}: PopoverContentProps) => {
  const { open, side: preferredSide, align: preferredAlign, rootRef, contentRef } = usePopover();
  // 첫 mount 시 content size 모르므로 (0,0) 좌표로 hidden 렌더 → useLayoutEffect 가
  // 측정 + setState → 두 번째 render 에 정좌표 + visible. resolved side/align 도 함께.
  const [pos, setPos] = useState<ResolvedPos | null>(null);
  const [scrollParent, setScrollParent] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setPos(null);
      setScrollParent(null);
      return;
    }
    const root = rootRef.current;
    if (!root) return;
    const sp = findScrollParent(root);
    // scroll parent 에 position 이 static 이면 absolute 좌표가 의도와 어긋남.
    // body 는 default 로 static 이지만 좌표가 0,0 기준이라 viewport 와 동일 — 문제 없음.
    // body 외 scroll parent 는 position:relative 가 필요 — 없으면 강제 부여.
    if (sp !== document.body && getComputedStyle(sp).position === "static") {
      sp.style.position = "relative";
    }
    setScrollParent(sp);
    setPos(computePosition(root, contentRef.current, sp, preferredSide, preferredAlign));
  }, [open, preferredSide, preferredAlign, rootRef, contentRef]);

  if (!open) return null;
  if (typeof document === "undefined") return null;
  if (!scrollParent) {
    // 첫 layoutEffect 전 — 측정용 hidden render 자리 (scroll parent 아직 모름,
    // 임시로 body 사용. 즉시 setState 가 진짜 scroll parent 로 갈아끼움).
    return createPortal(
      <Box
        ref={contentRef}
        role={role}
        id={id}
        data-side={preferredSide}
        data-align={preferredAlign}
        className={joinClass(popoverContent, className)}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          visibility: "hidden",
          ...style,
        }}
      >
        {children}
      </Box>,
      document.body,
    );
  }

  return createPortal(
    <Box
      ref={contentRef}
      role={role}
      id={id}
      data-side={pos?.side ?? preferredSide}
      data-align={pos?.align ?? preferredAlign}
      className={joinClass(popoverContent, className)}
      style={{
        position: "absolute",
        top: pos?.top ?? 0,
        left: pos?.left ?? 0,
        visibility: pos ? "visible" : "hidden",
        ...style,
      }}
    >
      {children}
    </Box>,
    scrollParent,
  );
};

export const Popover = Object.assign(PopoverRoot, {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
});

export type PopoverProps = PopoverRootProps;
