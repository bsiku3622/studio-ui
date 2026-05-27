// Customer 상세 — Drawer.Body 안에 들어가는 본문. App 이 Drawer 껍데기 소유.

import {
  Avatar,
  Badge,
  Button,
  Divider,
  Inline,
  Stack,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";

import type { Customer, CustomerStatus } from "../_data";

const STATUS_COLOR: Record<CustomerStatus, "sage" | "sky" | "mustard" | "stone"> = {
  active: "sage",
  trial: "sky",
  past_due: "mustard",
  churned: "stone",
};

const Row = ({ k, v }: { k: string; v: React.ReactNode }) => (
  <Inline gap="md" align="center" justify="between">
    <Text variant="caption" muted>
      {k}
    </Text>
    <Text variant="caption" weight="medium">
      {v}
    </Text>
  </Inline>
);

export const CustomerDetail = ({
  customer,
  onAction,
}: {
  customer: Customer;
  onAction: (msg: string) => void;
}) => (
  <Stack gap="md">
    <Inline gap="sm" align="center">
      <Avatar size="lg">{customer.name.slice(0, 1)}</Avatar>
      <Stack gap="xs">
        <Text variant="h3" as="h3">
          {customer.name}
        </Text>
        <Text variant="caption" muted>
          {customer.email}
        </Text>
      </Stack>
    </Inline>

    <Inline gap="xs" wrap>
      <Badge color={STATUS_COLOR[customer.status]} variant="plain">
        {customer.status}
      </Badge>
      <Tag size="xs" color="primary" variant="tonal">
        {customer.plan}
      </Tag>
      <Tag size="xs" color="stone" variant="outline">
        {customer.country}
      </Tag>
    </Inline>

    <Divider />

    <Stack gap="sm">
      <Row k="회사" v={customer.company} />
      <Row k="MRR" v={`$${customer.mrr.toLocaleString()}`} />
      <Row k="시트" v={customer.seats} />
      <Row k="가입일" v={customer.joined} />
      <Row k="최근 접속" v={customer.lastSeen} />
      <Row k="ID" v={customer.id} />
    </Stack>

    <Divider />

    <Stack gap="xs">
      <Button
        color="primary"
        width="full"
        onClick={() => onAction(`${customer.name} 에게 메시지를 보냈습니다`)}
      >
        메시지 보내기
      </Button>
      <Inline gap="xs">
        <Button
          color="stone"
          variant="outline"
          width="full"
          onClick={() => onAction(`${customer.name} 플랜 변경 패널 열림`)}
        >
          플랜 변경
        </Button>
        <Button
          color="rust"
          variant="ghost"
          width="full"
          onClick={() => onAction(`${customer.name} 계정을 일시중지했습니다`)}
        >
          일시중지
        </Button>
      </Inline>
    </Stack>
  </Stack>
);
