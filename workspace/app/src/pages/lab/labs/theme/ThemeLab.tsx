// /demo/theme-lab — Live Theme Editor.
// isDark · primaryColor · statusColors 를 라이브 토글, 모든 컴포넌트가 즉시 반응.
// App.tsx 의 ThemeContext 를 통해 같은 state 를 공유 — DevPanel 과 동기.

import {
  AlertBanner,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Inline,
  PageFrame,
  ProgressBar,
  Stack,
  StatCard,
  StatusIcon,
  Switch,
  Tag,
  Section,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";

import { PALETTE_COLORS, type AccentColors, type PaletteColors } from "@studio-baeks/studio-ui";

import { useThemeContext } from "../../../../utils/ThemeContext";

const STATUS_KEYS = ["error", "warning", "success", "info"] as const;
type StatusKey = (typeof STATUS_KEYS)[number];

const STATUS_DEFAULTS: Record<StatusKey, PaletteColors> = {
  error: "rust",
  warning: "mustard",
  success: "sage",
  info: "sky",
};

const VARIANTS = ["solid", "tonal", "plain", "outline", "ghost"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

// ─────────────────────────────────────────────────────────────────────────────

const Swatch = ({
  color,
  active,
  onClick,
  label,
}: {
  color: PaletteColors;
  active?: boolean;
  onClick?: () => void;
  label?: string;
}) => (
  <Box
    as="button"
    type="button"
    onClick={onClick}
    style={{
      borderWidth: active ? 2 : 1,
      borderStyle: "solid",
      borderColor: active
        ? tokens.color.accent.primary.s500
        : tokens.color.semantic.border,
      borderRadius: "0.75rem",
      padding: "0.5rem 0.75rem",
      cursor: "pointer",
      background: "transparent",
      fontFamily: "inherit",
    }}
  >
    <Inline gap="sm" align="center">
      <Box
        color={color}
        variant="solid"
        radius="md"
        style={{ width: "1.25rem", height: "1.25rem" }}
      />
      <Text
        variant="caption"
        weight={active ? "semibold" : "normal"}
      >
        {label ?? color}
      </Text>
    </Inline>
  </Box>
);

// ─────────────────────────────────────────────────────────────────────────────

export const ThemeLab = () => {
  const {
    isDark,
    setIsDark,
    primaryColor,
    setPrimaryColor,
    statusColors,
    setStatusColors,
  } = useThemeContext();

  const currentStatus = (k: StatusKey): AccentColors =>
    statusColors[k] ?? STATUS_DEFAULTS[k];

  return (
    <PageFrame>
      <Section paddingY="section">
      <Stack gap="xl">
          <Stack gap="sm">
            <Text variant="display" as="h1">
              Theme Lab
            </Text>
            <Text variant="body" muted>
              isDark · primaryColor · statusColors 를 라이브로 토글. 변경은{" "}
              <code>documentElement</code> CSS var 로 즉시 전파됩니다.
            </Text>
          </Stack>

          {/* ───── controls ───── */}
          <Grid columns={3} columnGap="lg" rowGap="lg">
            {/* Mode */}
            <Card>
              <Stack gap="md">
                <Inline gap="sm" justify="between" align="center">
                  <Stack gap="xs">
                    <Text variant="h3" as="h3">
                      Mode
                    </Text>
                    <Text variant="caption" muted>
                      <code>data-theme</code> 토글
                    </Text>
                  </Stack>
                  <Switch
                    checked={isDark}
                    onChange={(e) =>
                      setIsDark((e.target as HTMLInputElement).checked)
                    }
                  >
                    Dark
                  </Switch>
                </Inline>
                <Divider />
                <Inline gap="sm">
                  <Box
                    color="canvas"
                    padding="sm"
                    radius="md"
                    style={{
                      flex: 1,
                      borderWidth: 1,
                      borderStyle: "solid",
                      borderColor: tokens.color.semantic.border,
                    }}
                  >
                    <Stack gap="xs" align="center">
                      <Box
                        color={primaryColor}
                        variant="solid"
                        radius="md"
                        style={{ width: "2rem", height: "2rem" }}
                      />
                      <Text variant="caption" muted>
                        canvas
                      </Text>
                    </Stack>
                  </Box>
                  <Box
                    color="subtle"
                    padding="sm"
                    radius="md"
                    style={{ flex: 1 }}
                  >
                    <Stack gap="xs" align="center">
                      <Box
                        color={primaryColor}
                        variant="plain"
                        radius="md"
                        style={{ width: "2rem", height: "2rem" }}
                      />
                      <Text variant="caption" muted>
                        subtle
                      </Text>
                    </Stack>
                  </Box>
                </Inline>
              </Stack>
            </Card>

            {/* Primary */}
            <Card>
              <Stack gap="md">
                <Stack gap="xs">
                  <Text variant="h3" as="h3">
                    Primary
                  </Text>
                  <Text variant="caption" muted>
                    8 색 × 6 slot alias
                  </Text>
                </Stack>
                <Inline gap="xs" wrap>
                  {PALETTE_COLORS.map((c) => (
                    <Swatch
                      key={c}
                      color={c}
                      active={primaryColor === c}
                      onClick={() => setPrimaryColor(c)}
                    />
                  ))}
                </Inline>
              </Stack>
            </Card>

            {/* Status */}
            <Card>
              <Stack gap="md">
                <Inline gap="sm" justify="between" align="center">
                  <Stack gap="xs">
                    <Text variant="h3" as="h3">
                      Status
                    </Text>
                    <Text variant="caption" muted>
                      error · warning · success · info
                    </Text>
                  </Stack>
                  <Button
                    color="stone"
                    variant="ghost"
                    size="sm"
                    onClick={() => setStatusColors({})}
                  >
                    Reset
                  </Button>
                </Inline>
                <Stack gap="sm">
                  {STATUS_KEYS.map((s) => (
                    <Stack gap="xs" key={s}>
                      <Inline gap="sm" justify="between" align="center">
                        <Text variant="caption" weight="medium">
                          {s}
                        </Text>
                        <Text variant="caption" muted>
                          → {currentStatus(s)}
                        </Text>
                      </Inline>
                      <Inline gap="xs" wrap>
                        {PALETTE_COLORS.map((c) => (
                          <Box
                            key={c}
                            as="button"
                            type="button"
                            onClick={() =>
                              setStatusColors((prev) => ({ ...prev, [s]: c }))
                            }
                            color={c}
                            variant="solid"
                            radius="sm"
                            style={{
                              width: "1.5rem",
                              height: "1.5rem",
                              borderWidth: currentStatus(s) === c ? 2 : 0,
                              borderStyle: "solid",
                              borderColor: tokens.color.semantic.fg,
                              cursor: "pointer",
                              padding: 0,
                            }}
                            aria-label={`${s} → ${c}`}
                          />
                        ))}
                      </Inline>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            </Card>
          </Grid>

          <Divider />

          {/* ───── live preview ───── */}
          <Stack gap="md">
            <Text variant="h2" as="h2">
              Live preview
            </Text>
            <Text variant="body" muted>
              아래 모든 자리는 *위 토글에만* 의존합니다. 컴포넌트마다 별도 prop
              주입 없음.
            </Text>
          </Stack>

          {/* Buttons */}
          <Card>
            <Stack gap="md">
              <Text variant="h3" as="h3">
                Button × variant × size
              </Text>
              <Stack gap="sm">
                {VARIANTS.map((v) => (
                  <Inline key={v} gap="sm" align="center" wrap>
                    <Text variant="overline" muted style={{ width: "5rem" }}>
                      {v}
                    </Text>
                    {SIZES.map((s) => (
                      <Button
                        key={s}
                        color="primary"
                        variant={v}
                        size={s}
                      >
                        {s}
                      </Button>
                    ))}
                  </Inline>
                ))}
              </Stack>
            </Stack>
          </Card>

          {/* Status alerts */}
          <Card>
            <Stack gap="md">
              <Text variant="h3" as="h3">
                Status alerts
              </Text>
              {STATUS_KEYS.map((s) => (
                <AlertBanner
                  key={s}
                  status={s}
                  title={`${s.charAt(0).toUpperCase() + s.slice(1)} — currently → ${currentStatus(s)}`}
                >
                  이 banner 의 색은 status mapping 만으로 결정됩니다.
                </AlertBanner>
              ))}
            </Stack>
          </Card>

          {/* Stats + chrome */}
          <Grid columns={4} columnGap="md" rowGap="md">
            <StatCard label="Revenue" value="$ 24,108" delta="+12.4%" trend="up" />
            <StatCard label="Sessions" value="1,287" delta="-3.1%" trend="down" />
            <StatCard label="Retention" value="72%" delta="+0.8%" trend="up" />
            <StatCard label="MRR" value="$ 4.2k" delta="+5.6%" trend="up" />
          </Grid>

          {/* Chrome mix */}
          <Card>
            <Stack gap="md">
              <Text variant="h3" as="h3">
                Chrome 합성
              </Text>
              <Inline gap="md" align="center" wrap>
                <Avatar size="lg">SB</Avatar>
                <Stack gap="xs">
                  <Inline gap="sm">
                    <Tag color="primary" variant="plain">
                      writer
                    </Tag>
                    <Badge color="primary" variant="solid">
                      Pro
                    </Badge>
                    <Chip active>active</Chip>
                  </Inline>
                  <Inline gap="sm" align="center">
                    {STATUS_KEYS.map((s) => (
                      <StatusIcon key={s} status={s} size="md" />
                    ))}
                  </Inline>
                </Stack>
                <Box style={{ width: "12rem" }}>
                  <ProgressBar value={68} />
                </Box>
              </Inline>
            </Stack>
          </Card>

          {/* Palette inspector */}
          <Card>
            <Stack gap="md">
              <Inline gap="sm" justify="between" align="center">
                <Text variant="h3" as="h3">
                  Primary slot ladder
                </Text>
                <Tag color="stone" variant="outline">
                  → {primaryColor}
                </Tag>
              </Inline>
              <Grid columns={6} columnGap="xs" rowGap="xs">
                {(["100", "200", "400", "500", "600", "700"] as const).map(
                  (slot) => (
                    <Stack key={slot} gap="xs" align="center">
                      <Box
                        radius="md"
                        style={{
                          width: "100%",
                          height: "3rem",
                          background:
                            tokens.color.accent.primary[
                              `s${slot}` as keyof typeof tokens.color.accent.primary
                            ],
                          borderWidth: 1,
                          borderStyle: "solid",
                          borderColor: tokens.color.semantic.border,
                        }}
                      />
                      <Text variant="caption" muted>
                        {slot}
                      </Text>
                    </Stack>
                  ),
                )}
              </Grid>
            </Stack>
          </Card>
      </Stack>
      </Section>
    </PageFrame>
  );
};
