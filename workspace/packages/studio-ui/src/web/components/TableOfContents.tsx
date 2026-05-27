// TableOfContents — sticky TOC + scroll spy.
// items: [{ id, label, level }]. IntersectionObserver 로 보이는 heading 의 id 를 active.

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Box } from "../primitives";
import { Link } from "../atoms";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import { tocItem, tocLevel, tocList, tocRoot, tocTitle } from "./TableOfContents.css";

// active 항목이 가장자리 mask 페이드에 가리지 않도록 확보하는 여백 (px).
const SCROLL_PAD = 24;

type TocOverflow = "none" | "top" | "bottom" | "both";

export type TableOfContentsItem = {
  id: string;
  label: ReactNode;
  level?: 2 | 3 | 4;
};

export type TableOfContentsProps = {
  items: ReadonlyArray<TableOfContentsItem>;
  title?: ReactNode;
  // scroll spy 비활성 자리.
  spy?: boolean;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

export const TableOfContents = ({
  items,
  title = "On this page",
  spy = true,
  className,
  style,
  ...layoutRest
}: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [overflow, setOverflow] = useState<TocOverflow>("none");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!spy || typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        // 가장 위에 있는 visible 의 target id 를 active.
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const top = visible[0]?.target as HTMLElement | undefined;
        if (top) setActiveId(top.id);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items, spy]);

  // 잘린 방향 추적 — mask 페이드를 숨은 내용이 있는 가장자리에만 적용.
  const syncOverflow = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight > 1;
    if (!scrollable) {
      setOverflow("none");
      return;
    }
    const atTop = el.scrollTop <= 1;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    setOverflow(atTop ? "bottom" : atBottom ? "top" : "both");
  }, []);

  useEffect(() => {
    syncOverflow();
    if (typeof window === "undefined") return;
    const el = listRef.current;
    const ro = el ? new ResizeObserver(syncOverflow) : null;
    ro?.observe(el!);
    window.addEventListener("resize", syncOverflow);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncOverflow);
    };
  }, [syncOverflow, items]);

  // scroll spy 의 active 항목을 목록 안에서 보이게 유지 — TOC 가 읽기 흐름을 따라옴.
  useEffect(() => {
    const el = listRef.current;
    if (!el || activeId == null) return;
    const active = el.querySelector<HTMLElement>('[data-active="true"]');
    if (!active) return;
    const viewTop = el.scrollTop;
    const viewBottom = viewTop + el.clientHeight;
    const itemTop = active.offsetTop;
    const itemBottom = itemTop + active.offsetHeight;
    let next = viewTop;
    if (itemTop - SCROLL_PAD < viewTop) next = itemTop - SCROLL_PAD;
    else if (itemBottom + SCROLL_PAD > viewBottom)
      next = itemBottom + SCROLL_PAD - el.clientHeight;
    if (next === viewTop) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: next, behavior: reduce ? "auto" : "smooth" });
  }, [activeId]);

  return (
    <Box as="nav" aria-label="Table of contents" className={joinClass(tocRoot, className)} style={style} {...layoutRest}>
      {title && <Box className={tocTitle}>{title}</Box>}
      <Box ref={listRef} className={tocList} data-overflow={overflow} onScroll={syncOverflow}>
        {items.map((it) => {
          const level = (it.level ?? 2) as 2 | 3 | 4;
          return (
            <Link
              key={it.id}
              href={`#${it.id}`}
              color="stone"
              underline="hover"
              className={joinClass(tocItem, tocLevel[level])}
              data-active={activeId === it.id}
            >
              {it.label}
            </Link>
          );
        })}
      </Box>
    </Box>
  );
};
