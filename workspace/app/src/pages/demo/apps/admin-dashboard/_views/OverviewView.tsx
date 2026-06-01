// Overview — Dense Terminal (gapless). 하나의 프레임 안에서 모든 섹션이 간격 0 으로
// 밀착하고 hairline(Divider)로만 나뉜다. 카드·radius·여백 없음 — Bloomberg 식 단일 격자.

import {
  AreaChart,
  Box,
  Button,
  Divider,
  Dot,
  Inline,
  Stack,
  Table,
  Tabs,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";
import { useState } from "react";

import { CUSTOMERS, ORDERS, totals, weeklyTrend } from "../_data";

const MONO = { fontFamily: tokens.font.mono, fontVariantNumeric: "tabular-nums" as const };

const ACTIVITY = [
  { t: "14:37", who: "Jules Marin", what: "→ Scale 업그레이드" },
  { t: "14:19", who: "Northwind", what: "인보이스 결제" },
  { t: "13:41", who: "Maya Kim", what: "팀에 2명 초대" },
  { t: "11:38", who: "Cobalt", what: "trial 만료 임박" },
  { t: "어제", who: "Ferndale", what: "구독 취소" },
];

// 섹션 헤더 바 — subtle bg + mono overline. 모든 패널이 공유하는 한 결.
const Head = ({ title, right }: { title: string; right?: React.ReactNode }) => (
  <Box color="subtle" paddingX="md" paddingY="xs">
    <Inline gap="sm" align="center" justify="between">
      <Text variant="overline" muted>{title}</Text>
      {right}
    </Inline>
  </Box>
);

const statusColor = (s: string) =>
  s === "paid" ? "sage" : s === "pending" ? "mustard" : s === "failed" ? "rust" : undefined;

export const OverviewView = ({ onNav }: { onNav: (id: string) => void }) => {
  const t = totals();
  const [tab, setTab] = useState("rev");
  const plan = (["Free", "Pro", "Scale", "Enterprise"] as const).map((p) => ({
    label: p,
    n: CUSTOMERS.filter((c) => c.plan === p).length,
  }));
  const recent = [...ORDERS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const KPI = [
    { k: "고객 CUSTOMERS", v: t.customers.toLocaleString(), d: "▲ +18 이번 주", c: "sage" as const },
    { k: "MRR", v: `$${t.mrr.toLocaleString()}`, d: "▲ +6.2%", c: "sage" as const },
    { k: "활성 ACTIVE", v: t.active.toLocaleString(), d: `→ ${t.trials} trial`, c: undefined },
    { k: "이탈 CHURN", v: `${t.churnRate}%`, d: "▼ −0.4%", c: "rust" as const },
  ];

  return (
    // 단일 프레임 — radius + clip 으로 외곽만 둥글고 내부는 전부 flush.
    // shrink=false: scroll 컨테이너 안에서 clip Box 가 눌려 잘리지 않게.
    <Box color="elevated" variant="solid" radius="md" clip shrink={false}>
      {/* status strip */}
      <Box color="subtle" paddingX="md" paddingY="xs">
        <Inline gap="md" align="center" justify="between" wrap>
          <Inline gap="md" align="center" wrap>
            <Text variant="overline" style={{ letterSpacing: "0.08em" }}>STUDIO//ADMIN</Text>
            <Text variant="overline" muted>WORKSPACE 박재원</Text>
            <Text variant="overline" muted style={MONO}>PERIOD 2026-05-18</Text>
            <Text variant="overline" muted style={MONO}>SYNC 14:41:02</Text>
          </Inline>
          <Inline gap="md" align="center">
            <Text variant="overline" muted>OVERVIEW</Text>
            <Inline gap="xs" align="center">
              <Dot color="sage" size="xs" />
              <Text variant="overline" muted>LIVE</Text>
            </Inline>
          </Inline>
        </Inline>
      </Box>
      <Divider />

      {/* KPI ribbon */}
      <Inline align="stretch" wrap={false}>
        {KPI.flatMap((s, i) => [
          i > 0 ? <Divider key={`d${i}`} orientation="vertical" /> : null,
          <Box key={s.k} grow paddingX="md" paddingY="md">
            <Stack gap="xs">
              <Text variant="overline" muted>{s.k}</Text>
              <Text variant="h1" as="p" style={{ ...MONO, lineHeight: 1 }}>{s.v}</Text>
              <Text variant="caption" weight="semibold" color={s.c} muted={!s.c} style={MONO}>{s.d}</Text>
            </Stack>
          </Box>,
        ]).filter(Boolean)}
      </Inline>
      <Divider />

      {/* alert strip — flush mustard tonal */}
      <Box color="mustard" variant="plain" paddingX="md" paddingY="sm">
        <Inline gap="sm" align="center">
          <Text as="span" variant="body" weight="bold" color="rust" style={MONO}>3</Text>
          <Text variant="caption">결제 실패 — 카드 만료 추정 · 24h 내 자동 재시도</Text>
          <Box grow />
          <Button color="mustard" variant="ghost" size="xs" onClick={() => onNav("orders")}>주문 보기 →</Button>
        </Inline>
      </Box>
      <Divider />

      {/* growth | plan + activity */}
      <Inline align="stretch" wrap={false}>
        <Box grow minWidth="0">
          <Head
            title="성장 추이 / REVENUE · 12W"
            right={
              <Tabs value={tab} onValueChange={setTab}>
                <Tabs.List>
                  <Tabs.Trigger value="rev">매출</Tabs.Trigger>
                  <Tabs.Trigger value="cus">고객</Tabs.Trigger>
                  <Tabs.Trigger value="act">활성</Tabs.Trigger>
                </Tabs.List>
              </Tabs>
            }
          />
          <Divider />
          <Box padding="sm">
            <AreaChart
              size="md"
              series={[
                {
                  data:
                    tab === "rev" ? weeklyTrend(1, 60, 30)
                    : tab === "cus" ? weeklyTrend(2, 40, 18)
                    : weeklyTrend(3, 80, 12),
                },
              ]}
              categories={Array.from({ length: 12 }, (_, i) => `W${i + 1}`)}
            />
          </Box>
        </Box>

        <Divider orientation="vertical" />

        <Box width="xl" shrink={false}>
          <Head title="플랜 분포" right={<Text variant="overline" muted style={MONO}>N=214</Text>} />
          <Divider />
          <Table density="compact">
            <Table.Head>
              <Table.Row>
                <Table.HeaderCell>plan</Table.HeaderCell>
                <Table.HeaderCell>n</Table.HeaderCell>
                <Table.HeaderCell>%</Table.HeaderCell>
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {plan.map((p) => (
                <Table.Row key={p.label}>
                  <Table.Cell>
                    <Inline gap="sm" align="center">
                      <Box color="primary" style={{ height: "8px", width: `${p.n}px`, maxWidth: "56px", borderRadius: "2px" }} />
                      {p.label}
                    </Inline>
                  </Table.Cell>
                  <Table.Cell>{p.n}</Table.Cell>
                  <Table.Cell>{Math.round((p.n / t.customers) * 100)}%</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
          <Divider />
          <Head title="활동 LOG" />
          <Divider />
          <Box>
            {ACTIVITY.flatMap((a, i) => [
              i > 0 ? <Divider key={`ld${i}`} /> : null,
              <Box key={a.who} paddingX="md" paddingY="xs">
                <Inline gap="sm" align="baseline">
                  <Text variant="caption" muted style={{ ...MONO, minWidth: "40px" }}>{a.t}</Text>
                  <Text variant="caption">
                    <Text as="span" variant="caption" weight="semibold" color="primary">{a.who}</Text>{" "}
                    {a.what}
                  </Text>
                </Inline>
              </Box>,
            ]).filter(Boolean)}
          </Box>
        </Box>
      </Inline>
      <Divider />

      {/* orders — dense, flush */}
      <Head
        title="최근 주문 / ORDERS"
        right={<Button color="stone" variant="ghost" size="xs" onClick={() => onNav("orders")}>전체 →</Button>}
      />
      <Divider />
      <Table density="compact">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>order</Table.HeaderCell>
            <Table.HeaderCell>customer</Table.HeaderCell>
            <Table.HeaderCell>date</Table.HeaderCell>
            <Table.HeaderCell>amount</Table.HeaderCell>
            <Table.HeaderCell>status</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {recent.map((o) => (
            <Table.Row key={o.id}>
              <Table.Cell><Text as="span" variant="body" style={MONO}>{o.id}</Text></Table.Cell>
              <Table.Cell><Text as="span" variant="body" weight="medium">{o.customer}</Text></Table.Cell>
              <Table.Cell><Text as="span" variant="caption" muted style={MONO}>{o.date}</Text></Table.Cell>
              <Table.Cell style={{ textAlign: "right" }}><Text as="span" variant="body" weight="semibold" style={MONO}>${o.amount}</Text></Table.Cell>
              <Table.Cell style={{ textAlign: "right" }}>
                <Text as="span" variant="overline" color={statusColor(o.status)} muted={!statusColor(o.status)}>{o.status}</Text>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Box>
  );
};
