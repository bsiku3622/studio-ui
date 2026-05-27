// /demo/a11y — Keyboard Navigation Viewer + Focus Ring Inspector.
// Tab · Shift+Tab · Enter · Esc · 화살표 키 이동을 시각화.
// 마지막 누른 키, focus 가 머무는 자리, focus ring 의 가시성을 한 페이지에서 검증.

import { useEffect, useRef, useState } from "react";

import {
  AlertBanner,
  Avatar,
  Badge,
  Box,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Chip,
  Divider,
  Field,
  Grid,
  Inline,
  Kbd,
  Label,
  Link,
  NavItem,
  PageFrame,
  Pagination,
  Section,
  Select,
  Stack,
  Switch,
  Tabs,
  Tag,
  Text,
  TextField,
  tokens,
} from "@studio-baeks/studio-ui";

const KEYS = [
  { key: "Tab", desc: "다음 focusable 자리로" },
  { key: "Shift + Tab", desc: "이전 focusable 자리로" },
  { key: "Enter", desc: "활성 요소 실행" },
  { key: "Space", desc: "토글 (checkbox · switch)" },
  { key: "Esc", desc: "overlay · menu 닫기" },
  { key: "↑ ↓ ← →", desc: "menu · tabs · radio · pagination 이동" },
];

// ─────────────────────────────────────────────────────────────────────────────

export const A11yLab = () => {
  const [lastKey, setLastKey] = useState<string>("—");
  const [lastTarget, setLastTarget] = useState<string>("—");
  const [tabOrder, setTabOrder] = useState<string[]>([]);
  const [tabIdx, setTabIdx] = useState(0);
  const [pageNum, setPageNum] = useState(3);
  const [selectValue, setSelectValue] = useState<string>();
  const [demoTab, setDemoTab] = useState("a");
  const trapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const parts: string[] = [];
      if (e.metaKey) parts.push("⌘");
      if (e.ctrlKey) parts.push("Ctrl");
      if (e.altKey) parts.push("Alt");
      if (e.shiftKey) parts.push("⇧");
      const k = e.key === " " ? "Space" : e.key;
      parts.push(k);
      setLastKey(parts.join(" + "));
    };
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const label =
        t.getAttribute("aria-label") ||
        t.getAttribute("data-focus-name") ||
        t.textContent?.slice(0, 40) ||
        t.tagName.toLowerCase();
      setLastTarget(label.trim() || t.tagName.toLowerCase());
      setTabOrder((prev) => {
        const next = [...prev, label.trim() || t.tagName.toLowerCase()];
        return next.slice(-12);
      });
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return (
    <PageFrame>
      <Section paddingY="section">
      <Stack gap="xl">
          <Stack gap="sm">
            <Text variant="display" as="h1">
              Accessibility — Keyboard Nav
            </Text>
            <Text variant="body" muted>
              마우스를 *놓고* Tab · 화살표 · Enter 만 써보세요. focus 가 가는
              자리, 마지막 누른 키, focus ring 의 가시성을 동시에 검증합니다.
            </Text>
          </Stack>

          {/* ─── live monitor ─── */}
          <Box
            color="elevated"
            radius="lg"
            padding="lg"
            style={{
              position: "sticky",
              top: "1rem",
              zIndex: 10,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: tokens.color.semantic.border,
              boxShadow: tokens.shapes.shadow.md,
            }}
          >
            <Grid columns={3} columnGap="lg" rowGap="md">
              <Stack gap="xs">
                <Text variant="overline" muted>
                  Last key
                </Text>
                <Inline gap="xs">
                  {lastKey.split(" + ").map((k, i) => (
                    <Kbd key={i}>{k}</Kbd>
                  ))}
                </Inline>
              </Stack>
              <Stack gap="xs">
                <Text variant="overline" muted>
                  Focused element
                </Text>
                <Text variant="body" weight="semibold">
                  {lastTarget}
                </Text>
              </Stack>
              <Stack gap="xs">
                <Text variant="overline" muted>
                  Recent tab order
                </Text>
                <Inline gap="xs" wrap>
                  {tabOrder.length === 0 ? (
                    <Text variant="caption" muted>
                      아직 focus 없음
                    </Text>
                  ) : (
                    tabOrder.map((t, i) => (
                      <Tag
                        key={i}
                        size="xs"
                        color={i === tabOrder.length - 1 ? "primary" : "stone"}
                        variant={
                          i === tabOrder.length - 1 ? "plain" : "outline"
                        }
                      >
                        {t.slice(0, 14)}
                      </Tag>
                    ))
                  )}
                </Inline>
              </Stack>
            </Grid>
          </Box>

          {/* ─── key reference ─── */}
          <Card>
            <Stack gap="md">
              <Text variant="h2" as="h2">
                Key 어휘
              </Text>
              <Grid columns={3} columnGap="md" rowGap="md">
                {KEYS.map((k) => (
                  <Inline key={k.key} gap="sm" align="center">
                    <Inline gap="xs">
                      {k.key.split(" + ").map((s) => (
                        <Kbd key={s}>{s}</Kbd>
                      ))}
                    </Inline>
                    <Text variant="caption" muted>
                      {k.desc}
                    </Text>
                  </Inline>
                ))}
              </Grid>
            </Stack>
          </Card>

          {/* ─── Tab order playground ─── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  Tab order — interactive
                </Text>
                <Text variant="caption" muted>
                  Tab 키로 1 → 12 까지 순서대로 이동하는지 확인.
                </Text>
              </Stack>
              <Grid columns={4} columnGap="md" rowGap="md">
                <Button data-focus-name="1: Save" color="primary">
                  1 — Save
                </Button>
                <Button
                  data-focus-name="2: Cancel"
                  color="stone"
                  variant="outline"
                >
                  2 — Cancel
                </Button>
                <Field
                  data-focus-name="3: email"
                  placeholder="3 — email"
                />
                <Select
                  data-focus-name="4: plan"
                  value={selectValue}
                  onValueChange={setSelectValue}
                  options={[
                    { value: "s", label: "Starter" },
                    { value: "p", label: "Pro" },
                  ]}
                  placeholder="4 — plan"
                />
                <Checkbox data-focus-name="5: agree">5 — agree</Checkbox>
                <Switch data-focus-name="6: dark">6 — dark</Switch>
                <Link data-focus-name="7: docs" href="#">
                  7 — docs link
                </Link>
                <Chip data-focus-name="8: chip" onClick={() => setTabIdx(8)}>
                  8 — chip
                </Chip>
                <NavItem data-focus-name="9: home">9 — home nav</NavItem>
                <Button
                  data-focus-name="10: ghost"
                  color="stone"
                  variant="ghost"
                >
                  10 — ghost
                </Button>
                <Button data-focus-name="11: disabled" disabled>
                  11 — disabled (skip)
                </Button>
                <Button data-focus-name="12: end" color="primary" variant="plain">
                  12 — end
                </Button>
              </Grid>
            </Stack>
          </Card>

          {/* ─── Focus ring inspector ─── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  Focus ring — 가시성 비교
                </Text>
                <Text variant="caption" muted>
                  variant × color 마다 ring 이 *충분히* 보이는지. 각 행은 모두
                  같은 token (
                  <code>--studio-ui-system-border-focus</code>
                  ) 을 사용합니다.
                </Text>
              </Stack>
              <Grid columns={4} columnGap="md" rowGap="md">
                {(["solid", "tonal", "plain", "outline", "ghost"] as const).map((v) => (
                  <Stack gap="sm" key={v}>
                    <Text variant="overline" muted>
                      {v}
                    </Text>
                    <Button color="primary" variant={v}>
                      primary
                    </Button>
                    <Button color="rust" variant={v}>
                      rust
                    </Button>
                    <Button color="sage" variant={v}>
                      sage
                    </Button>
                    <Button color="stone" variant={v}>
                      stone
                    </Button>
                  </Stack>
                ))}
              </Grid>
              <Divider />
              <Inline gap="md" align="center" wrap>
                <Field placeholder="text field focus" />
                <Field placeholder="error focus" status="error" />
                <TextField label="labeled" placeholder="labeled focus" />
                <Checkbox>checkbox focus</Checkbox>
                <Switch>switch focus</Switch>
              </Inline>
            </Stack>
          </Card>

          {/* ─── Arrow-key navigation ─── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  화살표 키 — Tabs · Pagination · Breadcrumb
                </Text>
                <Text variant="caption" muted>
                  Tabs 안에서 ← →, Pagination 안에서 ← → 가 동작하는지.
                </Text>
              </Stack>
              <Tabs value={demoTab} onValueChange={setDemoTab}>
                <Tabs.List>
                  <Tabs.Trigger value="a">Daily</Tabs.Trigger>
                  <Tabs.Trigger value="b">Weekly</Tabs.Trigger>
                  <Tabs.Trigger value="c">Monthly</Tabs.Trigger>
                  <Tabs.Trigger value="d">Yearly</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Panel value="a">
                  <Box padding="md">
                    <Text variant="body">Daily 패널 — Tab 으로 안으로 들어와도 좋음.</Text>
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="b">
                  <Box padding="md">
                    <Text variant="body">Weekly 패널</Text>
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="c">
                  <Box padding="md">
                    <Text variant="body">Monthly 패널</Text>
                  </Box>
                </Tabs.Panel>
                <Tabs.Panel value="d">
                  <Box padding="md">
                    <Text variant="body">Yearly 패널</Text>
                  </Box>
                </Tabs.Panel>
              </Tabs>
              <Pagination
                page={pageNum}
                pageCount={20}
                onPageChange={setPageNum}
              />
              <Breadcrumb
                items={[
                  { label: "Home", href: "#" },
                  { label: "Docs", href: "#" },
                  { label: "Accessibility" },
                ]}
              />
            </Stack>
          </Card>

          {/* ─── Skip-to-content + landmarks ─── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  Skip link · Landmarks
                </Text>
                <Text variant="caption" muted>
                  실제 page chrome 의 landmark 구조와 skip-to-content 의 자리.
                </Text>
              </Stack>
              <AlertBanner status="warning" title="Skip to content — 시스템에 미정 자리">
                키보드 사용자가 nav 를 건너뛰고 본문으로 바로 갈 수 있는{" "}
                <Kbd>Skip to content</Kbd> 링크는 *접근성 표준 자리* 입니다.
                Studio UI 에서는 <code>AppShell</code> 또는{" "}
                <code>StudioUIProvider</code> 가 *자동 부착* 하는 게 정직한
                자리지만 *지금 시스템에는 구현되지 않음*. 미래 결정 자리.
              </AlertBanner>
              <Box
                ref={trapRef}
                tabIndex={-1}
                color="subtle"
                padding="md"
                radius="md"
                data-focus-name="landmark sandbox"
              >
                <Grid columns={4} columnGap="md" rowGap="md">
                  <Stack gap="xs">
                    <Text variant="overline" muted>
                      header
                    </Text>
                    <Box color="elevated" padding="sm" radius="sm">
                      <Inline gap="sm">
                        <Avatar size="sm">SB</Avatar>
                        <Text variant="caption">brand</Text>
                      </Inline>
                    </Box>
                  </Stack>
                  <Stack gap="xs">
                    <Text variant="overline" muted>
                      nav
                    </Text>
                    <Stack gap="xs">
                      <NavItem>Dashboard</NavItem>
                      <NavItem active>A11y</NavItem>
                    </Stack>
                  </Stack>
                  <Stack gap="xs">
                    <Text variant="overline" muted>
                      main
                    </Text>
                    <Text variant="caption" muted>
                      페이지 본문 (자리)
                    </Text>
                  </Stack>
                  <Stack gap="xs">
                    <Text variant="overline" muted>
                      footer
                    </Text>
                    <Text variant="caption" muted>
                      © 2026
                    </Text>
                  </Stack>
                </Grid>
              </Box>
            </Stack>
          </Card>

          {/* ─── Form a11y ─── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  Form — label · helper · error
                </Text>
                <Text variant="caption" muted>
                  Label 클릭이 input 으로 focus 를 옮기는지, error 메시지가
                  ARIA 로 연결되는지.
                </Text>
              </Stack>
              <Grid columns={2} columnGap="lg" rowGap="md">
                <Stack gap="sm">
                  <Label htmlFor="a11y-email">이메일</Label>
                  <Field
                    id="a11y-email"
                    type="email"
                    placeholder="you@studio.dev"
                    data-focus-name="email"
                  />
                </Stack>
                <Stack gap="sm">
                  <TextField
                    label="비밀번호"
                    type="password"
                    status="error"
                    helper="8 자 이상이어야 합니다"
                    placeholder="••••••"
                    data-focus-name="password"
                  />
                </Stack>
              </Grid>
              <Inline gap="sm" justify="end">
                <Button color="stone" variant="ghost">
                  Cancel
                </Button>
                <Button color="primary">Sign in</Button>
              </Inline>
            </Stack>
          </Card>

          <Inline gap="sm" align="center">
            <Badge color="sage" variant="plain">
              tabIdx: {tabIdx}
            </Badge>
            <Text variant="caption" muted>
              focus 흐름이 부자연스러우면 — 그 자리가 시스템의 빈 자리입니다.
            </Text>
          </Inline>
      </Stack>
      </Section>
    </PageFrame>
  );
};
