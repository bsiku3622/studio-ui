// 결과 표 — 밀도 높은 DataTable. 정렬·페이지네이션·북마크·상세.

import {
  Badge,
  Box,
  Button,
  Card,
  DataTable,
  IconButton,
  Inline,
  Stack,
  Tag,
  Text,
  type DataTableSortDir,
} from "@studio-baeks/studio-ui";

import type { Section } from "../_data";

const PAGE = 12;

export const ResultsTable = ({
  rows,
  sortBy,
  sortDir,
  onSort,
  page,
  onPage,
  saved,
  onToggleSave,
  onOpen,
}: {
  rows: Section[];
  sortBy: string;
  sortDir: DataTableSortDir;
  onSort: (k: string, d: DataTableSortDir) => void;
  page: number;
  onPage: (p: number) => void;
  saved: Set<string>;
  onToggleSave: (id: string) => void;
  onOpen: (s: Section) => void;
}) => {
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE));
  const safe = Math.min(page, pageCount);
  const pageRows = rows.slice((safe - 1) * PAGE, safe * PAGE);

  return (
    <Card padding="sm">
      <Stack gap="sm">
        <Text variant="caption" muted>
          {rows.length.toLocaleString()}개 분반 · {safe}/{pageCount} 페이지
        </Text>
        <DataTable<Section>
          density="compact"
          rowKey={(r) => r.id}
          data={pageRows}
          sortBy={sortBy}
          sortDir={sortDir}
          onSortChange={onSort}
          page={safe}
          pageCount={pageCount}
          onPageChange={onPage}
          emptyMessage="조건에 맞는 분반이 없습니다."
          columns={[
            {
              key: "save",
              header: "",
              render: (r) => (
                <IconButton
                  color={saved.has(r.id) ? "mustard" : "stone"}
                  variant="ghost"
                  size="sm"
                  aria-label="북마크"
                  onClick={() => onToggleSave(r.id)}
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </IconButton>
              ),
            },
            {
              key: "name",
              header: "과목",
              sortable: true,
              render: (r) => (
                <Stack gap="xs">
                  <Text variant="caption" weight="medium">
                    {r.name}
                  </Text>
                  <Text variant="caption" muted>
                    {r.code} · {r.instructor}
                  </Text>
                </Stack>
              ),
            },
            { key: "dept", header: "학과", sortable: true },
            {
              key: "modality",
              header: "형태",
              render: (r) => (
                <Tag size="xs" color="stone" variant="outline">
                  {r.modality}
                </Tag>
              ),
            },
            {
              key: "enrolled",
              header: "충원",
              align: "right",
              sortable: true,
              render: (r) => {
                const pct = Math.round((r.enrolled / r.capacity) * 100);
                return (
                  <Inline gap="sm" align="center" justify="end">
                    <Text variant="caption">
                      {r.enrolled}/{r.capacity}
                    </Text>
                    <Box
                      color="subtle"
                      radius="sm"
                      style={{ width: "3rem", height: "0.4rem", overflow: "hidden" }}
                    >
                      <Box
                        color={pct >= 95 ? "rust" : pct >= 70 ? "mustard" : "sage"}
                        variant="solid"
                        radius="sm"
                        style={{ width: `${pct}%`, height: "100%" }}
                      />
                    </Box>
                  </Inline>
                );
              },
            },
            {
              key: "rating",
              header: "평점",
              align: "right",
              sortable: true,
              render: (r) => (
                <Badge
                  color={r.rating >= 4.5 ? "sage" : r.rating >= 4 ? "sky" : "stone"}
                  variant="plain"
                >
                  {r.rating.toFixed(1)}
                </Badge>
              ),
            },
            {
              key: "x",
              header: "",
              align: "right",
              render: (r) => (
                <Button color="stone" variant="ghost" size="sm" onClick={() => onOpen(r)}>
                  상세
                </Button>
              ),
            },
          ]}
        />
      </Stack>
    </Card>
  );
};
