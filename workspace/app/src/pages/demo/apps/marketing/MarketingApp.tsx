// /demo/marketing — 마케팅 Hero variant 갤러리.
// 한 제품(Studio Press)의 같은 메시지를 서로 다른 hero 레이아웃으로 나열.
// 좌측(헤더) nav 로 각 variant 로 점프.

import { useState } from "react";

import {
  Box,
  Button,
  Divider,
  Icon,
  IconBox,
  Inline,
  PageFrame,
  Section,
  Spacer,
  Stack,
  StudioBaeksLogo,
  Tag,
  Text,
  type FrameNavItem,
} from "@studio-baeks/studio-ui";

import { HERO_VARIANTS } from "./_parts/heroVariants";

const Brand = () => (
  <Inline gap="sm" align="center">
    <IconBox color="primary" size="sm" radius="md">
      <Icon size="sm">
        <path d="M4 7h16M4 12h16M4 17h10" />
      </Icon>
    </IconBox>
    <Text variant="h4" as="span" style={{ whiteSpace: "nowrap" }}>
      Studio Press
    </Text>
  </Inline>
);

const NAV: FrameNavItem[] = HERO_VARIANTS.map((v) => ({
  id: v.id,
  label: v.label,
}));

export const MarketingApp = () => {
  const [active, setActive] = useState(HERO_VARIANTS[0]!.id);

  const jump = (id: string) => {
    setActive(id);
    const el = document.getElementById(`hero-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageFrame
      brand={<Brand />}
      nav={NAV}
      activeNav={active}
      onNavChange={jump}
      header={
        <Button color="primary">
          Start free
        </Button>
      }
      footer={
        <Inline gap="sm" align="baseline" wrap>
          <Text variant="caption" muted>© 2026</Text>
          <StudioBaeksLogo variant="caption" />
          <Spacer />
          <Text variant="caption" muted>
            {HERO_VARIANTS.length} hero variants
          </Text>
        </Inline>
      }
    >
      <Section paddingY="section" color="canvas">
        <Stack gap="md">
          <Text variant="overline" muted>
            Gallery
          </Text>
          <Text variant="display" as="h1">
            Hero variants.
          </Text>
          <Box measure="md">
            <Text variant="body" muted>
              같은 제품, 같은 메시지 — 서로 다른 레이아웃 어휘. 헤더 nav 로
              각 variant 로 점프합니다. 모두 토큰 구동, 디자인 시스템 컴포넌트만.
            </Text>
          </Box>
        </Stack>
      </Section>

      {HERO_VARIANTS.map((v, i) => (
        <Section key={v.id} paddingY="section" color={v.color}>
          <Box
            id={`hero-${v.id}`}
            style={{ scrollMarginTop: "5rem" }}
          >
            <Stack gap="lg">
              <Inline gap="sm" align="center" wrap>
                <Tag size="sm" color="primary" variant="plain">
                  {String(i + 1).padStart(2, "0")}
                </Tag>
                <Text variant="caption" weight="semibold">
                  {v.label}
                </Text>
                <Spacer />
                <Text variant="caption" muted>
                  {v.caption}
                </Text>
              </Inline>
              <Divider />
              {v.render()}
            </Stack>
          </Box>
        </Section>
      ))}
    </PageFrame>
  );
};
