// Customers — 밀도 높은 DataTable. 검색·필터·정렬·선택·페이지네이션·CSV·행 drawer.

import { useMemo, useState } from "react";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  DataTable,
  Inline,
  SearchInput,
  Select,
  Stack,
  Tag,
  Text,
  type DataTableSortDir,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { CUSTOMERS, type Customer, type CustomerStatus } from "../_data";
import { downloadCsv, toCsv } from "../_csv";

const STATUS_COLOR: Record<CustomerStatus, "sage" | "sky" | "mustard" | "stone"> = {
  active: "sage",
  trial: "sky",
  past_due: "mustard",
  churned: "stone",
};

const PAGE_SIZE = 12;

export const CustomersView = ({
  onOpenCustomer,
  onToast,
}: {
  onOpenCustomer: (c: Customer) => void;
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const [q, setQ] = useState("");
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState("mrr");
  const [sortDir, setSortDir] = useState<DataTableSortDir>("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const rows = CUSTOMERS.filter((c) => {
      if (plan !== "all" && c.plan !== plan) return false;
      if (status !== "all" && c.status !== status) return false;
      if (
        needle &&
        !c.name.toLowerCase().includes(needle) &&
        !c.email.toLowerCase().includes(needle) &&
        !c.company.toLowerCase().includes(needle)
      )
        return false;
      return true;
    });
    rows.sort((a, b) => {
      const av = a[sortBy as keyof Customer];
      const bv = b[sortBy as keyof Customer];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [q, plan, status, sortBy, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const exportCsv = () => {
    const src = selected.length
      ? filtered.filter((c) => selected.includes(c.id))
      : filtered;
    downloadCsv(
      `customers-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(src, [
        { key: "id", header: "ID" },
        { key: "name", header: "Name" },
        { key: "email", header: "Email" },
        { key: "company", header: "Company" },
        { key: "plan", header: "Plan" },
        { key: "status", header: "Status" },
        { key: "mrr", header: "MRR" },
        { key: "country", header: "Country" },
      ]),
    );
    onToast(`${src.length}건을 CSV 로 내보냈습니다`, "success");
  };

  const resetFilters = () => {
    setQ("");
    setPlan("all");
    setStatus("all");
    setPage(1);
    onToast("필터를 초기화했습니다", "info");
  };

  return (
    <Stack gap="md">
      <ViewHeader
        crumbs={["Workspace", "Customers"]}
        title="고객"
        subtitle={`${CUSTOMERS.length.toLocaleString()}명 · ${filtered.length}건 필터됨`}
        actions={
          <>
            <Button color="stone" variant="outline" size="sm" onClick={exportCsv}>
              CSV 내보내기
            </Button>
            <Button color="primary" size="sm" onClick={() => onToast("고객 추가 패널 열림", "info")}>
              + 고객 추가
            </Button>
          </>
        }
      />

      <Card padding="sm">
        <Stack gap="sm">
          <Inline gap="sm" align="center" wrap>
            <Box grow minWidth="lg">
              <SearchInput
                size="sm"
                value={q}
                onValueChange={(v) => {
                  setQ(v);
                  setPage(1);
                }}
                placeholder="이름 · 이메일 · 회사 검색"
              />
            </Box>
            <Select
              size="sm"
              value={plan}
              onValueChange={(v) => {
                setPlan(v);
                setPage(1);
              }}
              options={[
                { value: "all", label: "모든 플랜" },
                { value: "Free", label: "Free" },
                { value: "Pro", label: "Pro" },
                { value: "Scale", label: "Scale" },
                { value: "Enterprise", label: "Enterprise" },
              ]}
            />
            <Select
              size="sm"
              value={status}
              onValueChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
              options={[
                { value: "all", label: "모든 상태" },
                { value: "active", label: "active" },
                { value: "trial", label: "trial" },
                { value: "past_due", label: "past_due" },
                { value: "churned", label: "churned" },
              ]}
            />
            <Button color="stone" variant="ghost" size="sm" onClick={resetFilters}>
              초기화
            </Button>
          </Inline>

          {selected.length > 0 && (
            <Inline gap="sm" align="center">
              <Tag size="xs" color="primary" variant="tonal">
                {selected.length} 선택됨
              </Tag>
              <Button
                color="stone"
                variant="outline"
                size="sm"
                onClick={() => onToast(`${selected.length}명에게 이메일을 보냈습니다`, "success")}
              >
                이메일
              </Button>
              <Button
                color="rust"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onToast(`${selected.length}명을 보관 처리했습니다`, "success");
                  setSelected([]);
                }}
              >
                보관
              </Button>
              <Button color="stone" variant="ghost" size="sm" onClick={() => setSelected([])}>
                선택 해제
              </Button>
            </Inline>
          )}

          <DataTable<Customer>
            density="compact"
            rowKey={(r) => r.id}
            data={pageRows}
            selectable
            selectedKeys={selected}
            onSelectionChange={setSelected}
            sortBy={sortBy}
            sortDir={sortDir}
            onSortChange={(key, dir) => {
              setSortBy(key);
              setSortDir(dir);
            }}
            page={safePage}
            pageCount={pageCount}
            onPageChange={setPage}
            emptyMessage="조건에 맞는 고객이 없습니다."
            columns={[
              {
                key: "name",
                header: "고객",
                sortable: true,
                render: (r) => (
                  <Inline gap="sm" align="center">
                    <Avatar size="sm">{r.name.slice(0, 1)}</Avatar>
                    <Stack gap="xs">
                      <Text variant="caption" weight="medium">
                        {r.name}
                      </Text>
                      <Text variant="caption" muted>
                        {r.email}
                      </Text>
                    </Stack>
                  </Inline>
                ),
              },
              { key: "company", header: "회사", sortable: true },
              {
                key: "plan",
                header: "플랜",
                render: (r) => (
                  <Tag size="xs" color="primary" variant="tonal">
                    {r.plan}
                  </Tag>
                ),
              },
              {
                key: "status",
                header: "상태",
                render: (r) => (
                  <Badge color={STATUS_COLOR[r.status]} variant="plain">
                    {r.status}
                  </Badge>
                ),
              },
              {
                key: "mrr",
                header: "MRR",
                align: "right",
                sortable: true,
                render: (r) => `$${r.mrr.toLocaleString()}`,
              },
              {
                key: "actions",
                header: "",
                align: "right",
                render: (r) => (
                  <Button
                    color="stone"
                    variant="ghost"
                    size="sm"
                    onClick={() => onOpenCustomer(r)}
                  >
                    상세
                  </Button>
                ),
              },
            ]}
          />
        </Stack>
      </Card>
    </Stack>
  );
};
