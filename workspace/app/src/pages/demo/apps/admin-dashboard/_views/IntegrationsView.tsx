// Integrations — 연결 토글 카드 그리드 + 검색.

import { useMemo, useState } from "react";

import {
  Badge,
  Box,
  Button,
  Card,
  Grid,
  Icon,
  IconBox,
  Inline,
  SearchInput,
  Stack,
  Switch,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";

import { ViewHeader } from "../_parts/ViewHeader";
import { INTEGRATIONS, type Integration } from "../_data";

export const IntegrationsView = ({
  onToast,
}: {
  onToast: (msg: string, status?: "success" | "info") => void;
}) => {
  const [items, setItems] = useState<Integration[]>(INTEGRATIONS);
  const [q, setQ] = useState("");

  const shown = useMemo(
    () =>
      items.filter(
        (i) =>
          i.name.toLowerCase().includes(q.toLowerCase()) ||
          i.category.toLowerCase().includes(q.toLowerCase()),
      ),
    [items, q],
  );
  const connected = items.filter((i) => i.connected).length;

  return (
    <Stack gap="md">
      <ViewHeader
        crumbs={["Account", "Integrations"]}
        title="연동"
        subtitle={`${connected} / ${items.length}개 연결됨`}
        actions={
          <Box maxWidth="full" style={{ width: "18rem" }}>
            <SearchInput value={q} onValueChange={setQ} placeholder="연동 검색" />
          </Box>
        }
      />

      <Grid columns={{ mobile: 1, tablet: 2, desktop: 3 }} columnGap="sm" rowGap="sm">
        {shown.map((it) => (
          <Card key={it.id} padding="sm">
            <Stack gap="sm">
              <Inline gap="sm" align="center" justify="between">
                <Inline gap="sm" align="center">
                  <IconBox color="subtle" variant="solid" size="md" radius="md">
                    <Icon size="sm">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 9h6v6H9z" />
                    </Icon>
                  </IconBox>
                  <Stack gap="xs">
                    <Text variant="body" weight="medium">{it.name}</Text>
                    <Tag size="xs" color="stone" variant="outline">{it.category}</Tag>
                  </Stack>
                </Inline>
                {it.connected && <Badge color="sage" variant="plain">연결됨</Badge>}
              </Inline>
              <Text variant="caption" muted>{it.desc}</Text>
              <Inline gap="sm" align="center" justify="between">
                <Switch
                  checked={it.connected}
                  onChange={(e) => {
                    const on = (e.target as HTMLInputElement).checked;
                    setItems((p) =>
                      p.map((x) => (x.id === it.id ? { ...x, connected: on } : x)),
                    );
                    onToast(`${it.name} ${on ? "연결됨" : "해제됨"}`, on ? "success" : "info");
                  }}
                >
                  {it.connected ? "활성" : "비활성"}
                </Switch>
                <Button
                  color="stone"
                  variant="ghost"
                  size="sm"
                  onClick={() => onToast(`${it.name} 설정 열림`, "info")}
                >
                  설정
                </Button>
              </Inline>
            </Stack>
          </Card>
        ))}
      </Grid>
    </Stack>
  );
};
