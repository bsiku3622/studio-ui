// Overview — document-style 대시보드. KPI 패널·차트·리스트가 한 문서 위에 흐른다.
// 각 섹션은 FrameViz (bordered surface + title) 한 묶음. 카드 chrome 최소화 — hairline 위주.

import {
  AlertBanner,
  Avatar,
  Badge,
  Box,
  Button,
  Divider,
  Grid,
  Inline,
  Stack,
  Tabs,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";
import { useState } from "react";

import { AreaChart, DonutChart } from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { CUSTOMERS, ORDERS, totals, weeklyTrend } from "../_data";

const ACTIVITY = [
  { who: "Jules Marin", what: "Scale 플랜으로 업그레이드", when: "4분 전", c: "sage" as const },
  { who: "Northwind", what: "인보이스 #inv_202605 결제", when: "22분 전", c: "primary" as const },
  { who: "Maya Kim", what: "팀에 2명 초대", when: "1시간 전", c: "sky" as const },
  { who: "Cobalt", what: "trial 만료 임박 (2일)", when: "3시간 전", c: "mustard" as const },
  { who: "Ferndale", what: "구독 취소", when: "어제", c: "stone" as const },
];

// FrameViz — bordered container.
// header: eyebrow (overline 11px) + title (h4) + 선택 right slot (Tabs · live pill).
// body + 선택 footer (overline metadata).
// corner brackets · mono 어휘 폐기. 모든 텍스트는 Pretendard sans 시스템.
const FrameViz = ({
  title,
  right,
  footer,
  children,
  flush,
}: {
  title: string;
  right?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  flush?: boolean;
}) => (
  <Box color="elevated" variant="solid" radius="md" clip>
    <Box paddingX="lg" paddingY="md">
      <Inline gap="sm" align="center" justify="between" wrap>
        <Text variant="h4" as="h3">{title}</Text>
        {right}
      </Inline>
    </Box>
    <Divider />
    <Box padding={flush ? undefined : "lg"}>{children}</Box>
    {footer && (
      <>
        <Divider />
        <Box paddingX="lg" paddingY="sm">
          <Inline gap="md" wrap align="center">
            {footer}
          </Inline>
        </Box>
      </>
    )}
  </Box>
);

export const OverviewView = ({ onNav }: { onNav: (id: string) => void }) => {
  const t = totals();
  const [tab, setTab] = useState("rev");
  const planDist = (["Free", "Pro", "Scale", "Enterprise"] as const).map((p, i) => ({
    label: p,
    value: CUSTOMERS.filter((c) => c.plan === p).length,
    color: (["stone", "primary", "sky", "sage"] as const)[i]!,
  }));
  const recent = [...ORDERS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const STATS = [
    { label: "고객", value: t.customers.toLocaleString(), delta: "+18", trend: "up" as const },
    { label: "MRR", value: `$${t.mrr.toLocaleString()}`, delta: "+6.2%", trend: "up" as const },
    { label: "활성", value: t.active.toLocaleString(), delta: `${t.trials} trial`, trend: "flat" as const },
    { label: "이탈률", value: `${t.churnRate}%`, delta: "-0.4%", trend: "down" as const },
  ];

  return (
    <Stack gap="lg">
      <ViewHeader
        crumbs={["Workspace", "Overview"]}
        title="좋은 아침, 박."
        subtitle="2026년 5월 18일 · 실시간 워크스페이스 요약"
        actions={
          <>
            <Button color="stone" variant="outline" onClick={() => onNav("analytics")}>
              리포트
            </Button>
            <Button color="primary" onClick={() => onNav("customers")}>
              고객 보기
            </Button>
          </>
        }
      />

      {/* KPI strip — FrameViz. 4 cell, vertical hairline 분리. */}
      <FrameViz flush title="핵심 지표">
        <Box>
          <Inline align="stretch" wrap={false}>
            {STATS.flatMap((s, i) => [
              i > 0 ? (
                <Divider key={`d-${s.label}`} orientation="vertical" />
              ) : null,
              <Box
                key={s.label}
                grow
                paddingY="md"
                paddingX="md"
              >
                <Stack gap="xs">
                  <Text variant="overline" muted>{s.label}</Text>
                  <Inline align="baseline" justify="between" gap="sm">
                    <Text variant="h2" style={{ lineHeight: 1 }}>{s.value}</Text>
                    <Badge
                      color={s.trend === "up" ? "sage" : s.trend === "down" ? "rust" : "stone"}
                      variant="plain"
                    >
                      {s.delta}
                    </Badge>
                  </Inline>
                </Stack>
              </Box>,
            ]).filter(Boolean)}
          </Inline>
        </Box>
      </FrameViz>

      <AlertBanner
        status="warning"
        title="결제 실패 3건이 검토를 기다립니다."
        action={
          <Button color="mustard" variant="ghost" onClick={() => onNav("orders")}>
            주문 보기
          </Button>
        }
      >
        카드 만료로 추정됩니다. 24시간 내 자동 재시도됩니다.
      </AlertBanner>

      {/* Growth + Plan distribution — simulizer 식 bracketed FrameViz. */}
      <Grid columns={{ mobile: 1, desktop: 3 }} columnGap="md" rowGap="md">
        <Box colSpan={2}>
          <FrameViz
            title="성장 추이"
            right={
              <Tabs value={tab} onValueChange={setTab}>
                <Tabs.List>
                  <Tabs.Trigger value="rev">매출</Tabs.Trigger>
                  <Tabs.Trigger value="cus">고객</Tabs.Trigger>
                  <Tabs.Trigger value="act">활성</Tabs.Trigger>
                </Tabs.List>
              </Tabs>
            }
          >
              <AreaChart
                size="md"
                series={[
                  {
                    label: tab === "rev" ? "매출" : tab === "cus" ? "고객" : "활성",
                    data:
                      tab === "rev"
                        ? weeklyTrend(1, 60, 30)
                        : tab === "cus"
                          ? weeklyTrend(2, 40, 18)
                          : weeklyTrend(3, 80, 12),
                  },
                ]}
                categories={Array.from({ length: 12 }, (_, i) => `W${i + 1}`)}
              />
            </FrameViz>
        </Box>
        <Box>
          <FrameViz title="플랜 분포">
              <DonutChart
                size="md"
                segments={planDist}
                showLegend
                center={t.customers.toLocaleString()}
              />
          </FrameViz>
        </Box>
      </Grid>

      {/* Orders + Activity — FrameViz 어휘로 통일. */}
      <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="md" rowGap="md">
        <FrameViz
          flush
          title="최근 주문"
          right={
            <Button color="stone" variant="ghost" size="sm" onClick={() => onNav("orders")}>
              전체
            </Button>
          }
        >
            <Box>
              {recent.flatMap((o, i) => [
                i > 0 ? <Divider key={`d-${o.id}`} /> : null,
                <Box
                  key={o.id}
                  paddingY="sm"
                  paddingX="md"
                >
                  <Inline gap="sm" align="center" justify="between">
                    <Stack gap="xs">
                      <Text variant="body" weight="medium">{o.customer}</Text>
                      <Text variant="caption" muted>{o.id} · {o.date}</Text>
                    </Stack>
                    <Inline gap="sm" align="center">
                      <Text variant="caption" weight="semibold">${o.amount}</Text>
                      <Badge
                        color={
                          o.status === "paid"
                            ? "sage"
                            : o.status === "pending"
                              ? "mustard"
                              : "rust"
                        }
                        variant="plain"
                      >
                        {o.status}
                      </Badge>
                    </Inline>
                  </Inline>
                </Box>,
              ]).filter(Boolean)}
            </Box>
        </FrameViz>

        <FrameViz flush title="활동">
            <Box>
              {ACTIVITY.flatMap((a, i) => [
                i > 0 ? <Divider key={`d-${a.who + a.when}`} /> : null,
                <Box
                  key={a.who + a.when}
                  paddingY="sm"
                  paddingX="md"
                >
                  <Inline gap="sm" align="center">
                    <Avatar size="sm">{a.who.slice(0, 1)}</Avatar>
                    <Stack gap="xs" grow minWidth="0">
                      <Text variant="caption">
                        <Text as="span" variant="caption" weight="semibold">{a.who}</Text>{" "}
                        {a.what}
                      </Text>
                      <Text variant="caption" muted>{a.when}</Text>
                    </Stack>
                    <Tag size="xs" color={a.c} variant="plain">●</Tag>
                  </Inline>
                </Box>,
              ]).filter(Boolean)}
            </Box>
          </FrameViz>
      </Grid>
    </Stack>
  );
};
