// /demo — 데모 모음 인덱스. PageFrame 위 editorial card 그리드.
// 카드는 *새 창* 으로 열어 demo 페이지를 격리한다 — demo 들끼리는 서로
// navigate 하지 않으며, demo 안에서는 chrome 외 cross-demo 진입점 없음.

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

type Demo = {
  path: string;
  title: string;
  desc: string;
  tag: string;
  color: AccentColor;
};

// 4 데모 — 실제 사용 가능한 앱 수준 (백엔드만 없음). 카드는 새 창으로 열린다.
const DEMOS: Demo[] = [
  {
    path: "/demo/admin-dashboard",
    title: "Admin Dashboard",
    desc: "밀도 높은 SaaS — 8개 뷰(고객·주문·분석·결제·멤버·연동) · DataTable · 파일 업로드 · CSV · ⌘K. 모든 버튼 동작.",
    tag: "saas",
    color: "rust",
  },
  {
    path: "/demo/class-explorer",
    title: "Class Explorer",
    desc: "더미 데이터셋 데이터 뷰어 — 필터를 바꾸면 통계·차트·표가 실시간 재계산. 북마크·비교·인사이트.",
    tag: "data",
    color: "teal",
  },
  {
    path: "/demo/studio-press",
    title: "Studio Press",
    desc: "Notion 같은 마크다운 글쓰기 장 — 툴바 · 라이브 프리뷰 · 문서 목록 · localStorage 자동 저장.",
    tag: "editor",
    color: "sky",
  },
  {
    path: "/demo/marketing",
    title: "Marketing",
    desc: "마케팅 Hero variant 갤러리 — 같은 메시지를 서로 다른 레이아웃 어휘로. headerNav 점프.",
    tag: "marketing",
    color: "mustard",
  },
];

export const DemoIndexPage = () => {
  const onSiteNav = useSiteNavHandler();

  return (
    <PageFrame
      brand={<SiteBrand />}
      nav={SITE_NAV}
      activeNav="/demo"
      onNavChange={onSiteNav}
      footer={
        <Inline gap="sm" align="baseline" wrap>
          <Text variant="caption" muted>© 2026</Text>
          <StudioBaeksLogo variant="caption" />
          <Spacer />
          <Text variant="caption" muted>{DEMOS.length} demos</Text>
        </Inline>
      }
    >
      <Section paddingY="section">
      <Stack gap="xl">
        {/* ── hero ── */}
        <Stack gap="sm">
          <Text variant="overline" muted>Gallery</Text>
          <Text variant="display" as="h1">데모</Text>
          <Box measure="md">
            <Text variant="body" muted>
              Studio UI 의 컴포넌트와 layout 자리를 실제 사용 사례로 시연합니다.
              각 페이지는 *Frame 아키타입 위에 독립적으로 동작합니다.
            </Text>
          </Box>
        </Stack>

        {/* ── card grid — 새 창으로 열림 (external-link 아이콘이 시각 단서) ── */}
        <Grid columns={{ mobile: 1, tablet: 2, desktop: 3 }} rowGap="md" columnGap="md">
          {DEMOS.map((d) => (
            <Box
              as="a"
              key={d.path}
              href={d.path}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "block",
                width: "100%",
              }}
            >
              <Card height="full">
                <Stack gap="md">
                  <Inline gap="sm" align="center">
                    <Tag size="sm" color={d.color} variant="plain">{d.tag}</Tag>
                    <Spacer />
                    {/* external-link 아이콘 — 새 창 열림의 시각 단서 */}
                    <Icon size="sm">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </Icon>
                  </Inline>
                  <Stack gap="xs">
                    <Text variant="h3" as="h2">{d.title}</Text>
                    <Text variant="body" muted>{d.desc}</Text>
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
