// DataTable — Table + Pagination + Toolbar + selection + sort indicators.
// 정렬·페이지·선택은 consumer 가 owner (data 도 consumer 가 sort/slice).
// DataTable 는 시각 + 이벤트 raise.
//
// Column width 어휘 (DataTable 자기 어휘 — Layout 시스템과 분리):
//   - 생략         = content-driven (브라우저 default · 지금까지 동작)
//   - "xs..xl"     = Layout ladder 의 *절대 폭* 재사용 (xs=4rem … xl=24rem)
//   - "fill"       = 남는 공간을 다른 fill column 과 균등 분배
//   한 column 이라도 width 가 명시되면 table-layout: fixed 로 전환.
//   selection checkbox column 은 시스템 자동 (자기 자리).

import type { CSSProperties, ReactNode } from "react";

import { Box } from "../primitives";
import { Checkbox, Icon } from "../atoms";
import { Pagination } from "../molecules/Pagination";
import { joinClass } from "../internal/joinClass";
import { tokens } from "../tokens";
import type { LayoutLadderSize } from "../tokens";

import { Table } from "./Table";
import { tableCompact } from "./Table.css";
import {
  dataTableFooter,
  dataTableRoot,
  dataTableSelectCol,
  dataTableSortButton,
  dataTableSortIcon,
  dataTableToolbar,
} from "./DataTable.css";

export type DataTableSortDir = "asc" | "desc";

// column.width 어휘 — DataTable 자기 자리 (Layout 시스템과 분리).
export type DataTableColumnWidth = LayoutLadderSize | "fill";

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  // row → cell content. 없으면 (row as any)[key].
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  // 정렬 우측 정렬할 때 (number 등)
  align?: "left" | "right" | "center";
  // 컬럼 폭 어휘. 생략 = content-driven.
  width?: DataTableColumnWidth;
};

export type DataTableProps<T> = {
  columns: ReadonlyArray<DataTableColumn<T>>;
  data: ReadonlyArray<T>;
  rowKey: (row: T) => string;

  // toolbar (search / filters / actions)
  toolbar?: ReactNode;
  // toolbar 우측 영역 (별도 컬럼; toolbar 와 동시 가능)
  toolbarEnd?: ReactNode;

  // sort
  sortBy?: string;
  sortDir?: DataTableSortDir;
  onSortChange?: (key: string, dir: DataTableSortDir) => void;

  // pagination
  page?: number;
  pageCount?: number;
  onPageChange?: (page: number) => void;

  // selection
  selectable?: boolean;
  selectedKeys?: ReadonlyArray<string>;
  onSelectionChange?: (keys: string[]) => void;

  // empty state
  emptyMessage?: ReactNode;

  // 행 밀도. compact = vertical padding md→xs (행이 많은 데이터 표).
  density?: "comfortable" | "compact";

  className?: string;
  style?: CSSProperties;
};

export const DataTable = <T,>({
  columns,
  data,
  rowKey,
  toolbar,
  toolbarEnd,
  sortBy,
  sortDir,
  onSortChange,
  page,
  pageCount,
  onPageChange,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
  emptyMessage = "No data",
  density = "comfortable",
  className,
  style,
}: DataTableProps<T>) => {
  const allSelected = selectable && data.length > 0 && data.every((r) => selectedKeys.includes(rowKey(r)));

  const toggleAll = () => {
    if (!onSelectionChange) return;
    if (allSelected) onSelectionChange([]);
    else onSelectionChange(data.map((r) => rowKey(r)));
  };

  const toggleRow = (k: string) => {
    if (!onSelectionChange) return;
    const set = new Set(selectedKeys);
    if (set.has(k)) set.delete(k);
    else set.add(k);
    onSelectionChange([...set]);
  };

  const handleSort = (col: DataTableColumn<T>) => {
    if (!col.sortable || !onSortChange) return;
    if (sortBy === col.key) {
      onSortChange(col.key, sortDir === "asc" ? "desc" : "asc");
    } else {
      onSortChange(col.key, "asc");
    }
  };

  // width 어휘 → CSS width 번역.
  //   ladder → tokens.shapes.width.{size}.layout   (절대 폭)
  //   "fill" → 자기 자리 명시 안 함 (fixed-layout 의 남는 공간 균등 분배)
  // 한 column 이라도 width 가 명시되면 table-layout: fixed 로 전환.
  const widthToCss = (w: DataTableColumnWidth | undefined): string | undefined => {
    if (!w || w === "fill") return undefined;
    return tokens.shapes.width[w].layout;
  };
  const hasWidthHint = columns.some((c) => c.width !== undefined);

  return (
    <Box className={joinClass(dataTableRoot, className)} style={style}>
      {(toolbar || toolbarEnd) && (
        <Box className={dataTableToolbar}>
          <Box>{toolbar}</Box>
          <Box>{toolbarEnd}</Box>
        </Box>
      )}

      <Table
        className={density === "compact" ? tableCompact : undefined}
        style={hasWidthHint ? { tableLayout: "fixed" } : undefined}
      >
        {hasWidthHint && (
          <Table.ColGroup>
            {selectable && <Table.Col className={dataTableSelectCol} />}
            {columns.map((col) => (
              <Table.Col key={col.key} style={{ width: widthToCss(col.width) }} />
            ))}
          </Table.ColGroup>
        )}
        <Table.Head>
          <Table.Row>
            {selectable && (
              <Table.HeaderCell>
                <Checkbox checked={allSelected} onChange={toggleAll} aria-label="Select all" />
              </Table.HeaderCell>
            )}
            {columns.map((col) => {
              // aria-sort — sortable column 만 active/none 표시. 정렬 의미를 보조기술에 노출.
              const ariaSort: "ascending" | "descending" | "none" | undefined = col.sortable
                ? sortBy === col.key && sortDir === "asc"
                  ? "ascending"
                  : sortBy === col.key && sortDir === "desc"
                    ? "descending"
                    : "none"
                : undefined;
              return (
              <Table.HeaderCell key={col.key} aria-sort={ariaSort} style={col.align ? { textAlign: col.align } : undefined}>
                {col.sortable ? (
                  <Box
                    as="button"
                    type="button"
                    onClick={() => handleSort(col)}
                    className={dataTableSortButton}
                  >
                    {col.header}
                    <Box as="span" className={dataTableSortIcon}>
                      <Icon size="sm">
                        {sortBy === col.key && sortDir === "asc" ? (
                          <polyline points="6 15 12 9 18 15" />
                        ) : sortBy === col.key && sortDir === "desc" ? (
                          <polyline points="6 9 12 15 18 9" />
                        ) : (
                          <>
                            <polyline points="7 11 12 6 17 11" />
                            <polyline points="7 13 12 18 17 13" />
                          </>
                        )}
                      </Icon>
                    </Box>
                  </Box>
                ) : (
                  col.header
                )}
              </Table.HeaderCell>
              );
            })}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.length === 0 ? (
            <Table.Row>
              <Table.Cell colSpan={columns.length + (selectable ? 1 : 0)} style={{ textAlign: "center" }}>
                {emptyMessage}
              </Table.Cell>
            </Table.Row>
          ) : (
            data.map((row) => {
              const k = rowKey(row);
              const isSelected = selectedKeys.includes(k);
              return (
                <Table.Row key={k}>
                  {selectable && (
                    <Table.Cell>
                      <Checkbox
                        checked={isSelected}
                        onChange={() => toggleRow(k)}
                        aria-label="Select row"
                      />
                    </Table.Cell>
                  )}
                  {columns.map((col) => (
                    <Table.Cell key={col.key} style={col.align ? { textAlign: col.align } : undefined}>
                      {col.render ? col.render(row) : (row as Record<string, ReactNode>)[col.key]}
                    </Table.Cell>
                  ))}
                </Table.Row>
              );
            })
          )}
        </Table.Body>
      </Table>

      {page !== undefined && pageCount !== undefined && onPageChange && (
        <Box className={dataTableFooter}>
          <Box />
          <Pagination page={page} pageCount={pageCount} onPageChange={onPageChange} />
        </Box>
      )}
    </Box>
  );
};
