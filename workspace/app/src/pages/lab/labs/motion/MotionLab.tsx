// /demo/motion — Motion timing · role gallery.
// 6 motion role (hover · focus · press · state · enter · exit) 을 시각화.
// Trigger 버튼 한 번에 모든 role 을 나란히 재생.

import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  Icon,
  Inline,
  PageFrame,
  ProgressBar,
  Spinner,
  Stack,
  Switch,
  Tag,
  Section,
  Text,
} from "@studio-baeks/studio-ui";

import { tokens } from "@studio-baeks/studio-ui";

// ─────────────────────────────────────────────────────────────────────────────

const ROLES = [
  { id: "hover", purpose: "마우스 hover 응답" },
  { id: "focus", purpose: "focus 가 진입할 때" },
  { id: "press", purpose: "눌렀다 떼는 순간 — instant" },
  { id: "state", purpose: "활성/비활성 같은 일반 state 전환" },
  { id: "enter", purpose: "DOM 에 새로 등장 — decelerate" },
  { id: "exit", purpose: "DOM 에서 사라짐 — accelerate" },
] as const;

const DURATIONS = [
  { id: "instant", value: "0ms" },
  { id: "fast", value: "80ms" },
  { id: "base", value: "160ms" },
  { id: "moderate", value: "240ms" },
  { id: "slow", value: "360ms" },
] as const;

const EASINGS = [
  { id: "standard", value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  { id: "decelerate", value: "cubic-bezier(0, 0, 0.2, 1)" },
  { id: "accelerate", value: "cubic-bezier(0.4, 0, 1, 1)" },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// 한 role 의 시각화 — 사각형이 좌→우로 이동

const RoleStrip = ({
  roleId,
  playKey,
}: {
  roleId: (typeof ROLES)[number]["id"];
  playKey: number;
}) => {
  const t = tokens.motion[roleId];
  return (
    <Stack gap="sm">
      <Inline gap="sm" align="center" justify="between">
        <Inline gap="sm" align="baseline">
          <Text variant="h3" as="h4">
            {roleId}
          </Text>
          <Text variant="caption" muted>
            {t.duration} · {t.easing.startsWith("cubic") ? "easing" : t.easing}
          </Text>
        </Inline>
        <Tag size="xs" color="stone" variant="outline">
          {ROLES.find((r) => r.id === roleId)?.purpose}
        </Tag>
      </Inline>
      <Box
        color="subtle"
        radius="md"
        padding="sm"
        style={{ overflow: "hidden", position: "relative" }}
      >
        <Box
          key={playKey}
          color="primary"
          variant="solid"
          radius="sm"
          style={{
            width: "1.5rem",
            height: "1.5rem",
            transform: "translateX(0)",
            transition: `transform ${t.duration} ${t.easing}`,
            animation: `studio-motion-slide-${roleId} ${t.duration} ${t.easing} forwards`,
          }}
        />
        <style>{`
          @keyframes studio-motion-slide-${roleId} {
            from { transform: translateX(0); }
            to   { transform: translateX(calc(100% - 1.5rem - 1rem)); }
          }
        `}</style>
      </Box>
    </Stack>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

const HoverCard = ({ children }: { children: React.ReactNode }) => (
  <Box
    color="elevated"
    padding="md"
    radius="md"
    style={{
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: tokens.color.semantic.border,
      transition: "transform 80ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 80ms cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
    }}
    onMouseEnter={(e) => {
      const el = e.currentTarget;
      el.style.transform = "translateY(-2px)";
      el.style.boxShadow = tokens.shapes.shadow.md;
    }}
    onMouseLeave={(e) => {
      const el = e.currentTarget;
      el.style.transform = "translateY(0)";
      el.style.boxShadow = "none";
    }}
  >
    {children}
  </Box>
);

// ─────────────────────────────────────────────────────────────────────────────

export const MotionLab = () => {
  const [playKey, setPlayKey] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const replay = () => setPlayKey((k) => k + 1);

  return (
    <PageFrame>
      <Section paddingY="section">
      <Stack gap="xl">
          <Stack gap="sm">
            <Text variant="display" as="h1">
              Motion
            </Text>
            <Text variant="body" muted>
              6 motion role 의 timing · easing 어휘. role 마다 *목적* 이 다르고,
              그 목적이 duration 과 easing 을 결정합니다.
            </Text>
          </Stack>

          {/* ───── Timing Preview ───── */}
          <Card>
            <Stack gap="lg">
              <Inline gap="md" align="center" justify="between">
                <Stack gap="xs">
                  <Text variant="h2" as="h2">
                    Timing Preview
                  </Text>
                  <Text variant="caption" muted>
                    Replay 버튼을 누르면 6 role 의 *상대 속도* 가 한 자리에서
                    보입니다.
                  </Text>
                </Stack>
                <Button color="primary" onClick={replay}>
                  ▶ Replay all
                </Button>
              </Inline>
              <Stack gap="md">
                {ROLES.map((r) => (
                  <RoleStrip key={r.id} roleId={r.id} playKey={playKey} />
                ))}
              </Stack>
            </Stack>
          </Card>

          {/* ───── Duration · Easing ladder ───── */}
          <Grid columns={2} columnGap="lg" rowGap="lg">
            <Card>
              <Stack gap="md">
                <Text variant="h3" as="h3">
                  Duration ladder
                </Text>
                <Stack gap="sm">
                  {DURATIONS.map((d) => (
                    <Inline key={d.id} gap="sm" align="center">
                      <Text variant="caption" muted style={{ width: "5rem" }}>
                        {d.id}
                      </Text>
                      <Tag size="xs" color="stone" variant="outline">
                        {d.value}
                      </Tag>
                      <Box
                        style={{
                          flex: 1,
                          height: "0.5rem",
                          background: tokens.color.surface.subtle,
                          borderRadius: "999px",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Box
                          key={`${d.id}-${playKey}`}
                          color="primary"
                          variant="solid"
                          style={{
                            position: "absolute",
                            top: 0,
                            bottom: 0,
                            left: 0,
                            width: "0%",
                            animation: `studio-dur-${d.id} ${d.value} linear forwards`,
                            borderRadius: "999px",
                          }}
                        />
                      </Box>
                    </Inline>
                  ))}
                </Stack>
                <style>{DURATIONS.map((d) => `@keyframes studio-dur-${d.id}{from{width:0}to{width:100%}}`).join("\n")}</style>
              </Stack>
            </Card>

            <Card>
              <Stack gap="md">
                <Text variant="h3" as="h3">
                  Easing ladder
                </Text>
                <Stack gap="sm">
                  {EASINGS.map((e) => (
                    <Stack gap="xs" key={e.id}>
                      <Inline gap="sm" align="center" justify="between">
                        <Text variant="caption" weight="medium">
                          {e.id}
                        </Text>
                        <Text variant="caption" muted style={{ fontSize: "0.6875rem" }}>
                          {e.value.replace("cubic-bezier", "cb")}
                        </Text>
                      </Inline>
                      <Box
                        style={{
                          height: "1.5rem",
                          background: tokens.color.surface.subtle,
                          borderRadius: "0.25rem",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          key={`${e.id}-${playKey}`}
                          color="primary"
                          variant="solid"
                          radius="sm"
                          style={{
                            position: "absolute",
                            top: 0,
                            bottom: 0,
                            width: "1.5rem",
                            animation: `studio-ease-${e.id} 720ms ${e.value} forwards`,
                          }}
                        />
                      </Box>
                    </Stack>
                  ))}
                </Stack>
                <style>
                  {EASINGS.map(
                    (e) => `@keyframes studio-ease-${e.id}{from{left:0}to{left:calc(100% - 1.5rem)}}`,
                  ).join("\n")}
                </style>
              </Stack>
            </Card>
          </Grid>

          {/* ───── Hover gallery ───── */}
          <Card>
            <Stack gap="md">
              <Stack gap="xs">
                <Text variant="h2" as="h2">
                  Hover gallery
                </Text>
                <Text variant="caption" muted>
                  카드 위에 마우스 올리면 — translate -2px + shadow. 80ms{" "}
                  standard easing.
                </Text>
              </Stack>
              <Grid columns={3} columnGap="md" rowGap="md">
                {[
                  { title: "Card", icon: "📄" },
                  { title: "NavItem", icon: "📂" },
                  { title: "Chip", icon: "🏷️" },
                  { title: "Button", icon: "🔘" },
                  { title: "Tab", icon: "📑" },
                  { title: "Row", icon: "📋" },
                ].map((c) => (
                  <HoverCard key={c.title}>
                    <Stack gap="xs">
                      <Text variant="h3" as="h4">
                        {c.title}
                      </Text>
                      <Text variant="caption" muted>
                        hover me
                      </Text>
                    </Stack>
                  </HoverCard>
                ))}
              </Grid>
            </Stack>
          </Card>

          {/* ───── Enter / Exit ───── */}
          <Card>
            <Stack gap="md">
              <Inline gap="md" align="center" justify="between">
                <Stack gap="xs">
                  <Text variant="h2" as="h2">
                    Enter / Exit
                  </Text>
                  <Text variant="caption" muted>
                    Drawer 가 enter 는 decelerate, exit 는 accelerate.
                  </Text>
                </Stack>
                <Switch
                  checked={drawerOpen}
                  onChange={(e) =>
                    setDrawerOpen((e.target as HTMLInputElement).checked)
                  }
                >
                  Open
                </Switch>
              </Inline>
              <Box
                style={{
                  position: "relative",
                  height: "12rem",
                  background: tokens.color.surface.subtle,
                  borderRadius: "0.5rem",
                  overflow: "hidden",
                }}
              >
                <Box
                  color="elevated"
                  padding="md"
                  radius="md"
                  shadow="lg"
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    right: 0,
                    width: "14rem",
                    transform: drawerOpen ? "translateX(0)" : "translateX(105%)",
                    transition: drawerOpen
                      ? "transform 240ms cubic-bezier(0, 0, 0.2, 1)" // enter
                      : "transform 240ms cubic-bezier(0.4, 0, 1, 1)", // exit
                  }}
                >
                  <Stack gap="sm">
                    <Text variant="h3" as="h4">
                      Drawer
                    </Text>
                    <Text variant="caption" muted>
                      enter: decelerate · exit: accelerate.
                    </Text>
                  </Stack>
                </Box>
              </Box>
            </Stack>
          </Card>

          {/* ───── Loading ───── */}
          <Card>
            <Stack gap="md">
              <Inline gap="md" align="center" justify="between">
                <Stack gap="xs">
                  <Text variant="h2" as="h2">
                    Loading
                  </Text>
                  <Text variant="caption" muted>
                    Spinner · ProgressBar — 둘 다 state role (160ms).
                  </Text>
                </Stack>
                <Button
                  color="stone"
                  variant="outline"
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => setLoading(false), 3000);
                  }}
                >
                  Run 3s
                </Button>
              </Inline>
              <Inline gap="lg" align="center" wrap>
                <Inline gap="sm" align="center">
                  <Box style={{ color: tokens.color.accent.primary.s500 }}>
                    <Spinner size="md" />
                  </Box>
                  <Text variant="caption" muted>
                    Spinner
                  </Text>
                </Inline>
                <Box style={{ width: "16rem" }}>
                  <ProgressBar value={loading ? 87 : 12} />
                </Box>
                <Box
                  style={{
                    width: "3rem",
                    height: "3rem",
                    borderRadius: "999px",
                    background: `conic-gradient(${tokens.color.accent.primary.s500}, transparent)`,
                    animation: "studio-spin 800ms linear infinite",
                  }}
                />
                <style>{`@keyframes studio-spin{to{transform:rotate(360deg)}}`}</style>
              </Inline>
            </Stack>
          </Card>

          {/* ───── Reduced motion ───── */}
          <Card>
            <Stack gap="md">
              <Text variant="h2" as="h2">
                Reduced motion
              </Text>
              <Text variant="body" muted>
                <code>prefers-reduced-motion: reduce</code> 가 set 되면 motion
                role 은 *0ms 가까이* 짧아져야 합니다. OS 설정에서 토글하면 위
                preview 가 즉시 짧아지는지 검증하는 자리.
              </Text>
              <Divider />
              <Inline gap="sm">
                <Icon size="md">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </Icon>
                <Text variant="caption" muted>
                  System Settings → Accessibility → Display → Reduce motion
                </Text>
              </Inline>
            </Stack>
          </Card>
      </Stack>
      </Section>
    </PageFrame>
  );
};
