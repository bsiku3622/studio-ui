// / — Studio UI home.
//
// Direction: Open Editorial Field for the public face, Dense Terminal for the
// operational demo. The home page should no longer look like a token specimen
// board. It should show fewer, stronger compositions: one masthead, ruled rows,
// real product paths, and restrained accent use.

import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

import {
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Dot,
  Icon,
  IconBox,
  Inline,
  PageFrame,
  Section,
  Stack,
  StudioBaeksLogo,
  StudioUILogo,
  Text,
  tokens,
} from "@studio-baeks/studio-ui";

import { SITE_NAV, SiteBrand, useSiteNavHandler } from "../_site/chrome";
import {
  fieldPanel,
  fieldRow,
  heroCopy,
  heroDeck,
  heroGrid,
  heroSection,
  metricCell,
  metricGrid,
  showcaseCard,
  showcaseGrid,
  systemRow,
  terminalLine,
  terminalPreview,
} from "./HomePage.css";

const VERSION = "0.1.0";

const MONO = {
  fontFamily: tokens.font.mono,
  fontVariantNumeric: "tabular-nums" as const,
};

const PRINCIPLES = [
  {
    no: "01",
    title: "Less decision surface",
    body: "컴포넌트 사용자는 color, variant, size, status 만 고릅니다. padding, radius, motion 은 시스템이 가져갑니다.",
    proof: "4 props",
  },
  {
    no: "02",
    title: "Editorial, not generic SaaS",
    body: "흰 카드 더미 대신 warm field, hairline, 절제된 terracotta 로 화면의 기억점을 만듭니다.",
    proof: "1 face",
  },
  {
    no: "03",
    title: "Dense when the job is dense",
    body: "운영 화면은 억지로 예쁘게 비우지 않습니다. 표, 숫자, 로그는 terminal density 로 스캔되게 둡니다.",
    proof: "terminal",
  },
] as const;

const SYSTEMS = [
  {
    no: "1",
    name: "Color",
    body: "warm cream surface, OKLCH accent slots, provider-level primary and status mapping.",
    sample: (
      <Inline gap="xs">
        {(["terracotta", "mustard", "sage", "teal"] as const).map((c) => (
          <Dot key={c} color={c} size="sm" />
        ))}
      </Inline>
    ),
  },
  {
    no: "2",
    name: "Shape",
    body: "interaction and layout split for height, padding, radius, gap, text chrome, and measure.",
    sample: (
      <Inline gap="xs">
        {(["sm", "md", "lg"] as const).map((r) => (
          <Box key={r} color="stone" variant="outline" radius={r} width="xs" height="xs" />
        ))}
      </Inline>
    ),
  },
  {
    no: "3",
    name: "Motion",
    body: "role-based transition timings for state, press, enter, exit, and reduced motion.",
    sample: (
      <Inline gap="xs">
        {(["xs", "sm", "md", "lg"] as const).map((s) => (
          <Dot key={s} color="rust" size={s} />
        ))}
      </Inline>
    ),
  },
  {
    no: "4",
    name: "Interaction",
    body: "focus rings, disabled and loading state, hover gates, and accessible trigger contracts.",
    sample: (
      <Inline gap="xs">
        <Badge color="primary" variant="tonal">
          active
        </Badge>
        <Badge color="stone" variant="outline">
          focus
        </Badge>
      </Inline>
    ),
  },
  {
    no: "5",
    name: "Layout",
    body: "frame templates, z tiers, responsive primitives, chrome constants, and ruled page rhythm.",
    sample: (
      <Inline gap="xs">
        {Array.from({ length: 4 }).map((_, i) => (
          <Box key={i} color="stone" variant="outline" radius="sm" width="xs" height="xs" />
        ))}
      </Inline>
    ),
  },
] as const;

const METRICS = [
  { value: "5", label: "systems", detail: "Color · Shape · Motion · Interaction · Layout" },
  { value: "80", label: "components", detail: "Primitive 에서 Template 까지" },
  { value: "5", label: "hard rules", detail: "TS tokens · CSS classes · layer boundary" },
] as const;

const TERMINAL_ROWS = [
  ["14:41", "MRR", "$588,628"],
  ["14:37", "Jules Marin", "Scale upgrade"],
  ["13:41", "Northwind", "Invoice paid"],
  ["11:38", "Cobalt", "Trial risk"],
] as const;

const Kicker = ({ children }: { children: ReactNode }) => (
  <Text variant="overline" muted style={MONO}>
    {children}
  </Text>
);

const ArrowIcon = () => (
  <Icon size="sm">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Icon>
);

const SectionHeader = ({
  kicker,
  title,
  body,
}: {
  kicker: string;
  title: string;
  body: string;
}) => (
  <Stack gap="lg">
    <Inline gap="md" align="baseline">
      <Kicker>{kicker}</Kicker>
      <Box grow>
        <Divider />
      </Box>
    </Inline>
    <Box maxWidth="xl">
      <Stack gap="md">
        <Text variant="h1" as="h2">
          {title}
        </Text>
        <Text variant="lead" muted>
          {body}
        </Text>
      </Stack>
    </Box>
  </Stack>
);

const EvidencePanel = () => (
  <Stack gap="lg" className={heroDeck}>
    <Card padding="none" elevation="sm" clip>
      <Box padding="md">
        <Inline gap="md" align="baseline">
          <Kicker>live specimen</Kicker>
          <Box grow />
          <Badge color="sage" dot>
            stable
          </Badge>
        </Inline>
      </Box>
      <Divider />
      <Box padding="md">
        <Stack gap="md">
          <Inline gap="lg" align="baseline">
            <Text variant="display" as="p" style={{ lineHeight: 1 }}>
              214
            </Text>
            <Stack gap="xs">
              <Text variant="h3" as="p">
                customers
              </Text>
              <Text variant="caption" muted>
                Dense terminal demo, not decorative tokens.
              </Text>
            </Stack>
          </Inline>
          <Box className={terminalPreview} paddingX="md" paddingY="sm">
            {TERMINAL_ROWS.map(([time, label, value]) => (
              <Box key={`${time}-${label}`} className={terminalLine}>
                <Text variant="caption" muted style={MONO}>
                  {time}
                </Text>
                <Text variant="caption">{label}</Text>
                <Text variant="caption" weight="semibold" style={MONO}>
                  {value}
                </Text>
              </Box>
            ))}
          </Box>
        </Stack>
      </Box>
    </Card>
  </Stack>
);

export const HomePage = () => {
  const navigate = useNavigate();
  const onSiteNav = useSiteNavHandler();

  return (
    <PageFrame
      brand={<SiteBrand />}
      nav={SITE_NAV}
      onNavChange={onSiteNav}
      headerBg="glass"
      header={
        <Button color="primary" size="sm" onClick={() => navigate("/docs")}>
          시작하기
        </Button>
      }
      footer={
        <Inline gap="sm" align="baseline" wrap>
          <Text variant="caption" muted>
            © 2026
          </Text>
          <StudioBaeksLogo variant="caption" />
          <Box grow />
          <Text variant="caption" muted>
            Modern Editorial &amp; Quiet Cream · v{VERSION}
          </Text>
        </Inline>
      }
    >
      <Section color="canvas" paddingY="section" bg="aurora" className={heroSection}>
        <Box className={heroGrid}>
          <Stack gap="xl" className={heroCopy}>
            <Stack gap="lg">
              <Inline gap="md" align="baseline">
                <Kicker>studio baeks / design system</Kicker>
                <Box grow>
                  <Divider />
                </Box>
              </Inline>
              <Stack gap="sm">
                <Text variant="display" as="h1">
                  Build fewer decisions.
                  <br />
                  <Text as="span" variant="display" color="primary">
                    Ship sharper screens.
                  </Text>
                </Text>
                <Inline gap="sm" align="baseline" wrap>
                  <StudioUILogo variant="h1" />
                  <Text variant="lead" as="span" muted weight="medium">
                    for product tools, docs, and dashboards.
                  </Text>
                </Inline>
              </Stack>
            </Stack>

            <Box maxWidth="xl">
              <Text variant="lead" muted>
                Studio UI는 warm cream surface, 절제된 terracotta, dense data UI를
                하나의 React 시스템으로 묶습니다. 토큰은 값의 정본이고, 화면은
                더 적은 선택으로 더 강한 구성을 만들기 위한 결과물입니다.
              </Text>
            </Box>

            <Inline gap="md" wrap>
              <Button color="primary" size="lg" onClick={() => navigate("/docs")}>
                Read docs
              </Button>
              <Button color="stone" variant="outline" size="lg" onClick={() => navigate("/demo/admin-dashboard")}>
                See dashboard
              </Button>
            </Inline>
          </Stack>

          <EvidencePanel />
        </Box>
      </Section>

      <Section color="subtle" paddingY="section">
        <SectionHeader
          kicker="position"
          title="A design system with a face, not a neutral parts bin."
          body="아이디어는 토큰에서 끝나지 않습니다. 화면마다 같은 재료를 어떻게 배치할지까지 시스템의 일부로 다룹니다."
        />

        <Box className={fieldPanel}>
          {PRINCIPLES.map((item) => (
            <Box key={item.no} className={fieldRow}>
              <Text variant="h3" as="p" muted style={MONO}>
                {item.no}
              </Text>
              <Stack gap="xs">
                <Text variant="h3" as="h3">
                  {item.title}
                </Text>
                <Text variant="body" muted>
                  {item.body}
                </Text>
              </Stack>
              <Badge color="stone" variant="outline">
                {item.proof}
              </Badge>
            </Box>
          ))}
        </Box>
      </Section>

      <Section color="canvas" paddingY="section">
        <SectionHeader
          kicker="systems"
          title="Five systems, one screen grammar."
          body="Color, Shape, Motion, Interaction, Layout은 각각 값만 들고 있지 않습니다. 실제 화면에서 어떤 강도로 나타날지도 함께 정렬되어야 합니다."
        />

        <Box>
          {SYSTEMS.map((s) => (
            <Box key={s.name} className={systemRow}>
              <Text variant="h3" as="p" muted style={MONO}>
                {s.no}
              </Text>
              <Text variant="h2" as="h3">
                {s.name}
              </Text>
              <Text variant="body" muted>
                {s.body}
              </Text>
              <Box>{s.sample}</Box>
            </Box>
          ))}
        </Box>
      </Section>

      <Section color="elevated" paddingY="section">
        <Kicker>system count</Kicker>
        <Box className={metricGrid}>
          {METRICS.map((m) => (
            <Box key={m.label} className={metricCell}>
              <Stack gap="sm">
                <Text variant="display" as="p" style={{ lineHeight: 1 }}>
                  {m.value}
                </Text>
                <Text variant="h3" as="p">
                  {m.label}
                </Text>
                <Text variant="caption" muted>
                  {m.detail}
                </Text>
              </Stack>
            </Box>
          ))}
        </Box>
      </Section>

      <Section color="canvas" paddingY="section">
        <SectionHeader
          kicker="paths"
          title="Use it three ways."
          body="읽고, 만지고, 실제 운영 화면에서 밀도를 확인합니다. 컴포넌트 나열보다 사용 맥락이 먼저입니다."
        />

        <Box className={showcaseGrid}>
          <Card padding="lg" elevation="sm" className={showcaseCard}>
            <Stack gap="lg">
              <IconBox color="primary" variant="tonal" size="lg">
                <Icon size="md">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
                </Icon>
              </IconBox>
              <Stack gap="sm">
                <Text variant="h2" as="h3">
                  Docs
                </Text>
                <Text variant="body" muted>
                  철학, theory, token, layer 규칙을 같은 화면 언어로 읽습니다.
                </Text>
              </Stack>
              <Box grow />
              <Button color="stone" variant="outline" onClick={() => navigate("/docs")}>
                Open docs <ArrowIcon />
              </Button>
            </Stack>
          </Card>

          <Card padding="lg" elevation="sm" className={showcaseCard}>
            <Stack gap="lg">
              <IconBox color="stone" variant="outline" size="lg">
                <Icon size="md">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </Icon>
              </IconBox>
              <Stack gap="sm">
                <Text variant="h2" as="h3">
                  Playground
                </Text>
                <Text variant="body" muted>
                  원자부터 템플릿까지 props, variants, preview를 한 자리에서 확인합니다.
                </Text>
              </Stack>
              <Box grow />
              <Button color="stone" variant="outline" onClick={() => navigate("/playground")}>
                Open playground <ArrowIcon />
              </Button>
            </Stack>
          </Card>

          <Card padding="lg" elevation="sm" className={showcaseCard}>
            <Stack gap="lg">
              <IconBox color="primary" variant="solid" size="lg">
                <Icon size="md">
                  <path d="M3 3h18v18H3z" />
                  <path d="M8 8h8" />
                  <path d="M8 12h8" />
                  <path d="M8 16h5" />
                </Icon>
              </IconBox>
              <Stack gap="sm">
                <Text variant="h2" as="h3">
                  Admin demo
                </Text>
                <Text variant="body" muted>
                  Dense Terminal 방향의 실제 운영 화면에서 테이블, 차트, 로그를 봅니다.
                </Text>
              </Stack>
              <Box grow />
              <Button color="primary" onClick={() => navigate("/demo/admin-dashboard")}>
                Open demo <ArrowIcon />
              </Button>
            </Stack>
          </Card>
        </Box>
      </Section>
    </PageFrame>
  );
};
