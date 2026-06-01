// Table — Primitive 합성 (polymorphic Box as).
// LayoutableProps forward — Table root 가 자기 자리 결정 가능 (셀/행은 table semantics 가 결정).

import type {
  ColHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  ReactNode,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";

import { Box } from "../primitives";
import { joinClass } from "../internal/joinClass";
import type { LayoutableProps } from "../resolvers/layout";

import { tableCell, tableCompact, tableHeaderCell, tableRoot, tableRow } from "./Table.css";

const TableRoot = ({
  children,
  className,
  style,
  density = "default",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  // 행 밀도 — compact 는 cell vertical padding 을 한 단 조인다 (md→xs, 기존 ladder).
  // DataTable 이 쓰던 tableCompact 를 Table root 에도 노출 (dense 자리, 새 토큰 0).
  density?: "default" | "compact";
} & LayoutableProps &
  Omit<HTMLAttributes<HTMLTableElement>, "children" | "className" | "style" | "color">) => (
  <Box
    as="table"
    className={joinClass(tableRoot, density === "compact" ? tableCompact : undefined, className)}
    style={style}
    {...rest}
  >
    {children}
  </Box>
);

const TableHead = ({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) => (
  <Box as="thead" className={className} style={style}>
    {children}
  </Box>
);

const TableBody = ({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) => (
  <Box as="tbody" className={className} style={style}>
    {children}
  </Box>
);

const TableRow = ({
  children,
  className,
  style,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & Omit<
  HTMLAttributes<HTMLTableRowElement>,
  "children" | "className" | "style" | "color"
>) => (
  <Box as="tr" className={joinClass(tableRow, className)} style={style} {...rest}>
    {children}
  </Box>
);

const TableHeaderCell = ({
  children,
  className,
  style,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & Omit<
  ThHTMLAttributes<HTMLTableCellElement>,
  "children" | "className" | "style" | "color" | "height" | "width"
>) => (
  <Box as="th" className={joinClass(tableHeaderCell, className)} style={style} {...rest}>
    {children}
  </Box>
);

const TableCell = ({
  children,
  className,
  style,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
} & Omit<
  TdHTMLAttributes<HTMLTableCellElement>,
  "children" | "className" | "style" | "color" | "height" | "width"
>) => (
  <Box as="td" className={joinClass(tableCell, className)} style={style} {...rest}>
    {children}
  </Box>
);

// ColGroup · Col — column 폭을 *colgroup 레벨* 로 지정하는 자리.
// DataTable 의 column.width 어휘가 이 자리로 번역됨.
// raw <colgroup> · <col> 직접 사용은 절대 규칙 3 위반 → 이 sub-component 로만.
const TableColGroup = ({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) => (
  <Box as="colgroup" className={className} style={style}>
    {children}
  </Box>
);

const TableCol = ({
  className,
  style,
  ...rest
}: {
  className?: string;
  style?: CSSProperties;
} & Omit<
  ColHTMLAttributes<HTMLTableColElement>,
  "className" | "style" | "color" | "width"
>) => (
  <Box as="col" className={className} style={style} {...rest} />
);

export const Table = Object.assign(TableRoot, {
  ColGroup: TableColGroup,
  Col: TableCol,
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
});
