// Analytics — editorial ViewHeader(유지) + gapless 터미널 Frame(KPI ribbon + 차트 패널).
// 헤더는 그대로, 그 아래 구성요소만 flush hairline 으로 묶는다 (과하지 않게).

import { useMemo, useState } from "react";

import {
  AreaChart,
  BarChart,
  Box,
  Button,
  Divider,
  DonutChart,
  Inline,
  LineChart,
  Plot,
  Select,
  Stack,
  Text,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { Bar, Frame, MONO } from "../_parts/terminal";
import { CUSTOMERS, weeklyTrend } from "../_data";

const Stat = ({
  label,
  value,
  delta,
  color,
}: {
  label: string;
  value: string | number;
  delta?: string;
  color?: "sage" | "rust";
}) => (
  <Box grow paddingX="md" paddingY="md">
    <Stack gap="xs">
      <Text variant="overline" muted>{label}</Text>
      <Inline gap="sm" align="baseline" justify="between">
        <Text variant="h2" as="p" style={{ ...MONO, lineHeight: 1 }}>{value}</Text>
        {delta && <Text variant="caption" weight="semibold" color={color} style={MONO}>{delta}</Text>}
      </Inline>
    </Stack>
  </Box>
);

// 차트 패널 — mono Head + flush 차트. Frame 안에서 hairline 으로만 나뉜다.
const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Box grow minWidth="0">
    <Bar title={title} />
    <Divider />
    <Box padding="md">{children}</Box>
  </Box>
);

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
            <Button color="stone" variant="outline" onClick={() => onToast("리포트를 이메일로 예약했습니다", "success")}>
              리포트 예약
            </Button>
          </>
        }
      />

      <Frame>
        {/* KPI ribbon */}
        <Inline align="stretch" wrap={false}>
          <Stat label="매출 (기간)" value={`$${(sum * 100).toLocaleString()}`} delta="▲ +9.4%" color="sage" />
          <Divider orientation="vertical" />
          <Stat label="신규 가입" value={signups.reduce((s, v) => s + v, 0)} delta="▲ +4.1%" color="sage" />
          <Divider orientation="vertical" />
          <Stat label="평균 활성" value={`${Math.round(activeT.reduce((s, v) => s + v, 0) / activeT.length)}%`} />
          <Divider orientation="vertical" />
          <Stat label="LTV" value="$1,840" delta="▲ +$120" color="sage" />
        </Inline>
        <Divider />

        {/* charts — flush 2-col, hairline 분할 */}
        <Inline align="stretch" wrap={false}>
          <Panel title="매출 / REVENUE"><BarChart size="md" series={[{ label: "매출", data: revenue }]} /></Panel>
          <Divider orientation="vertical" />
          <Panel title="신규 가입 / SIGNUPS"><LineChart size="md" showDots series={[{ label: "가입", color: "sage", data: signups }]} /></Panel>
        </Inline>
        <Divider />
        <Inline align="stretch" wrap={false}>
          <Panel title="활성 사용자 / ACTIVE"><AreaChart size="md" series={[{ label: "활성", color: "sky", data: activeT }]} /></Panel>
          <Divider orientation="vertical" />
          <Panel title="국가 분포 / GEO"><DonutChart size="md" segments={countryDist} showLegend /></Panel>
        </Inline>
        <Divider />

        {/* growth model — full width */}
        <Bar title="성장 모델 / GROWTH MODEL" />
        <Divider />
        <Box padding="md">
          <Plot
            size="md"
            xDomain={[0, n]}
            functions={[{ label: "모델 60·e^0.07x", color: "primary", fn: (x) => 60 * Math.exp(0.07 * x) }]}
            series={[{ label: "실측 매출", color: "sage", data: revenue.map((y, i) => ({ x: i, y })) }]}
            points={[{ x: n, y: 60 * Math.exp(0.07 * n), color: "primary", label: "예측" }]}
            showLegend
          />
        </Box>
      </Frame>
    </Stack>
  );
};
