// Orders — gapless 터미널. stat ribbon + 상태 탭 + 주문 DataTable + CSV.

import { useMemo, useState } from "react";

import {
  Badge,
  Box,
  Button,
  Divider,
  Inline,
  Stack,
  Tabs,
  Text,
  DataTable,
} from "@studio-baeks/studio-ui";

import { Bar, Frame, MONO } from "../_parts/terminal";
import { ORDERS, type Order, type OrderStatus } from "../_data";
import { downloadCsv, toCsv } from "../_csv";

const COLOR: Record<OrderStatus, "sage" | "mustard" | "sky" | "rust"> = {
  paid: "sage",
  pending: "mustard",
  refunded: "sky",
  failed: "rust",
};

const PAGE = 14;

const Stat = ({ label, value, color }: { label: string; value: string | number; color?: "sage" | "rust" }) => (
  <Box grow paddingX="md" paddingY="sm">
    <Stack gap="xs">
      <Text variant="overline" muted>{label}</Text>
      <Text variant="h3" as="p" color={color} style={{ ...MONO, lineHeight: 1 }}>{value}</Text>
    </Stack>
  </Box>
);

export const OrdersView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);

  const rows = useMemo(
    () =>
      [...ORDERS]
        .filter((o) => tab === "all" || o.status === tab)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [tab],
  );

  const sum = rows.reduce((s, o) => s + (o.status === "paid" ? o.amount : 0), 0);
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE));
  const safe = Math.min(page, pageCount);
  const pageRows = rows.slice((safe - 1) * PAGE, safe * PAGE);

  return (
    <Frame>
      <Bar
        title="주문 / ORDERS"
        sub={`${ORDERS.length} · paid $${sum.toLocaleString()}`}
        right={
          <Button
            color="stone"
            variant="outline"
            size="xs"
            onClick={() => {
              downloadCsv(
                "orders.csv",
                toCsv(rows, [
                  { key: "id", header: "ID" },
                  { key: "customer", header: "Customer" },
                  { key: "amount", header: "Amount" },
                  { key: "status", header: "Status" },
                  { key: "method", header: "Method" },
                  { key: "date", header: "Date" },
                ]),
              );
              onToast(`${rows.length}건을 CSV 로 내보냈습니다`, "success");
            }}
          >
            CSV
          </Button>
        }
      />
      <Divider />

      <Inline align="stretch" wrap={false}>
        <Stat label="총 주문" value={ORDERS.length} />
        <Divider orientation="vertical" />
        <Stat label="결제 완료" value={ORDERS.filter((o) => o.status === "paid").length} color="sage" />
        <Divider orientation="vertical" />
        <Stat label="실패" value={ORDERS.filter((o) => o.status === "failed").length} color="rust" />
        <Divider orientation="vertical" />
        <Stat label="매출 PAID" value={`$${sum.toLocaleString()}`} />
      </Inline>
      <Divider />

      <Box paddingX="md" paddingY="xs">
        <Tabs value={tab} onValueChange={(v) => { setTab(v); setPage(1); }}>
          <Tabs.List>
            <Tabs.Trigger value="all">전체</Tabs.Trigger>
            <Tabs.Trigger value="paid">결제</Tabs.Trigger>
            <Tabs.Trigger value="pending">대기</Tabs.Trigger>
            <Tabs.Trigger value="refunded">환불</Tabs.Trigger>
            <Tabs.Trigger value="failed">실패</Tabs.Trigger>
          </Tabs.List>
        </Tabs>
      </Box>
      <Divider />

      <DataTable<Order>
        density="compact"
        rowKey={(r) => r.id}
        data={pageRows}
        page={safe}
        pageCount={pageCount}
        onPageChange={setPage}
        emptyMessage="해당 상태의 주문이 없습니다."
        columns={[
          { key: "id", header: "주문 ID", render: (r) => <Text as="span" variant="caption" style={MONO}>{r.id}</Text> },
          { key: "customer", header: "고객" },
          { key: "method", header: "수단" },
          { key: "date", header: "날짜", render: (r) => <Text as="span" variant="caption" muted style={MONO}>{r.date}</Text> },
          { key: "amount", header: "금액", align: "right", render: (r) => <Text as="span" variant="caption" weight="semibold" style={MONO}>${r.amount}</Text> },
          {
            key: "status",
            header: "상태",
            render: (r) => (
              <Badge color={COLOR[r.status]} variant="plain">
                {r.status}
              </Badge>
            ),
          },
        ]}
      />
    </Frame>
  );
};
