// / — Studio UI Landing. "The Specimen Table" — 디자인 시스템을 인쇄된
// editorial 객체로 제시한다. 거대한 타이포 척추는 그대로 두되, 비어 있던
// 여백을 *살아있는 컴포넌트 도판(plate)* 으로 채운다. 페이지가 곧 시스템의
// 자기 증명 — 흩뿌려진 도판들이 약간씩 기울어 스튜디오 작업대처럼 놓인다.
//
// 미적 원칙 (사용자 디렉션): 거대 Bricolage display 와 작은 Pretendard 설명을
// *극명하게* 대비시킨다. 한 섹션의 유일한 큰/굵은 요소는 display 하나뿐.
// 거대 display 안 한글 절은 primary accent (terracotta) 로 찍어 흑/적 대비.
// 도판은 회전(transform) 만 비-시스템 — 크기·색·시간은 전부 토큰/시스템 prop.

import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Dot,
  Grid,
  Icon,
  IconBox,
  Inline,
  PageFrame,
  ProgressRing,
  Rating,
  Section,
  Spacer,
  Stack,
  StatCard,
  StudioBaeksLogo,
  StudioUILogo,
  Switch,
  Tag,
  Text,
  tokens,
  useBreakpoint,
} from "@studio-baeks/studio-ui";
import type { LayoutTilt } from "@studio-baeks/studio-ui";

import { SITE_NAV, SiteBrand, useSiteNavHandler } from "../_site/chrome";

// ─────────────────────────────────────────────────────────────────────────────
// data

const PROMISES = [
  {
    no: "01",
    en: "Decide four things",
    ko: "컴포넌트의 결정 단위",
    desc: "컴포넌트 별로 color · variant · size · status 만 고르면 끝. shadow · padding · radius · motion 은 시스템이 맞춰 줍니다.",
  },
  {
    no: "02",
    en: "Global theme for everywhere",
    ko: "한번의 테마 설정",
    desc: "primaryColor 와 isDark 한 번이면 80 개 컴포넌트가 함께 바뀝니다. 페이지마다 손볼 일 없습니다.",
  },
  {
    no: "03",
    en: "Accessible by default",
    ko: "접근성은 기본값",
    desc: "focus ring · 색 대비 · reduced-motion 이 처음부터 켜져 있습니다. 따로 챙기지 않아도 됩니다.",
  },
];

const SYSTEMS = [
  {
    no: "1",
    en: "Color System",
    ko: "OKLCH 8 accent × 7 slot. solid·tonal·outline·ghost 4 강도 ladder.",
  },
  {
    no: "2",
    en: "Shape System",
    ko: "5 단 ladder이 컴포넌트 모양 결정. height·padding·radius·gap.",
  },
  {
    no: "3",
    en: "Motion System",
    ko: "role 기반 (press·state·enter·exit). reduced-motion 자동 대응.",
  },
  {
    no: "4",
    en: "Interaction System",
    ko: ".is-interactive opt-in. disabled·loading·focus ring 일관.",
  },
  {
    no: "5",
    en: "Layout System",
    ko: "width/height intent · z-tier · self-flow. margin 없음 — Spacer 가 짝.",
  },
] as const;

const METRICS = [
  { value: "5", en: "Systems", ko: "Color · Shape · Motion · Interaction · Layout" },
  { value: "80", en: "Components", ko: "Primitive → Template, 6 레이어" },
  { value: "5", en: "Absolute rules", ko: "TS 토큰 · CSS 클래스 · 레이어 경계" },
];

const VERSION = "0.1.0";

const SPECIMEN_ACCENTS = [
  "terracotta",
  "rust",
  "mustard",
  "sage",
  "teal",
  "mauve",
  "sky",
  "stone",
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// editorial primitives

const Kicker = ({ children }: { children: ReactNode }) => (
  <Text variant="overline" muted>
    {children}
  </Text>
);

// 도판 — 컴포넌트 견본 한 장. 작업대에 놓인 듯 살짝 기운다 (회전은 비-토큰
// CSS — 크기·색·시간 아님 → 절대 규칙 1 비위반). caption 은 작은 overline.
const Plate = ({
  caption,
  tilt,
  children,
}: {
  caption: string;
  tilt?: LayoutTilt;
  children: ReactNode;
}) => {
  return (
    <Box tilt={tilt}>
      <Card elevation="sm" padding="md">
        <Stack gap="md">
          {children}
          <Inline gap="xs" align="center">
            <Dot color="stone" size="xs" />
            <Kicker>{caption}</Kicker>
          </Inline>
        </Stack>
      </Card>
    </Box>
  );
};

// 커버 우측 — 흩뿌려진 도판 클러스터 (시스템이 자기를 증명한다).
// tilt 부호만 번갈아 — magnitude 동일(sm), elevation 동일(sm) 으로 일정한 박자.
const CoverCollage = () => (
  <Stack gap="lg">
    <Plate caption="StatCard · trend" tilt="-sm">
      <StatCard
        label="Components"
        value="80"
        delta="+5"
        trend="up"
        subtext="Primitive → Template"
        padding="sm"
      />
    </Plate>

    <Plate caption="Button · 4 variants" tilt="sm">
      <Inline gap="sm" wrap>
        <Button color="primary" size="sm">
          Primary
        </Button>
        <Button color="primary" variant="tonal" size="sm">
          Tonal
        </Button>
        <Button color="stone" variant="outline" size="sm">
          Outline
        </Button>
      </Inline>
    </Plate>

    <Plate caption="Accent palette · 8" tilt="-sm">
      <Inline gap="sm" wrap align="center">
        {SPECIMEN_ACCENTS.map((c) => (
          <Dot key={c} color={c} size="md" />
        ))}
      </Inline>
    </Plate>

    <Plate caption="State · marker" tilt="sm">
      <Inline gap="md" align="center" wrap>
        <ProgressRing value={72} color="sage" size="lg" />
        <Stack gap="sm">
          <Inline gap="xs" align="center">
            <Avatar size="sm" color="terracotta">
              SB
            </Avatar>
            <Avatar size="sm" color="teal">
              UI
            </Avatar>
            <Avatar size="sm" color="mustard">
              +6
            </Avatar>
          </Inline>
          <Inline gap="xs" align="center" wrap>
            <Badge color="sage" dot>
              live
            </Badge>
            <Switch defaultChecked aria-label="theme" />
            <Rating value={4} readOnly size="sm" aria-label="rating" />
          </Inline>
        </Stack>
      </Inline>
    </Plate>
  </Stack>
);

// 시스템 행 옆 작은 대표 도형 — 5 시스템을 *형태* 로 한 번 보여준다.
const SystemArtifact = ({ id }: { id: string }) => {
  if (id === "1")
    return (
      <Inline gap="xs" align="center">
        {(["terracotta", "mustard", "sage", "teal"] as const).map((c) => (
          <Dot key={c} color={c} size="sm" />
        ))}
      </Inline>
    );
  if (id === "2")
    return (
      <Inline gap="xs" align="center">
        {(["sm", "md", "lg"] as const).map((r) => (
          <Box
            key={r}
            color="stone"
            variant="tonal"
            radius={r}
            width="xs"
            height="xs"
          />
        ))}
      </Inline>
    );
  if (id === "3")
    return (
      <Inline gap="sm" align="center">
        {(["xs", "sm", "md", "lg"] as const).map((s) => (
          <Dot key={s} color="rust" size={s} />
        ))}
      </Inline>
    );
  if (id === "4")
    return (
      <Inline gap="xs" align="center">
        <Chip color="primary" variant="tonal">
          opt-in
        </Chip>
        <Switch defaultChecked aria-label="interaction" />
      </Inline>
    );
  return (
    <Inline gap="xs" align="center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Box key={i} color="stone" variant="tonal" radius="sm" width="xs" height="xs" />
      ))}
    </Inline>
  );
};

// 코너 크롭 합성 — *의도적으로 비-시스템*. crop(고정창 + scale/mask)은
// 토큰 facet 으로 만들면 knob 만 늘어 최소 선택 원칙에 역행한다 (theory:
// layout.md "비-시스템 · 페이지 크롭 합성"). 따라서 토큰화 대신 *치수를
// 의도-명명 단일 상수* 로 고정해 매직넘버를 없앤다. 한 자리만 고치면 된다.
const COVER_CROP = {
  // 우하단에 보이는 크롭 창
  windowW: "30rem",
  windowH: "18rem",
  // 실사이즈 카드 폭 (창보다 커서 좌상단으로 bleed — 줄이지 않음)
  cardW: "36rem",
} as const;

// Docs 사이트 프리뷰 썸네일 — 브라우저 chrome + docs 레이아웃 목업.
// 클릭 → /docs. 전부 시스템 컴포넌트·토큰 (raw HTML 없음).
const DOCS_NAV = ["philosophy", "theory", "systems", "reference"] as const;
const DOCS_SYSTEMS = ["Color", "Shape", "Motion", "Layout"] as const;

const DocsPreview = ({ onOpen }: { onOpen: () => void }) => (
  <Box
    as="button"
    type="button"
    onClick={onOpen}
    className="studio-ui-is-interactive"
    width="full"
    style={{
      display: "block",
      textAlign: "left",
      padding: 0,
      cursor: "pointer",
      background: "transparent",
      border: "none",
    }}
  >
    <Card padding="none" clip elevation="lg">
      {/* 브라우저 chrome */}
      <Box paddingX="md" paddingY="sm">
        <Inline gap="sm" align="center">
          <Inline gap="xs" align="center">
            <Dot color="rust" size="xs" />
            <Dot color="mustard" size="xs" />
            <Dot color="sage" size="xs" />
          </Inline>
          <Spacer />
          <Text variant="caption" muted style={{ fontFamily: tokens.font.mono }}>
            studio-ui — /docs
          </Text>
        </Inline>
      </Box>
      <Divider />
      {/* docs 레이아웃 — 좌 사이드바 · 우 본문 (gap 0 = 밀착) */}
      <Inline align="stretch">
        <Box
          color="canvas"
          paddingX="md"
          paddingY="md"
          minWidth="sm"
        >
          <Stack gap="xs">
            {DOCS_NAV.map((n, i) =>
              i === 1 ? (
                <Box
                  key={n}
                  color="primary"
                  variant="tonal"
                  radius="sm"
                  paddingX="sm"
                  paddingY="xs"
                >
                  <Text variant="caption" weight="semibold" color="primary">
                    {n}
                  </Text>
                </Box>
              ) : (
                <Box key={n} paddingX="sm" paddingY="xs">
                  <Text variant="caption" muted>
                    {n}
                  </Text>
                </Box>
              ),
            )}
          </Stack>
        </Box>
        <Divider orientation="vertical" />
        <Box grow padding="lg">
          <Stack gap="md">
            <Stack gap="xs">
              <Text variant="overline" muted>
                Source of truth
              </Text>
              <Text variant="h4" as="p">
                theory.md
              </Text>
            </Stack>
            <Stack gap="xs">
              <Text variant="caption" muted>
                5 시스템 quint · 6 레이어 · 절대 규칙 5 · 토큰 아키텍처.
              </Text>
              <Text variant="caption" muted>
                구현이 불가능해 보이면 API 가 불완전한 것이다.
              </Text>
            </Stack>
            <Box
              color="elevated"
              radius="md"
              padding="sm"
              texture="lines"
            >
              <Text
                variant="caption"
                style={{ fontFamily: tokens.font.mono }}
              >
                tokens.color.accent.terracotta.s500
              </Text>
            </Box>
            <Inline gap="xs" wrap>
              {DOCS_SYSTEMS.map((s) => (
                <Tag key={s} size="xs" color="stone" variant="outline">
                  {s}
                </Tag>
              ))}
            </Inline>
          </Stack>
        </Box>
      </Inline>
    </Card>
  </Box>
);

// 섹션 머리 — 잡지 기사 오프너: [kicker ········ NN] 메타 행 + hairline rule +
// 거대 display(영문 fg + 한글 절 primary) + 작은 설명. docs masthead·ppt 코너
// 메타와 같은 editorial 어휘로 사이트 전체 목소리를 통일한다.
const Masthead = ({
  kicker,
  index,
  en,
  enAccent,
  sub,
}: {
  kicker: string;
  index?: string;
  en: ReactNode;
  enAccent?: ReactNode;
  sub?: ReactNode;
}) => (
  <Stack gap="lg">
    <Stack gap="md">
      <Inline align="baseline" gap="md">
        <Kicker>{kicker}</Kicker>
        <Spacer />
        {index !== undefined && <Kicker>{index}</Kicker>}
      </Inline>
      <Divider />
      <Text variant="display" as="h2">
        {en}
        {enAccent !== undefined && (
          <>
            <br />
            <Text as="span" variant="display" color="primary">
              {enAccent}
            </Text>
          </>
        )}
      </Text>
    </Stack>
    {sub !== undefined && (
      <Box>
        <Text variant="lead" muted>
          {sub}
        </Text>
      </Box>
    )}
  </Stack>
);

// ─────────────────────────────────────────────────────────────────────────────
// page

export const HomePage = () => {
  const navigate = useNavigate();
  const onSiteNav = useSiteNavHandler();
  // 2-col split(COVER·MANIFESTO·COLOPHON crop)은 진짜 desktop(≥1280)에서만.
  // tablet(768~1279)은 좁아 plate 가 거대 display 와 겹치므로 단일 컬럼 stack.
  const isDesktop = useBreakpoint() === "desktop";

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
          <Text variant="caption" muted>© 2026</Text>
          <StudioBaeksLogo variant="caption" />
          <Spacer />
          <Text variant="caption" muted>
            Modern Editorial &amp; Quiet Cream · v{VERSION}
          </Text>
        </Inline>
      }
    >
      {/* ── COVER — 좌측 거대 타이포 척추 · 우측 살아있는 도판 클러스터 ── */}
      <Section tall color="canvas" bg="aurora">
        {isDesktop ? (
          <Grid columns={12} columnGap="xl">
            <Box colSpan={7} minWidth="0">
              <Stack gap="xl">
                <Stack gap="md">
                  <Kicker>Modern Editorial &amp; Quiet Cream</Kicker>
                  <Stack>
                    <Text variant="display" as="h1">
                      <Text as="span" variant="display" color="primary">
                        Design Faster
                      </Text>{" "}
                      with
                    </Text>
                    <StudioUILogo variant="display" />
                  </Stack>
                </Stack>

                <Box maxWidth="xl">
                  <Text variant="lead" muted>
                    Studio UI는 Studio Baeks의 첫 번째 디자인 시스템입니다.
                    Modern Editorial &amp; Quiet Cream 정체성 위에서, 다섯 개
                    시스템이 80개 컴포넌트의 시각적 결정을 나눠 맡아 고를 게 적고
                    일관된 인터페이스를 만듭니다.
                  </Text>
                </Box>

                <Inline gap="md" wrap>
                  <Button
                    color="primary"
                    size="lg"
                    onClick={() => navigate("/docs")}
                  >
                    Read Docs
                  </Button>
                  <Button
                    color="stone"
                    variant="outline"
                    size="lg"
                    onClick={() => navigate("/demo")}
                  >
                    See Demos
                  </Button>
                </Inline>

                <Box paddingY="sm">
                  <Divider />
                </Box>

                <Inline gap="lg" align="center" wrap>
                  <Text variant="caption" muted>
                    v{VERSION}
                  </Text>
                  <Divider orientation="vertical" />
                  <StudioUILogo type="npm-inline" variant="caption" />
                </Inline>
              </Stack>
            </Box>
            <Box colSpan={5} minWidth="0" selfAlign="center">
              <CoverCollage />
            </Box>
          </Grid>
        ) : (
          <Stack gap="xl">
            <Stack gap="md">
              <Kicker>Studio Baeks — Design System</Kicker>
              <Stack>
                <Text variant="display" as="h1">
                  <Text as="span" variant="display" color="primary">
                    Design Faster
                  </Text>{" "}
                  with
                </Text>
                <StudioUILogo variant="display" />
              </Stack>
            </Stack>
            <Box>
              <Text variant="lead" muted>
                Studio UI는 Studio Baeks의 첫 번째 디자인 시스템입니다. Modern
                Editorial &amp; Quiet Cream 정체성 위에서 다섯 개 시스템이 80개
                컴포넌트의 시각적 결정을 나눠 맡습니다.
              </Text>
            </Box>
            <Inline gap="md" wrap>
              <Button color="primary" size="lg" onClick={() => navigate("/docs")}>
                Read Docs
              </Button>
              <Button
                color="stone"
                variant="outline"
                size="lg"
                onClick={() => navigate("/demo")}
              >
                See Demos
              </Button>
            </Inline>
            <CoverCollage />
          </Stack>
        )}
      </Section>

      {/* ── MANIFESTO ── */}
      <Section color="subtle" paddingY="section" bg="noise">
        <Masthead
          kicker="Why Studio UI"
          index="01 / 03"
          en="Beautiful DX."
          enAccent="아름다운 개발자 경험."
          sub="개발자가 결정하는 것이 적습니다. 나머지는 시스템이 책임집니다."
        />
        <Box>
          {PROMISES.map((p, i) => (
            <Box key={p.no}>
              {i > 0 && <Divider />}
              <Box paddingY="xl">
                {isDesktop ? (
                  <Grid columns={12} columnGap="lg">
                    <Box colSpan={2}>
                      <Text variant="h1" as="p" muted>
                        {p.no}
                      </Text>
                    </Box>
                    <Box colSpan={4}>
                      <Stack gap="xs">
                        <Text variant="h3" as="h3">
                          {p.en}
                        </Text>
                        <Text variant="overline" muted>
                          {p.ko}
                        </Text>
                      </Stack>
                    </Box>
                    <Box colSpan={6}>
                      <Text variant="body" muted>
                        {p.desc}
                      </Text>
                    </Box>
                  </Grid>
                ) : (
                  <Stack gap="sm">
                    <Inline gap="md" align="baseline">
                      <Text variant="h2" as="p" muted>
                        {p.no}
                      </Text>
                      <Stack gap="xs">
                        <Text variant="h3" as="h3">
                          {p.en}
                        </Text>
                        <Text variant="overline" muted>
                          {p.ko}
                        </Text>
                      </Stack>
                    </Inline>
                    <Text variant="body" muted>
                      {p.desc}
                    </Text>
                  </Stack>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      {/* ── CONTENTS — five systems, each shown as a form ── */}
      <Section color="canvas" paddingY="section">
        <Masthead
          kicker="Contents"
          index="02 / 03"
          en="80 Components by"
          enAccent="5 Systems."
          sub="모든 시각 결정을 다섯 시스템이 나눠 맡습니다."
        />
        <Box>
          {SYSTEMS.map((s, i) => (
            <Box key={s.en}>
              {i > 0 && <Divider />}
              <Box paddingY="xl">
                <Inline gap="lg" align="center" wrap>
                  <Text variant="h3" as="p" muted>
                    {s.no}
                  </Text>
                  <Box minWidth="lg">
                    <Text variant="h2" as="h3">
                      {s.en}
                    </Text>
                  </Box>
                  <Box grow minWidth="lg">
                    <Text variant="body" muted>
                      {s.ko}
                    </Text>
                  </Box>
                  <SystemArtifact id={s.no} />
                </Inline>
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      {/* ── METRICS band — 큰 숫자 + 진행 링 도판 ── */}
      <Section color="elevated" paddingY="section">
        <Kicker>WE HAVE</Kicker>
        <Grid
          columns={{ mobile: 1, tablet: 3, desktop: 3 }}
          columnGap="xl"
          rowGap="lg"
        >
          {METRICS.map((m) => (
            <Inline key={m.en} gap="lg" align="center">
              <Stack gap="xs">
                <Text variant="display" as="p">
                  {m.value}
                </Text>
                <Text variant="h3" as="p">
                  {m.en}
                </Text>
                <Text variant="caption" muted>
                  {m.ko}
                </Text>
              </Stack>
            </Inline>
          ))}
        </Grid>
      </Section>

      {/* ── SPECIMEN — 한 컴포넌트의 결정 곱을 도판 콜라주로 ── */}
      <Section color="canvas" paddingY="section">
        <Masthead
          kicker="Specimen"
          index="03 / 03"
          en="한 컴포넌트를 만드는"
          enAccent="3가지 요소."
          sub="한 컴포넌트는 color × variant × size 의 곱. 나머지는 시스템이 정합니다."
        />
        <Grid
          columns={{ mobile: 1, tablet: 2, desktop: 3 }}
          columnGap="lg"
          rowGap="lg"
        >
          <Plate caption="color × variant">
            <Stack gap="sm">
              {(["solid", "tonal", "outline", "ghost"] as const).map((v) => (
                <Inline key={v} gap="sm" align="center">
                  <Box
                    color="primary"
                    variant={v}
                    radius="md"
                    width="sm"
                    height="xs"
                  />
                  <Text variant="caption" muted>
                    {v}
                  </Text>
                </Inline>
              ))}
            </Stack>
          </Plate>

          <Plate caption="size ladder">
            <Inline gap="sm" align="end" wrap>
              {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
                <Button key={s} color="primary" variant="tonal" size={s}>
                  {s}
                </Button>
              ))}
            </Inline>
          </Plate>

          <Plate caption="status × marker">
            <Stack gap="sm">
              <Inline gap="xs" wrap>
                <Badge status="success" dot>
                  success
                </Badge>
                <Badge status="warning" dot>
                  warning
                </Badge>
                <Badge status="error" dot>
                  error
                </Badge>
              </Inline>
              <Inline gap="sm" align="center">
                <ProgressRing value={64} color="teal" size="md" />
                <Rating value={4} readOnly size="sm" aria-label="rating" />
              </Inline>
            </Stack>
          </Plate>
        </Grid>
      </Section>

      {/* ── COLOPHON / CTA — 우하단 빈 공간에 Docs 프리뷰를 실사이즈 그대로
          코너 크롭 (ExplorerIndex Tile 과 같은 overflow+mask 기법) ── */}
      <Section tall color="subtle" bg="aurora">
        <Box position="relative">
          <Stack gap="xl">
            <Stack gap="md">
              <Kicker>Colophon</Kicker>
              <Text variant="display" as="h2">
                시스템을 구성하는
                <br />
                <Text as="span" variant="display" color="primary">
                  단단한 이론
                </Text>
              </Text>
            </Stack>
            <Box maxWidth="xl">
              <Text variant="lead" muted>
                문서와 라이브 데모, 두 길로 둘러봅니다.
              </Text>
            </Box>
            <Inline gap="md" wrap>
              <Button
                color="primary"
                size="lg"
                onClick={() => navigate("/docs")}
              >
                문서 읽기
              </Button>
              <Button
                color="stone"
                variant="outline"
                size="lg"
                onClick={() => navigate("/demo")}
              >
                데모 보기
              </Button>
            </Inline>
            <Box paddingY="sm">
              <Divider />
            </Box>
            <Inline gap="md" align="center" wrap>
              <IconBox color="primary" variant="tonal" size="sm">
                <Icon size="sm">
                  <polyline points="20 6 9 17 4 12" />
                </Icon>
              </IconBox>
              <Text variant="caption" muted>
                TS 토큰 · CSS 클래스 · 레이어 경계 · web→core · palette 격리 —
                절대 규칙 5
              </Text>
            </Inline>
          </Stack>

          {/* 코너 크롭 창 — 실사이즈 카드가 우하단에 붙고 좌상단으로 bleed.
              데스크탑 전용 editorial flourish. */}
          {isDesktop && (
            <Box
              position="absolute"
              insetRight="0"
              insetBottom="0"
              style={{
                width: COVER_CROP.windowW,
                height: COVER_CROP.windowH,
                overflow: "hidden",
                borderTopLeftRadius: tokens.shapes.radius.layout.lg,
              }}
            >
              <Box
                position="absolute"
                insetRight="0"
                insetBottom="0"
                style={{ width: COVER_CROP.cardW }}
              >
                <DocsPreview onOpen={() => navigate("/docs")} />
              </Box>
            </Box>
          )}
        </Box>
      </Section>
    </PageFrame>
  );
};
