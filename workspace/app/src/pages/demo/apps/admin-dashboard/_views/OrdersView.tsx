// Orders — 주문 DataTable + 상태 탭 필터 + 합계 + CSV.

import { useMemo, useState } from "react";

import {
  Badge,
  Button,
  Card,
  Grid,
  Stack,
  StatCard,
  Tabs,
  Text,
  DataTable,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { ORDERS, type Order, type OrderStatus } from "../_data";
import { downloadCsv, toCsv } from "../_csv";

const COLOR: Record<OrderStatus, "sage" | "mustard" | "sky" | "rust"> = {
  paid: "sage",
  pending: "mustard",
  refunded: "sky",
  failed: "rust",
};

const PAGE = 14;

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
    <Stack gap="md">
      <ViewHeader
        crumbs={["Workspace", "Orders"]}
        title="주문"
        subtitle={`${ORDERS.length}건 · 결제 합계 $${sum.toLocaleString()}`}
        actions={
          <Button
            color="stone"
            variant="outline"
            size="sm"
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
            CSV 내보내기
          </Button>
        }
      />

      <Grid columns={{ mobile: 2, tablet: 4 }} columnGap="sm" rowGap="sm">
        <StatCard padding="sm" label="총 주문" value={ORDERS.length} />
        <StatCard padding="sm" label="결제 완료" value={ORDERS.filter((o) => o.status === "paid").length} trend="up" />
        <StatCard padding="sm" label="실패" value={ORDERS.filter((o) => o.status === "failed").length} trend="down" />
        <StatCard padding="sm" label="매출" value={`$${sum.toLocaleString()}`} delta="paid only" trend="flat" />
      </Grid>

      <Card padding="sm">
        <Stack gap="sm">
          <Tabs value={tab} onValueChange={(v) => { setTab(v); setPage(1); }}>
            <Tabs.List>
              <Tabs.Trigger value="all">전체</Tabs.Trigger>
              <Tabs.Trigger value="paid">결제</Tabs.Trigger>
              <Tabs.Trigger value="pending">대기</Tabs.Trigger>
              <Tabs.Trigger value="refunded">환불</Tabs.Trigger>
              <Tabs.Trigger value="failed">실패</Tabs.Trigger>
            </Tabs.List>
          </Tabs>
          <DataTable<Order>
            density="compact"
            rowKey={(r) => r.id}
            data={pageRows}
            page={safe}
            pageCount={pageCount}
            onPageChange={setPage}
            emptyMessage="해당 상태의 주문이 없습니다."
            columns={[
              { key: "id", header: "주문 ID", render: (r) => <Text variant="caption" weight="medium">{r.id}</Text> },
              { key: "customer", header: "고객" },
              { key: "method", header: "수단" },
              { key: "date", header: "날짜" },
              { key: "amount", header: "금액", align: "right", render: (r) => `$${r.amount}` },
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
        </Stack>
      </Card>
    </Stack>
  );
};
