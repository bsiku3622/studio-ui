// /demo/responsive — Adaptive Navigation Demo.
// 같은 페이지가 viewport 폭에 따라 sidebar → top tabs → bottom-nav 로 변형.
// 우측 stage 의 width 를 토글하면 navigation 패턴이 실시간으로 바뀜.
//
// stage 안의 세 shell (Sidebar/Tabs/Bottom) 은 *Frame 합성이 아니라 직접 조립.
// AppFrame 의 chrome 은 useBreakpoint (window 폭) + 100dvh 에 의존 — 고정 폭/
// 높이 stage 안에 끼울 수 없다. 본 데모는 같은 *시스템 컴포넌트* (Sidebar ·
// Navbar · Dock) 를 *컨테이너 폭* 으로 다르게 조합하는 *manual recipe* 자리.

import { useState } from "react";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Dock,
  Grid,
  Icon,
  IconButton,
  Inline,
  Navbar,
  NavItem,
  PageFrame,
  Sidebar,
  Stack,
  StatCard,
  Tag,
  Section,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";

// breakpoint 어휘 — sidebar (≥1024) · tabs (≥640) · bottom-nav (<640)
type Pattern = "sidebar" | "tabs" | "bottom";

const patternFor = (width: number): Pattern => {
  if (width >= 1024) return "sidebar";
  if (width >= 640) return "tabs";
  return "bottom";
};

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: (
    <Icon size="md">
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v11h14V10" />
    </Icon>
  ) },
  { id: "feed", label: "Feed", icon: (
    <Icon size="md">
      <path d="M4 6h16M4 12h16M4 18h12" />
    </Icon>
  ) },
  { id: "inbox", label: "Inbox", icon: (
    <Icon size="md">
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.5 5h13a2 2 0 0 1 1.8 1.1L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6l1.7-5.9A2 2 0 0 1 5.5 5z" />
    </Icon>
  ) },
  { id: "library", label: "Library", icon: (
    <Icon size="md">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </Icon>
  ) },
  { id: "profile", label: "Profile", icon: (
    <Icon size="md">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </Icon>
  ) },
] as const;

const STAGE_WIDTHS = [
  { label: "Mobile", value: 360 },
  { label: "Tablet", value: 768 },
  { label: "Laptop", value: 1100 },
  { label: "Desktop", value: 1440 },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// stage chrome — 세 패턴

const Content = ({ active }: { active: string }) => {
  const label = NAV_ITEMS.find((n) => n.id === active)?.label ?? "Home";
  return (
    <Stack gap="md" padding="md">
      <Stack gap="xs">
        <Text variant="caption" muted>
          {label} · 5월 12일
        </Text>
        <Text variant="h1" as="h2">
          {label}
        </Text>
      </Stack>
      {/* Inline wrap + grow — viewport 부족 시 자연스럽게 stack. */}
      <Inline gap="sm" wrap>
        <Box grow minWidth="md">
          <StatCard label="Today" value="248" delta="+12.4%" trend="up" />
        </Box>
        <Box grow minWidth="md">
          <StatCard label="Week" value="1.4k" delta="+5.2%" trend="up" />
        </Box>
      </Inline>
      <Card>
        <Stack gap="sm">
          <Inline gap="sm" align="center">
            <Avatar size="sm">박</Avatar>
            <Stack gap="xs">
              <Text variant="body" weight="semibold">
                박세영
              </Text>
              <Text variant="caption" muted>
                새 글을 발행했습니다.
              </Text>
            </Stack>
            <Box style={{ marginLeft: "auto" }}>
              <Badge color="primary" variant="plain">
                new
              </Badge>
            </Box>
          </Inline>
          <Divider />
          <Text variant="body">
            본문 폭 22em — 한 줄에 들어오는 단어 수가 줄자, 문장 호흡이
            느려졌다.
          </Text>
        </Stack>
      </Card>
    </Stack>
  );
};

// Sidebar shell — 시스템 <Sidebar> 컴포넌트가 brand row + Sidebar.Section
// 을 소유 (raw 합성 폐기). 우측 main 은 stage container 가 overflow 처리.
const SidebarShell = ({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) => (
  <Box style={{ height: "100%", display: "grid", gridTemplateColumns: "14rem 1fr" }}>
    <Sidebar>
      <Sidebar.Section>
        <Inline gap="sm" align="center">
          <Avatar size="sm">SB</Avatar>
          <Text variant="body" weight="bold">
            Studio Press
          </Text>
        </Inline>
      </Sidebar.Section>
      <Sidebar.Section>
        {NAV_ITEMS.map((n) => (
          <NavItem
            key={n.id}
            active={active === n.id}
            icon={n.icon}
            onClick={() => onChange(n.id)}
          >
            {n.label}
          </NavItem>
        ))}
      </Sidebar.Section>
    </Sidebar>
    <Box style={{ overflowY: "auto" }}>
      <Content active={active} />
    </Box>
  </Box>
);

const TabsShell = ({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) => (
  <Box style={{ height: "100%", display: "flex", flexDirection: "column" }}>
    {/* Navbar 한 row — brand + nav (NavItem 가로) + actions */}
    <Navbar
      brand={
        <>
          <Avatar size="sm">SB</Avatar>
          <Text variant="body" weight="bold">
            Studio Press
          </Text>
        </>
      }
      nav={
        <Inline gap="xl" align="center" justify="end" wrap width="full">
          {NAV_ITEMS.map((n) => (
            <NavItem
              key={n.id}
              variant="inline"
              active={active === n.id}
              onClick={() => onChange(n.id)}
            >
              {n.label}
            </NavItem>
          ))}
        </Inline>
      }
      actions={
        <IconButton color="stone" variant="ghost" size="sm" aria-label="More">
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </IconButton>
      }
    />
    <Box style={{ flex: 1, overflowY: "auto" }}>
      <Content active={active} />
    </Box>
  </Box>
);

const BottomShell = ({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) => (
  <Box style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
    <Box
      color="elevated"
      paddingX="md"
      paddingY="sm"
      style={{
        borderBottomWidth: 1,
        borderBottomStyle: "solid",
        borderBottomColor: tokens.color.semantic.border,
      }}
    >
      <Inline gap="sm" align="center" justify="between">
        <Text variant="body" weight="bold">
          Studio Press
        </Text>
        <IconButton color="stone" variant="ghost" size="sm" aria-label="Menu">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </IconButton>
      </Inline>
    </Box>
    <Box style={{ flex: 1, overflowY: "auto", position: "relative" }}>
      <Content active={active} />
    </Box>
    {/* 시스템 Dock 컴포넌트 — stage 안 absolute. */}
    <Dock
      floating="absolute"
      items={NAV_ITEMS.map((n) => ({ id: n.id, icon: n.icon, label: n.label }))}
      active={active}
      onActiveChange={onChange}
    />
  </Box>
);

// ─────────────────────────────────────────────────────────────────────────────

const ChromeFor = ({
  pattern,
  active,
  onChange,
}: {
  pattern: Pattern;
  active: string;
  onChange: (id: string) => void;
}) => {
  if (pattern === "sidebar")
    return <SidebarShell active={active} onChange={onChange} />;
  if (pattern === "tabs")
    return <TabsShell active={active} onChange={onChange} />;
  return <BottomShell active={active} onChange={onChange} />;
};

// ─────────────────────────────────────────────────────────────────────────────

const PATTERN_LABEL: Record<Pattern, string> = {
  sidebar: "Sidebar (≥1024)",
  tabs: "Top tabs (≥640)",
  bottom: "Bottom nav (<640)",
};

// ─────────────────────────────────────────────────────────────────────────────

const StageRow = ({
  preset,
  onWidthChange,
  selected,
}: {
  preset: (typeof STAGE_WIDTHS)[number];
  onWidthChange: (w: number) => void;
  selected: boolean;
}) => {
  const pattern = patternFor(preset.value);
  return (
    <Box
      as="button"
      type="button"
      onClick={() => onWidthChange(preset.value)}
      color="elevated"
      padding="sm"
      radius="md"
      style={{
        cursor: "pointer",
        textAlign: "left",
        borderWidth: selected ? 2 : 1,
        borderStyle: "solid",
        borderColor: selected
          ? tokens.color.accent.primary.s500
          : tokens.color.semantic.border,
        fontFamily: "inherit",
      }}
    >
      <Stack gap="xs">
        <Inline gap="sm" align="center" justify="between">
          <Text variant="body" weight={selected ? "semibold" : "normal"}>
            {preset.label}
          </Text>
          <Tag size="xs" color="stone" variant="outline">
            {preset.value}px
          </Tag>
        </Inline>
        <Text variant="caption" muted>
          {PATTERN_LABEL[pattern]}
        </Text>
      </Stack>
    </Box>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

export const ResponsiveLab = () => {
  const [width, setWidth] = useState<number>(1100);
  const [active, setActive] = useState<string>("home");
  const pattern = patternFor(width);

  return (
    <PageFrame>
      <Section paddingY="section">
      <Stack gap="xl">
          <Stack gap="sm">
            <Text variant="display" as="h1">
              Adaptive Navigation
            </Text>
            <Text variant="body" muted>
              같은 IA, 같은 페이지 — viewport 폭이 바뀌면 navigation 패턴이
              바뀝니다. <strong>≥1024 sidebar</strong> ·{" "}
              <strong>≥640 top tabs</strong> ·{" "}
              <strong>&lt;640 bottom nav</strong>.
            </Text>
          </Stack>

          <Grid columns={4} columnGap="md" rowGap="md">
            {STAGE_WIDTHS.map((w) => (
              <StageRow
                key={w.value}
                preset={w}
                onWidthChange={setWidth}
                selected={width === w.value}
              />
            ))}
          </Grid>

          <Card>
            <Stack gap="md">
              <Inline gap="md" align="center" justify="between">
                <Stack gap="xs">
                  <Text variant="overline" muted>
                    Stage
                  </Text>
                  <Inline gap="sm" align="baseline">
                    <Text variant="h2" as="h3">
                      {width}px
                    </Text>
                    <Text variant="caption" muted>
                      → {PATTERN_LABEL[pattern]}
                    </Text>
                  </Inline>
                </Stack>
                <Inline gap="xs">
                  <Button
                    size="sm"
                    color="stone"
                    variant="outline"
                    onClick={() => setWidth(Math.max(320, width - 80))}
                  >
                    − 80
                  </Button>
                  <Button
                    size="sm"
                    color="stone"
                    variant="outline"
                    onClick={() => setWidth(Math.min(1600, width + 80))}
                  >
                    + 80
                  </Button>
                </Inline>
              </Inline>

              {/* stage */}
              <Box
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  background: tokens.color.surface.subtle,
                  borderRadius: "0.75rem",
                  padding: "1rem",
                }}
              >
                <Box
                  color="canvas"
                  radius="md"
                  style={{
                    width: `${width}px`,
                    maxWidth: "100%",
                    height: "560px",
                    overflow: "hidden",
                    borderWidth: 1,
                    borderStyle: "solid",
                    borderColor: tokens.color.semantic.border,
                    boxShadow: tokens.shapes.shadow.md,
                  }}
                >
                  <ChromeFor
                    pattern={pattern}
                    active={active}
                    onChange={setActive}
                  />
                </Box>
              </Box>
            </Stack>
          </Card>

          <Card>
            <Stack gap="md">
              <Text variant="h3" as="h3">
                결정 어휘
              </Text>
              <Grid columns={3} columnGap="md" rowGap="md">
                {(["sidebar", "tabs", "bottom"] as Pattern[]).map((p) => (
                  <Box
                    key={p}
                    color={pattern === p ? "primary" : "elevated"}
                    variant={pattern === p ? "plain" : "solid"}
                    padding="md"
                    radius="md"
                    style={{
                      borderWidth: 1,
                      borderStyle: "solid",
                      borderColor:
                        pattern === p
                          ? tokens.color.accent.primary.s500
                          : tokens.color.semantic.border,
                    }}
                  >
                    <Stack gap="xs">
                      <Text variant="overline" muted>
                        {PATTERN_LABEL[p]}
                      </Text>
                      <Text variant="caption" muted>
                        {p === "sidebar" &&
                          "큰 화면 — IA 전체가 보이고, 본문 폭이 안정"}
                        {p === "tabs" &&
                          "중간 화면 — 가로 탭으로 IA top-level 만 노출"}
                        {p === "bottom" &&
                          "작은 화면 — 엄지로 닿는 자리, 5 자리 한정"}
                      </Text>
                    </Stack>
                  </Box>
                ))}
              </Grid>
            </Stack>
          </Card>

          {/* ───────── Bottom Nav 후보 비교 (prototype, 하드코딩) ───────── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h3" as="h3">
                  Bottom nav — 디자인 후보
                </Text>
                <Text variant="caption" muted>
                  지금 default (Material/iOS 평이한 자리) 외 3 후보. 시각 비교용
                  prototype.
                </Text>
              </Stack>

              <Grid columns={3} columnGap="md" rowGap="md">
                {/* A. Floating Dock */}
                <Stack gap="sm">
                  <Text variant="overline" muted>
                    A · Floating Dock
                  </Text>
                  <Box
                    color="subtle"
                    radius="md"
                    style={{
                      height: "11rem",
                      position: "relative",
                      borderWidth: 1,
                      borderStyle: "solid",
                      borderColor: tokens.color.semantic.border,
                      overflow: "hidden",
                    }}
                  >
                    <Dock
                      floating="absolute"
                      items={NAV_ITEMS.map((n) => ({
                        id: n.id,
                        icon: n.icon,
                        label: n.label,
                      }))}
                      active={NAV_ITEMS[0]?.id}
                    />
                  </Box>
                  <Text variant="caption" muted>
                    가운데 떠있는 dock. radius hero + shadow lg. active = bg
                    pill (tonal). Apple Dock 어휘.
                  </Text>
                </Stack>

                {/* B. Pill Segmented */}
                <Stack gap="sm">
                  <Text variant="overline" muted>
                    B · Pill Segmented
                  </Text>
                  <Box
                    color="subtle"
                    radius="md"
                    style={{
                      height: "11rem",
                      position: "relative",
                      borderWidth: 1,
                      borderStyle: "solid",
                      borderColor: tokens.color.semantic.border,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      color="elevated"
                      paddingX="xs"
                      paddingY="xs"
                      style={{
                        position: "absolute",
                        left: "50%",
                        bottom: "1rem",
                        transform: "translateX(-50%)",
                        borderRadius: "999px",
                        borderWidth: 1,
                        borderStyle: "solid",
                        borderColor: tokens.color.semantic.border,
                      }}
                    >
                      <Inline gap="xs" align="center">
                        {NAV_ITEMS.map((n, i) => {
                          const isActive = i === 0;
                          return (
                            <Box
                              key={n.id}
                              paddingX="sm"
                              paddingY="xs"
                              style={{
                                borderRadius: "999px",
                                background: isActive
                                  ? tokens.color.accent.primary.s100
                                  : "transparent",
                                color: isActive
                                  ? tokens.color.accent.primary.s700
                                  : tokens.color.semantic.fgMuted,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              {n.icon}
                            </Box>
                          );
                        })}
                      </Inline>
                    </Box>
                  </Box>
                  <Text variant="caption" muted>
                    한 묶음 pill. 아이콘만, active = solid primary. Linear /
                    Raycast 어휘. 가장 compact.
                  </Text>
                </Stack>

                {/* C. Underline / Dot */}
                <Stack gap="sm">
                  <Text variant="overline" muted>
                    C · Underline (잡지)
                  </Text>
                  <Box
                    color="subtle"
                    radius="md"
                    style={{
                      height: "11rem",
                      position: "relative",
                      borderWidth: 1,
                      borderStyle: "solid",
                      borderColor: tokens.color.semantic.border,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      color="elevated"
                      paddingY="sm"
                      paddingX="md"
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderTopWidth: 1,
                        borderTopStyle: "solid",
                        borderTopColor: tokens.color.semantic.border,
                      }}
                    >
                      <Inline gap="xs" justify="between">
                        {NAV_ITEMS.map((n, i) => {
                          const isActive = i === 0;
                          return (
                            <Stack
                              key={n.id}
                              gap="xs"
                              align="center"
                              style={{ flex: 1 }}
                            >
                              <Box
                                style={{
                                  color: isActive
                                    ? tokens.color.accent.primary.s500
                                    : tokens.color.semantic.fgMuted,
                                }}
                              >
                                {n.icon}
                              </Box>
                              <Box
                                style={{
                                  width: "0.25rem",
                                  height: "0.25rem",
                                  borderRadius: "999px",
                                  background: isActive
                                    ? tokens.color.accent.primary.s500
                                    : "transparent",
                                }}
                              />
                            </Stack>
                          );
                        })}
                      </Inline>
                    </Box>
                  </Box>
                  <Text variant="caption" muted>
                    라벨 제거 + active 아래 dot. 잡지 footer 어휘. 가장 미니멀.
                  </Text>
                </Stack>
              </Grid>
            </Stack>
          </Card>
      </Stack>
      </Section>
    </PageFrame>
  );
};
