// 마케팅 Hero variant 갤러리 — 한 제품의 동일 메시지를 서로 다른 레이아웃
// 어휘로. 전부 토큰 구동, 디자인 시스템 컴포넌트만.

import { useState, type ReactNode } from "react";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Divider,
  Dot,
  Field,
  Grid,
  Icon,
  IconBox,
  Inline,
  Spacer,
  Stack,
  Tag,
  Text,
} from "@studio-baeks/studio-ui";

export type HeroVariant = {
  id: string;
  label: string;
  caption: string;
  color: "canvas" | "subtle" | "elevated";
  render: () => ReactNode;
};

const EmailCapture = ({ cta = "Start free" }: { cta?: string }) => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ t: string; ok: boolean } | null>(null);
  const submit = () => {
    const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    setMsg({ t: ok ? "초대 메일을 보냈습니다 ✓" : "올바른 이메일을 입력하세요", ok });
  };
  return (
    <Stack gap="xs">
      <Inline gap="sm" wrap>
        <Box minWidth="lg" grow>
          <Field
            size="md"
            type="email"
            placeholder="you@studio.dev"
            value={email}
            onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
          />
        </Box>
        <Button color="primary" size="md" onClick={submit}>
          {cta}
        </Button>
      </Inline>
      {msg && (
        <Text variant="caption" color={msg.ok ? "sage" : "rust"}>
          {msg.t}
        </Text>
      )}
    </Stack>
  );
};

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <Text variant="overline" muted>
    {children}
  </Text>
);

export const HERO_VARIANTS: HeroVariant[] = [
  {
    id: "centered",
    label: "Centered",
    caption: "단일 축 · 최대 대비. 가장 단단한 기본형.",
    color: "canvas",
    render: () => (
      <Stack gap="lg" align="center" style={{ textAlign: "center" }}>
        <Badge color="primary" variant="tonal">
          Issue №24
        </Badge>
        <Box measure="xl">
          <Text variant="display" as="h2">
            Words that know their place.
          </Text>
        </Box>
        <Box measure="sm">
          <Text variant="lead" muted>
            작가는 문장만 봅니다. 본문 폭도, 인용 자리도 시스템이 정합니다.
          </Text>
        </Box>
        <Inline gap="sm" wrap justify="center">
          <Button color="primary" size="lg">
            Start writing
          </Button>
          <Button color="stone" variant="outline" size="lg">
            Watch demo
          </Button>
        </Inline>
      </Stack>
    ),
  },
  {
    id: "split",
    label: "Split + spine",
    caption: "8/4 비대칭. 좌 메시지 · 우 지표 카드.",
    color: "subtle",
    render: () => (
      <Grid columns={{ mobile: 1, desktop: 12 }} columnGap="xl" rowGap="lg">
        <Box colSpan={7}>
          <Stack gap="md">
            <Eyebrow>Studio Press</Eyebrow>
            <Text variant="display" as="h2">
              자기 자리를 아는 글.
            </Text>
            <Box measure="xs">
              <Text variant="body" muted>
                editorial composer · 발행 캘린더 · reader analytics 를 한 호흡에.
              </Text>
            </Box>
            <Inline gap="sm" wrap>
              <Button color="primary" size="md">
                무료로 시작
              </Button>
              <Button color="stone" variant="ghost" size="md">
                요금제
              </Button>
            </Inline>
          </Stack>
        </Box>
        <Box colSpan={5}>
          <Card padding="md" height="full">
            <Stack gap="md">
              {[
                ["12,438", "Writers"],
                ["1.8M", "Monthly readers"],
                ["72%", "30d retention"],
              ].map(([v, k], i) => (
                <Box key={k}>
                  {i > 0 && (
                    <Box paddingY="xs">
                      <Divider />
                    </Box>
                  )}
                  <Inline gap="sm" align="baseline" justify="between">
                    <Text variant="h2" as="p">
                      {v}
                    </Text>
                    <Text variant="caption" muted>
                      {k}
                    </Text>
                  </Inline>
                </Box>
              ))}
            </Stack>
          </Card>
        </Box>
      </Grid>
    ),
  },
  {
    id: "capture",
    label: "Email capture",
    caption: "전환 우선. 인라인 이메일 검증 폼.",
    color: "canvas",
    render: () => (
      <Stack gap="lg">
        <Stack gap="md">
          <Eyebrow>Get early access</Eyebrow>
          <Text variant="display" as="h2">
            먼저 써보세요.
          </Text>
          <Box measure="sm">
            <Text variant="lead" muted>
              카드 없이 14일. 베타 슬롯은 매주 248명.
            </Text>
          </Box>
        </Stack>
        <Box measure="sm">
          <EmailCapture cta="초대 받기" />
        </Box>
        <Inline gap="xs" align="center">
          <Inline gap="xs">
            <Avatar size="sm">박</Avatar>
            <Avatar size="sm">JM</Avatar>
            <Avatar size="sm">조</Avatar>
          </Inline>
          <Text variant="caption" muted>
            이번 주 248명 합류
          </Text>
        </Inline>
      </Stack>
    ),
  },
  {
    id: "panel",
    label: "Color panel",
    caption: "primary 솔리드 패널 위 반전 카피.",
    color: "subtle",
    render: () => (
      <Box
        color="primary"
        variant="solid"
        radius="lg"
        padding="xl"
        width="full"
      >
        <Stack gap="lg">
          <Eyebrow>Newsletters built-in</Eyebrow>
          <Box measure="lg">
            <Text variant="display" as="h2">
              한 글이 web · email · RSS 동시에.
            </Text>
          </Box>
          <Inline gap="sm" wrap>
            <Button color="elevated" size="lg">
              Start free
            </Button>
            <Button color="elevated" variant="ghost" size="lg">
              How it works
            </Button>
          </Inline>
        </Stack>
      </Box>
    ),
  },
  {
    id: "bignum",
    label: "Big number",
    caption: "지표가 곧 히어로. 신뢰 우선 메시지.",
    color: "canvas",
    render: () => (
      <Stack gap="lg" align="center" style={{ textAlign: "center" }}>
        <Eyebrow>By the numbers</Eyebrow>
        <Grid columns={{ mobile: 1, tablet: 3 }} columnGap="xl" rowGap="lg">
          {[
            ["1.8M", "월간 독자"],
            ["6m 12s", "평균 체류"],
            ["72%", "30일 잔존"],
          ].map(([v, k]) => (
            <Stack key={k} gap="xs" align="center">
              <Text variant="display" as="p">
                {v}
              </Text>
              <Text variant="caption" muted>
                {k}
              </Text>
            </Stack>
          ))}
        </Grid>
        <Button color="primary" size="lg">
          데이터 보기
        </Button>
      </Stack>
    ),
  },
  {
    id: "product",
    label: "Product peek",
    caption: "좌 카피 · 우 제품 프리뷰 목업.",
    color: "elevated",
    render: () => (
      <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="xl" rowGap="lg">
        <Stack gap="md">
          <Eyebrow>Editorial composer</Eyebrow>
          <Text variant="display" as="h2">
            chrome 보다 문장.
          </Text>
          <Box measure="xs">
            <Text variant="body" muted>
              본문 폭 · 인용 indent · 각주 자리를 에디터가 압니다.
            </Text>
          </Box>
          <Button color="primary" size="md">
            에디터 열기
          </Button>
        </Stack>
        <Card padding="sm" tilt="-sm">
          <Stack gap="sm">
            <Inline gap="xs" align="center">
              <Dot color="rust" size="xs" />
              <Dot color="mustard" size="xs" />
              <Dot color="sage" size="xs" />
            </Inline>
            <Divider />
            <Text variant="h4" as="p">
              The shape of a sentence
            </Text>
            <Text variant="caption" muted>
              한 문단이 자기 호흡을 가질 때, 독자는 멈추지 않는다. 본문은 시스템이
              잡은 폭 안에서만 흐른다.
            </Text>
            <Inline gap="xs">
              <Tag size="xs" color="primary" variant="tonal">
                Draft
              </Tag>
              <Tag size="xs" color="stone" variant="outline">
                1,284 단어
              </Tag>
            </Inline>
          </Stack>
        </Card>
      </Grid>
    ),
  },
  {
    id: "minimal",
    label: "Minimal",
    caption: "한 줄 · 한 버튼. 극단적 절제.",
    color: "canvas",
    render: () => (
      <Stack gap="lg">
        <Text variant="display" as="h2">
          Studio Press.
        </Text>
        <Inline gap="sm" align="center" wrap>
          <Button color="primary" size="md">
            시작하기
          </Button>
          <Text variant="caption" muted>
            카드 없이 14일
          </Text>
        </Inline>
      </Stack>
    ),
  },
  {
    id: "feature-row",
    label: "Feature trio",
    caption: "히어로 + 3열 핵심 가치 동시 노출.",
    color: "subtle",
    render: () => (
      <Stack gap="xl">
        <Stack gap="md">
          <Eyebrow>Why Studio Press</Eyebrow>
          <Box measure="md">
            <Text variant="display" as="h2">
              기능 말고 어휘.
            </Text>
          </Box>
        </Stack>
        <Grid columns={{ mobile: 1, tablet: 3 }} columnGap="lg" rowGap="lg">
          {[
            ["Composer", "단락 호흡을 아는 editor"],
            ["Calendar", "충돌을 먼저 알아채는 일정"],
            ["Analytics", "metric 이 아닌 문장으로"],
          ].map(([t, d]) => (
            <Stack key={t} gap="xs">
              <IconBox color="primary" variant="tonal" size="md" radius="md">
                <Icon size="sm">
                  <polyline points="20 6 9 17 4 12" />
                </Icon>
              </IconBox>
              <Text variant="h4" as="h3">
                {t}
              </Text>
              <Text variant="caption" muted>
                {d}
              </Text>
            </Stack>
          ))}
        </Grid>
      </Stack>
    ),
  },
  {
    id: "quote",
    label: "Testimonial-led",
    caption: "사회적 증거를 히어로 자리에.",
    color: "elevated",
    render: () => (
      <Stack gap="lg">
        <Box measure="xl">
          <Text variant="h1" as="p">
            “내가 문장으로 일하는 사람이라는 걸 시스템이 안다.”
          </Text>
        </Box>
        <Inline gap="sm" align="center">
          <Avatar size="md">박</Avatar>
          <Stack gap="xs">
            <Text variant="caption" weight="semibold">
              박세영
            </Text>
            <Text variant="caption" muted>
              에세이스트
            </Text>
          </Stack>
          <Spacer />
          <Button color="primary" size="md">
            같은 도구 쓰기
          </Button>
        </Inline>
      </Stack>
    ),
  },
  {
    id: "stacked",
    label: "Stacked deck",
    caption: "tilt 의 의도된 용법 — 손으로 놓은 듯 부채꼴 도판.",
    color: "subtle",
    render: () => (
      <Grid columns={{ mobile: 1, desktop: 2 }} columnGap="xl" rowGap="xl">
        <Stack gap="md">
          <Eyebrow>Editorial system</Eyebrow>
          <Text variant="display" as="h2">
            놓인 듯, 정해진 듯.
          </Text>
          <Box measure="xs">
            <Text variant="body" muted>
              기울기는 손맛처럼 보이지만 시스템 어휘입니다 — `tilt` 한 단계씩,
              모든 컴포넌트가 같은 사다리를 씁니다.
            </Text>
          </Box>
          <Button color="primary" size="md">
            데크 열기
          </Button>
        </Stack>
        <Box selfAlign="center">
          <Stack gap="md">
            <Card padding="md" elevation="lg" tilt="-md">
              <Inline gap="sm" align="baseline" justify="between">
                <Text variant="h2" as="p">
                  1.8M
                </Text>
                <Badge color="sage" dot>
                  +12%
                </Badge>
              </Inline>
              <Text variant="caption" muted>
                Monthly readers
              </Text>
            </Card>
            <Card padding="md" tilt="sm">
              <Stack gap="xs">
                <Text variant="h4" as="p">
                  The shape of a sentence
                </Text>
                <Text variant="caption" muted>
                  본문은 시스템이 잡은 폭 안에서만 흐른다.
                </Text>
                <Inline gap="xs">
                  <Tag size="xs" color="primary" variant="tonal">
                    Draft
                  </Tag>
                  <Tag size="xs" color="stone" variant="outline">
                    1,284 단어
                  </Tag>
                </Inline>
              </Stack>
            </Card>
            <Card padding="md" elevation="lg" tilt="-xs">
              <Inline gap="sm" align="center" justify="between">
                <Inline gap="xs" align="center">
                  <Avatar size="sm">박</Avatar>
                  <Avatar size="sm">JM</Avatar>
                  <Avatar size="sm">조</Avatar>
                </Inline>
                <Text variant="caption" muted>
                  이번 주 248명 합류
                </Text>
              </Inline>
            </Card>
          </Stack>
        </Box>
      </Grid>
    ),
  },
];
