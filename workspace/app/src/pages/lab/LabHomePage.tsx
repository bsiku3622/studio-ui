// /lab — 시스템 검사 lab 인덱스. PageFrame 위 카드 그리드 (새 창으로 열림).
// lab 은 데모가 아니라 *시스템 자기 검증* 자리 — 결을 분리한다.

import {
  Box,
  Card,
  Grid,
  Icon,
  Inline,
  PageFrame,
  Spacer,
  Stack,
  StudioBaeksLogo,
  Tag,
  Text,
  Section,
} from "@studio-baeks/studio-ui";

import { SITE_NAV, SiteBrand, useSiteNavHandler } from "../_site/chrome";

type AccentColor =
  | "terracotta"
  | "rust"
  | "mustard"
  | "sage"
  | "teal"
  | "mauve"
  | "sky"
  | "stone";

const LABS: Array<{
  path: string;
  title: string;
  desc: string;
  tag: string;
  color: AccentColor;
}> = [
  {
    path: "/lab/stress-test",
    title: "Stress Test",
    desc: "Long Text · 다국어 · emoji · unbreakable token — overflow 한계.",
    tag: "stress",
    color: "mustard",
  },
  {
    path: "/lab/a11y",
    title: "A11y",
    desc: "Keyboard nav viewer + focus ring inspector + ARIA · landmarks.",
    tag: "a11y",
    color: "sage",
  },
  {
    path: "/lab/motion",
    title: "Motion",
    desc: "Timing preview + hover gallery + enter/exit + loading.",
    tag: "motion",
    color: "terracotta",
  },
  {
    path: "/lab/responsive",
    title: "Responsive",
    desc: "sidebar / top tabs / bottom nav 가 폭에 따라 변형.",
    tag: "responsive",
    color: "teal",
  },
  {
    path: "/lab/theme",
    title: "Theme Lab",
    desc: "Live Theme Editor — isDark · primary · status colors 라이브 토글.",
    tag: "theme",
    color: "mauve",
  },
  {
    path: "/lab/dev",
    title: "Token Inspector",
    desc: "tokens 객체의 모든 자리를 path · CSS var · computed 값으로.",
    tag: "dev",
    color: "stone",
  },
];

export const LabHomePage = () => {
  const onSiteNav = useSiteNavHandler();

  return (
    <PageFrame
      brand={<SiteBrand />}
      nav={SITE_NAV}
      onNavChange={onSiteNav}
      footer={
        <Inline gap="sm" align="baseline" wrap>
          <Text variant="caption" muted>© 2026</Text>
          <StudioBaeksLogo variant="caption" />
          <Spacer />
          <Text variant="caption" muted>
            {LABS.length} labs
          </Text>
        </Inline>
      }
    >
      <Section paddingY="section">
      <Stack gap="xl">
        <Stack gap="sm">
          <Text variant="overline" muted>
            System Lab
          </Text>
          <Text variant="display" as="h1">
            검사 도구
          </Text>
          <Box measure="md">
            <Text variant="body" muted>
              시스템 자기 검증 자리 — 데모와 결을 분리합니다. 각 lab 은
              새 창으로 열립니다.
            </Text>
          </Box>
        </Stack>

        <Grid columns={{ mobile: 1, tablet: 2, desktop: 3 }} rowGap="md" columnGap="md">
          {LABS.map((l) => (
            <Box
              as="a"
              key={l.path}
              href={l.path}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "block",
                width: "100%",
              }}
            >
              <Card style={{ height: "100%" }}>
                <Stack gap="md">
                  <Inline gap="sm" align="center">
                    <Tag size="sm" color={l.color} variant="plain">
                      {l.tag}
                    </Tag>
                    <Spacer />
                    <Icon size="sm">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </Icon>
                  </Inline>
                  <Stack gap="xs">
                    <Text variant="h3" as="h2">
                      {l.title}
                    </Text>
                    <Text variant="body" muted>
                      {l.desc}
                    </Text>
                  </Stack>
                </Stack>
              </Card>
            </Box>
          ))}
        </Grid>
      </Stack>
      </Section>
    </PageFrame>
  );
};
