// Billing — 플랜 · 사용량 · 결제수단 · 인보이스 테이블 (PDF 다운로드 토스트).

import {
  Badge,
  Button,
  Card,
  DataTable,
  Divider,
  Grid,
  Inline,
  ProgressBar,
  Stack,
  Text,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { INVOICES, type Invoice, totals } from "../_data";

export const BillingView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const t = totals();
  return (
    <Stack gap="md">
      <ViewHeader
        crumbs={["Account", "Billing"]}
        title="결제"
        subtitle="플랜 · 사용량 · 인보이스"
        actions={
          <Button color="primary" onClick={() => onToast("플랜 변경 패널 열림", "info")}>
            플랜 변경
          </Button>
        }
      />

      <Grid columns={{ mobile: 1, tablet: 3 }} columnGap="sm" rowGap="sm">
        <Card padding="sm">
          <Stack gap="sm">
            <Text variant="overline" muted>현재 플랜</Text>
            <Inline gap="sm" align="center">
              <Text variant="h3" as="p">Scale</Text>
              <Badge color="primary" variant="solid">active</Badge>
            </Inline>
            <Text variant="caption" muted>$99 / seat · 다음 결제 2026-06-18</Text>
          </Stack>
        </Card>
        <Card padding="sm">
          <Stack gap="sm">
            <Text variant="overline" muted>시트 사용</Text>
            <Inline gap="sm" justify="between">
              <Text variant="caption">활성 멤버</Text>
              <Text variant="caption" muted>5 / 20</Text>
            </Inline>
            <ProgressBar value={25} />
            <Inline gap="sm" justify="between">
              <Text variant="caption">API 호출</Text>
              <Text variant="caption" muted>184k / 500k</Text>
            </Inline>
            <ProgressBar value={37} />
          </Stack>
        </Card>
        <Card padding="sm">
          <Stack gap="sm">
            <Text variant="overline" muted>결제 수단</Text>
            <Inline gap="sm" align="center">
              <Text variant="body" weight="medium">Visa ···· 4242</Text>
            </Inline>
            <Text variant="caption" muted>만료 09/28</Text>
            <Button color="stone" variant="outline" size="sm" onClick={() => onToast("결제수단 업데이트 폼 열림", "info")}>
              업데이트
            </Button>
          </Stack>
        </Card>
      </Grid>

      <Card padding="sm">
        <Stack gap="sm">
          <Inline gap="sm" align="center" justify="between">
            <Text variant="h4" as="h3">인보이스</Text>
            <Text variant="caption" muted>현재 MRR ${t.mrr.toLocaleString()}</Text>
          </Inline>
          <Divider />
          <DataTable<Invoice>
            rowKey={(r) => r.id}
            data={INVOICES}
            columns={[
              { key: "id", header: "번호" },
              { key: "date", header: "발행일" },
              { key: "amount", header: "금액", align: "right", render: (r) => `$${r.amount.toLocaleString()}` },
              {
                key: "status",
                header: "상태",
                render: (r) => (
                  <Badge color={r.status === "paid" ? "sage" : "mustard"} variant="plain">
                    {r.status}
                  </Badge>
                ),
              },
              {
                key: "dl",
                header: "",
                align: "right",
                render: (r) => (
                  <Button
                    color="stone"
                    variant="ghost"
                    size="sm"
                    onClick={() => onToast(`${r.id}.pdf 다운로드 시작`, "success")}
                  >
                    PDF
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
