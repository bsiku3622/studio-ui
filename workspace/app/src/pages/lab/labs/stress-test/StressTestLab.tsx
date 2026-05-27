// /demo/stress-test — Long Text Test.
// 모든 atom · molecule 에 비정상적으로 긴 문자열을 주입하고
// overflow · wrap · ellipsis · clip 처리를 한 페이지에 모음.

import { useState, type ReactNode } from "react";

import {
  Accordion,
  AlertBanner,
  Avatar,
  Badge,
  Box,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Chip,
  DataTable,
  Field,
  Grid,
  HelperText,
  Inline,
  Label,
  Link,
  Menu,
  Modal,
  NavItem,
  PageFrame,
  Pagination,
  ProgressBar,
  Select,
  Stack,
  StatCard,
  StatusIcon,
  Switch,
  Tabs,
  Tag,
  Text,
  TextField,
  Tooltip,
  Section as PageSection,
} from "@studio-baeks/studio-ui";

import { DemoNav } from "../../../../components/DemoNav";

const LOREM_SHORT =
  "Excessively long single-word run that should force a wrap or ellipsis decision in every container that hosts it: pneumonoultramicroscopicsilicovolcanoconiosis";

const LOREM_LONG =
  "Studio UI 의 Modern Editorial & Quiet Cream 정체성은 한 호흡으로 굳어진 5 단 ladder 어휘 위에 서 있다. " +
  "이 문장은 일부러 매우 길다. line-height · tracking · text-wrap · paragraph 흐름이 " +
  "Card · TextField · AlertBanner · Tooltip · Menu · DataTable · NavItem 같은 자리에서 " +
  "어떻게 견디는지 확인하려는 목적이다. 한국어 음절 단위 줄바꿈, 라틴 단어 단위 줄바꿈, " +
  "그리고 supercalifragilisticexpialidocious 같은 의도된 unbreakable token 이 동시에 등장한다.";

const LOREM_PARAGRAPHS = [
  "디자인 시스템의 *문장* 은 chrome 보다 먼저 무너진다. Button 라벨이 두 줄을 넘는 순간, " +
  "padding ladder 한 단 위로 자연스럽게 올라타거나, 두 줄 안에서 단정하게 묶여야 한다.",
  "Tooltip 은 자기 자리를 모른다 — viewport 가장자리에서 잘리거나 화살표가 어긋나면 " +
  "정보 전달 자체가 깨진다. 이 페이지가 검증하는 핵심 자리.",
  "NavItem 의 라벨은 sidebar 폭에 갇혀 있다. ellipsis 와 multi-line 사이에서 시스템은 " +
  "한 가지 결정을 가져야 한다. 두 가지 다 보여주는 건 의도되지 않은 *흐름* 이다.",
];

const EMOJI_FAMILIES = "👨‍👩‍👧‍👦 👩🏽‍💻 🧑🏿‍🚀 👨‍❤️‍💋‍👨";
const MULTILANG =
  "English العربية 한국어 日本語 中文 ไทย हिन्दी עברית Ελληνικά Русский " +
  EMOJI_FAMILIES;

// ─────────────────────────────────────────────────────────────────────────────

const Section = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) => (
  <Stack gap="md">
    <Stack gap="xs">
      <Text variant="h2" as="h2">
        {title}
      </Text>
      {hint && (
        <Text variant="caption" muted>
          {hint}
        </Text>
      )}
    </Stack>
    <Card>
      <Stack gap="lg">{children}</Stack>
    </Card>
  </Stack>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <Stack gap="sm">
    <Text variant="overline" muted>
      {label}
    </Text>
    {children}
  </Stack>
);

export const StressTestLab = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [tab, setTab] = useState("a");
  const [textValue, setTextValue] = useState(LOREM_LONG);
  const [selectValue, setSelectValue] = useState<string>();
  const [pageNum, setPageNum] = useState(7);

  const longOptions = [
    {
      value: "a",
      label:
        "Extraordinarily long option label that demands a truncation decision",
    },
    {
      value: "b",
      label: "한국어로도 매우 매우 매우 매우 매우 매우 매우 매우 긴 옵션 라벨",
    },
    { value: "c", label: "Short" },
    { value: "d", label: EMOJI_FAMILIES },
  ];

  return (
    <PageFrame>
      <PageSection paddingY="section">
      <Stack gap="xl">
        <DemoNav />

        <Stack gap="sm">
          <Text variant="display" as="h1">
            Stress Test
          </Text>
          <Text variant="body" muted>
            Long Text · 다국어 · emoji · unbreakable token — 모든 자리가
            텍스트로 얼마나 무너지는지 한 페이지에 모음.
          </Text>
        </Stack>

        {/* ───────── Typography 자체 ───────── */}
        <Section
          title="Typography 흐름"
          hint="Heading · Text · paragraph 가 좁은 column 에서 어떻게 wrap 되는가."
        >
          <Grid columns={2} columnGap="lg" rowGap="md">
            <Box color="subtle" padding="md" radius="md">
              <Stack gap="sm">
                <Text variant="overline" muted>
                  좁은 column (16rem)
                </Text>
                <Box width="lg">
                  <Stack gap="sm">
                    <Text variant="h2" as="h3">
                      {LOREM_SHORT}
                    </Text>
                    <Text variant="body">{LOREM_LONG}</Text>
                  </Stack>
                </Box>
              </Stack>
            </Box>
            <Box color="subtle" padding="md" radius="md">
              <Stack gap="sm">
                <Text variant="overline" muted>
                  paragraph 3 개
                </Text>
                <Stack gap="md">
                  {LOREM_PARAGRAPHS.map((p, i) => (
                    <Text key={i} variant="body">
                      {p}
                    </Text>
                  ))}
                </Stack>
              </Stack>
            </Box>
          </Grid>
          <Row label="다국어 + emoji 가 한 줄에 섞임">
            <Box color="subtle" padding="md" radius="md">
              <Text variant="body">{MULTILANG}</Text>
            </Box>
          </Row>
        </Section>

        {/* ───────── Atoms ───────── */}
        <Section
          title="Atom — 라벨이 비정상적으로 길 때"
          hint="Button · Tag · Chip · Badge · NavItem · Avatar fallback · Tooltip 자리."
        >
          <Row label="Button (sm · md · lg)">
            <Inline gap="sm" wrap>
              <Button size="sm">{LOREM_SHORT}</Button>
              <Button size="md" color="primary">
                대단히 긴 한국어 버튼 라벨 — 두 줄 가능?
              </Button>
              <Button size="lg" variant="plain">
                {EMOJI_FAMILIES} action with emojis
              </Button>
            </Inline>
          </Row>
          <Row label="Tag · Chip · Badge — 폭 갇힌 컨테이너 안에서">
            <Box width="xl" color="subtle" padding="md" radius="md">
              <Inline gap="xs" wrap>
                <Tag>{LOREM_SHORT}</Tag>
                <Chip>매우 매우 매우 매우 긴 한국어 chip 라벨</Chip>
                <Badge color="mustard" variant="plain">
                  {EMOJI_FAMILIES}
                </Badge>
                <Tag color="teal">short</Tag>
                <Tag>another long {LOREM_SHORT.slice(0, 30)}</Tag>
              </Inline>
            </Box>
          </Row>
          <Row label="NavItem — sidebar 폭 (14rem) 갇힘">
            <Box width="lg" color="subtle" padding="sm" radius="md">
              <Stack gap="xs">
                <NavItem>{LOREM_SHORT}</NavItem>
                <NavItem active>
                  한국어 라벨이 두 줄을 넘는 매우 매우 긴 네비게이션 아이템
                </NavItem>
                <NavItem>{EMOJI_FAMILIES} feeds</NavItem>
                <NavItem disabled>disabled with long text inside</NavItem>
              </Stack>
            </Box>
          </Row>
          <Row label="Avatar fallback — 시스템이 grapheme 단위로 첫 2 자리만">
            <Inline gap="md" align="center" wrap>
              <Avatar size="sm">RIDICULOUSLY LONG</Avatar>
              <Avatar size="md">한글이니셜</Avatar>
              <Avatar size="md">박세영</Avatar>
              {/* ZWJ emoji sequence — byte slice 시 깨지지만 시스템이 grapheme 으로 안전 */}
              <Avatar size="lg">{EMOJI_FAMILIES}</Avatar>
              <Avatar size="lg">{"🧑🏿‍🚀👨‍👩‍👧‍👦"}</Avatar>
              <StatusIcon status="error" size="lg" />
            </Inline>
          </Row>
          <Row label="Tooltip — viewport edge 에서 잘리지 않는가">
            <Inline gap="md">
              <Tooltip content={LOREM_LONG} side="top">
                <Button variant="outline">긴 tooltip (top)</Button>
              </Tooltip>
              <Tooltip content={EMOJI_FAMILIES + " " + MULTILANG} side="right">
                <Button variant="outline">다국어 tooltip (right)</Button>
              </Tooltip>
            </Inline>
          </Row>
        </Section>

        {/* ───────── Form ───────── */}
        <Section
          title="Form — 입력 값이 폭을 넘을 때"
          hint="Field · TextField · Select · Helper · Label."
        >
          <Grid columns={2} columnGap="lg" rowGap="md">
            <Stack gap="sm">
              <Label htmlFor="long-name">
                극도로 긴 label — 폼 라벨이 한 줄에 안 들어맞는 경우의 흐름
              </Label>
              <Field
                id="long-name"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
              />
              <HelperText>{LOREM_LONG}</HelperText>
            </Stack>
            <Stack gap="sm">
              <TextField
                label={LOREM_SHORT}
                helper={LOREM_LONG}
                placeholder={EMOJI_FAMILIES + " " + LOREM_SHORT}
                defaultValue={LOREM_SHORT}
              />
            </Stack>
            <Stack gap="sm">
              <Label htmlFor="long-select">긴 옵션이 섞인 Select</Label>
              <Select
                value={selectValue}
                onValueChange={setSelectValue}
                options={longOptions}
                placeholder="아주아주 긴 placeholder 가 들어가는 select 자리"
              />
            </Stack>
            <Stack gap="sm">
              <Switch>{LOREM_SHORT}</Switch>
              <Checkbox>{LOREM_LONG.slice(0, 240)}</Checkbox>
            </Stack>
          </Grid>
        </Section>

        {/* ───────── Cards ───────── */}
        <Section
          title="Card · StatCard · AlertBanner"
          hint="제목 · 값 · description 자리가 모두 길 때."
        >
          <Grid columns={3} columnGap="md" rowGap="md">
            <Card>
              <Stack gap="xs">
                <Text variant="caption" muted>
                  {LOREM_SHORT}
                </Text>
                <Text variant="h2" as="h3">
                  {LOREM_SHORT}
                </Text>
                <Text variant="body">{LOREM_LONG}</Text>
              </Stack>
            </Card>
            <StatCard
              label="비정상적으로 긴 metric label"
              value="₩ 1,234,567,890,123,456"
              delta="+9999.99%"
              trend="up"
            />
            <StatCard
              label={LOREM_SHORT}
              value={EMOJI_FAMILIES}
              delta="-127.43%"
              trend="down"
            />
          </Grid>
          <AlertBanner status="warning" title={LOREM_SHORT}>
            {LOREM_LONG}
          </AlertBanner>
          <AlertBanner
            status="error"
            title="짧은 제목"
            action={<Button size="sm">{LOREM_SHORT.slice(0, 40)}</Button>}
          >
            {LOREM_LONG}
          </AlertBanner>
        </Section>

        {/* ───────── Navigation ───────── */}
        <Section
          title="Navigation — 좁은 폭에서"
          hint="Breadcrumb · Pagination · Tabs · Accordion."
        >
          <Row label="Breadcrumb (긴 segment)">
            <Breadcrumb
              items={[
                { label: "Home", href: "#" },
                { label: "한국어 매우 긴 segment", href: "#" },
                { label: LOREM_SHORT, href: "#" },
                { label: EMOJI_FAMILIES + " current page" },
              ]}
            />
          </Row>
          <Row label="Pagination (총 9999 pages)">
            <Pagination
              page={pageNum}
              pageCount={9999}
              onPageChange={setPageNum}
            />
          </Row>
          <Row label="Tabs — 라벨 4 개 모두 김">
            <Tabs value={tab} onValueChange={setTab}>
              <Tabs.List>
                <Tabs.Trigger value="a">매우 긴 첫 번째 탭 라벨</Tabs.Trigger>
                <Tabs.Trigger value="b">Extraordinarily long tab</Tabs.Trigger>
                <Tabs.Trigger value="c">{EMOJI_FAMILIES} emoji tab</Tabs.Trigger>
                <Tabs.Trigger value="d">{LOREM_SHORT.slice(0, 24)}</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Panel value={tab}>
                <Box padding="md">
                  <Text variant="body">{LOREM_LONG}</Text>
                </Box>
              </Tabs.Panel>
            </Tabs>
          </Row>
          <Row label="Accordion — 제목과 본문 모두 김">
            <Accordion defaultValue={["a"]}>
              <Accordion.Item id="a" title={LOREM_SHORT}>
                {LOREM_LONG}
              </Accordion.Item>
              <Accordion.Item id="b" title="한국어로도 매우 매우 매우 긴 제목 자리에 라벨">
                {LOREM_PARAGRAPHS.join("\n\n")}
              </Accordion.Item>
            </Accordion>
          </Row>
        </Section>

        {/* ───────── DataTable ───────── */}
        <Section
          title="DataTable — cell 값이 모두 길 때"
          hint="컬럼 폭 분배 · 셀 내부 ellipsis · sort 동작."
        >
          <DataTable
            rowKey={(r) => r.id}
            data={[
              {
                id: "1",
                name: "Pneumonoultramicroscopicsilicovolcanoconiosis Holdings International (Worldwide) Limited",
                plan: LOREM_SHORT,
                events: 999_999_999,
                note: LOREM_LONG,
              },
              {
                id: "2",
                name: "주식회사 매우매우매우매우매우매우매우 긴 한국어 회사명 글로벌",
                plan: "Pro",
                events: 1,
                note: EMOJI_FAMILIES + " " + LOREM_SHORT,
              },
              {
                id: "3",
                name: "Short Co.",
                plan: "Enterprise enterprise enterprise enterprise plan",
                events: 12483,
                note: "—",
              },
            ]}
            columns={[
              {
                key: "name",
                header: "Company name (overflow expected)",
                sortable: true,
                width: "fill",
              },
              { key: "plan", header: "Plan label", width: "md" },
              {
                key: "events",
                header: "Events (huge)",
                align: "right",
                sortable: true,
                width: "sm",
              },
              {
                key: "note",
                header: "Note — paragraph length cell",
                width: "fill",
                render: (r) => (
                  <Text variant="caption" muted>
                    {r.note}
                  </Text>
                ),
              },
            ]}
            page={1}
            pageCount={1}
            onPageChange={() => {}}
          />
        </Section>

        {/* ───────── Overlays ───────── */}
        <Section
          title="Overlay — Modal · Menu · Progress"
          hint="overlay 본문이 viewport 를 넘으면 스크롤 · 자르기 어느 쪽인가."
        >
          <Inline gap="md" align="center" wrap>
            <Button onClick={() => setModalOpen(true)} color="primary">
              긴 본문 modal 열기
            </Button>
            <Box width="xl">
              <ProgressBar value={87} />
            </Box>
          </Inline>
          <Row label="Link — 긴 라벨의 wrap">
            <Box width="xl" color="subtle" padding="md" radius="md">
              <Stack gap="sm">
                <Link href="#">{LOREM_SHORT}</Link>
                <Link href="#" underline="always">
                  한국어로도 매우 매우 매우 매우 긴 링크 라벨 — underline always
                </Link>
                <Text variant="caption" muted>
                  본문 흐름 안의 inline link.{" "}
                  <Link href="#">{LOREM_SHORT.slice(0, 40)}</Link>{" "}
                  뒷 문장이 자연스럽게 이어진다.
                </Text>
              </Stack>
            </Box>
          </Row>
          <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title={LOREM_SHORT}
          >
            <Modal.Body>
              <Stack gap="md">
                {LOREM_PARAGRAPHS.concat(LOREM_PARAGRAPHS, LOREM_PARAGRAPHS).map(
                  (p, i) => (
                    <Text key={i} variant="body">
                      {p}
                    </Text>
                  ),
                )}
              </Stack>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Cancel — 매우 긴 버튼 라벨도 footer 에서
              </Button>
              <Button color="primary" onClick={() => setModalOpen(false)}>
                {LOREM_SHORT.slice(0, 36)}
              </Button>
            </Modal.Footer>
          </Modal>
          <Row label="Menu — 항목이 모두 김">
            <Box color="subtle" padding="md" radius="md" width="xl">
              <Menu>
                <Menu.Item>{LOREM_SHORT}</Menu.Item>
                <Menu.Item>한국어 매우 매우 매우 매우 긴 메뉴 항목</Menu.Item>
                <Menu.Item>{EMOJI_FAMILIES} action</Menu.Item>
                <Menu.Item disabled>disabled — long disabled label here</Menu.Item>
              </Menu>
            </Box>
          </Row>
        </Section>
      </Stack>
      </PageSection>
    </PageFrame>
  );
};
