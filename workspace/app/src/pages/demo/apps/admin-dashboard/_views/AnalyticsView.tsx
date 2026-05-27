// Analytics — KPI + 추이 차트 + 분포. 기간 Select 가 차트를 실제로 바꾼다.

import { useMemo, useState } from "react";

import {
  AreaChart,
  BarChart,
  Button,
  Card,
  DonutChart,
  Grid,
  LineChart,
  Plot,
  Select,
  Stack,
  StatCard,
  Text,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { CUSTOMERS, weeklyTrend } from "../_data";

export const AnalyticsView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const [range, setRange] = useState("12");
  const n = Number(range);

  const revenue = useMemo(() => weeklyTrend(11, 60, 28).slice(-n), [n]);
  const signups = useMemo(() => weeklyTrend(12, 30, 16).slice(-n), [n]);
  const activeT = useMemo(() => weeklyTrend(13, 70, 14).slice(-n), [n]);

  const countryDist = useMemo(() => {
    const top = ["KR", "US", "JP", "DE", "GB"] as const;
    const colors = ["primary", "sage", "sky", "mustard", "rust"] as const;
    return top.map((cc, i) => ({
      label: cc,
      value: CUSTOMERS.filter((c) => c.country === cc).length,
      color: colors[i]!,
    }));
  }, []);

  const sum = revenue.reduce((s, v) => s + v, 0);

  return (
    <Stack gap="md">
      <ViewHeader
        crumbs={["Workspace", "Analytics"]}
        title="분석"
        subtitle="제품 · 매출 지표"
        actions={
          <>
            <Select
              value={range}
              onValueChange={setRange}
              options={[
                { value: "4", label: "최근 4주" },
                { value: "8", label: "최근 8주" },
                { value: "12", label: "최근 12주" },
              ]}
            />
            <Button
              color="stone"
              variant="outline"
              onClick={() => onToast("리포트를 이메일로 예약했습니다", "success")}
            >
              리포트 예약
            </Button>
          </>
        }
      />

      <Grid columns={{ mobile: 2, tablet: 4 }} columnGap="sm" rowGap="sm">
        <StatCard padding="sm" label="매출 (기간)" value={`$${(sum * 100).toLocaleString()}`} delta="+9.4%" trend="up" />
        <StatCard padding="sm" label="신규 가입" value={signups.reduce((s, v) => s + v, 0)} delta="+4.1%" trend="up" />
        <StatCard padding="sm" label="평균 활성" value={`${Math.round(activeT.reduce((s, v) => s + v, 0) / activeT.length)}%`} trend="flat" />
        <StatCard padding="sm" label="LTV" value="$1,840" delta="+$120" trend="up" />
      </Grid>

      <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="sm" rowGap="sm">
        <Card padding="md">
          <Stack gap="md">
            <Text variant="h4" as="h3">매출</Text>
            <BarChart size="md" series={[{ label: "매출", data: revenue }]} />
          </Stack>
        </Card>
        <Card padding="md">
          <Stack gap="md">
            <Text variant="h4" as="h3">신규 가입</Text>
            <LineChart size="md" showDots series={[{ label: "가입", color: "sage", data: signups }]} />
          </Stack>
        </Card>
      </Grid>

      <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="sm" rowGap="sm">
        <Card padding="md">
          <Stack gap="md">
            <Text variant="h4" as="h3">활성 사용자</Text>
            <AreaChart size="md" series={[{ label: "활성", color: "sky", data: activeT }]} />
          </Stack>
        </Card>
        <Card padding="md">
          <Stack gap="md">
            <Text variant="h4" as="h3">국가 분포</Text>
            <DonutChart size="md" segments={countryDist} showLegend />
          </Stack>
        </Card>
      </Grid>

      <Card padding="md">
        <Stack gap="md">
          <Text variant="h4" as="h3">성장 모델</Text>
          <Plot
            size="md"
            xDomain={[0, n]}
            functions={[
              {
                label: "모델 60·e^0.07x",
                color: "primary",
                fn: (x) => 60 * Math.exp(0.07 * x),
              },
            ]}
            series={[
              {
                label: "실측 매출",
                color: "sage",
                data: revenue.map((y, i) => ({ x: i, y })),
              },
            ]}
            points={[{ x: n, y: 60 * Math.exp(0.07 * n), color: "primary", label: "예측" }]}
            showLegend
          />
        </Stack>
      </Card>
    </Stack>
  );
};
