// Pagination — page numbers + prev/next.
// API: page (1-based) · pageCount · onPageChange. siblings 옵션으로 표시 페이지 범위 조정.

import type { CSSProperties } from "react";

import { Inline } from "../primitives";
import { IconButton, Button } from "../atoms";
import type { LayoutableProps } from "../resolvers/layout";

export type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  // 현재 page 양 옆 표시 개수. default 1 → 1 ... 4 [5] 6 ... 10.
  siblings?: number;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
} & LayoutableProps;

// page 시퀀스 — siblings + first/last + ellipsis.
// 예: page=5, count=10, siblings=1 → [1, '…', 4, 5, 6, '…', 10]
const buildPages = (page: number, count: number, siblings: number): Array<number | "ellipsis"> => {
  if (count <= 1) return [1];
  const range: Array<number | "ellipsis"> = [];
  const start = Math.max(2, page - siblings);
  const end = Math.min(count - 1, page + siblings);

  range.push(1);
  if (start > 2) range.push("ellipsis");
  for (let i = start; i <= end; i++) range.push(i);
  if (end < count - 1) range.push("ellipsis");
  if (count > 1) range.push(count);
  return range;
};

export const Pagination = ({
  page,
  pageCount,
  onPageChange,
  siblings = 1,
  disabled,
  className,
  style,
  ...layoutRest
}: PaginationProps) => {
  const pages = buildPages(page, pageCount, siblings);

  return (
    <Inline gap="xs" align="center" className={className} style={style} {...layoutRest}>
      <IconButton
        size="sm"
        variant="ghost"
        color="stone"
        aria-label="Previous page"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <polyline points="15 18 9 12 15 6" />
      </IconButton>
      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <Button
            key={`e-${i}`}
            size="sm"
            variant="ghost"
            color="stone"
            disabled
            aria-hidden="true"
          >
            …
          </Button>
        ) : (
          <Button
            key={p}
            size="sm"
            variant={p === page ? "solid" : "ghost"}
            color={p === page ? "primary" : "stone"}
            disabled={disabled}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
          >
            {p}
          </Button>
        ),
      )}
      <IconButton
        size="sm"
        variant="ghost"
        color="stone"
        aria-label="Next page"
        disabled={disabled || page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <polyline points="9 18 15 12 9 6" />
      </IconButton>
    </Inline>
  );
};
