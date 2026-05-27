// Templates registry entries (4). 풀 레이아웃 셸이라 live 렌더 대신 설명 카드.
//   *Frame 은 100dvh/viewport 고정이라 Explorer content 안에 그대로 렌더하면
//   레이아웃을 점령한다 — prop 요약 + /demo 링크로 안내.

import { Box, Card, Inline, Stack, Tag, Text } from "@studio-baeks/studio-ui";

import type { ComponentEntry } from "./types";

const TemplateNote = ({
  title,
  lines,
  demo,
}: {
  title: string;
  lines: string[];
  demo?: string;
}) => (
  <Card>
    <Stack gap="md">
      <Text variant="h3" as="h2">
        {title}
      </Text>
      <Stack gap="xs">
        {lines.map((l) => (
          <Text key={l} variant="body" muted>
            · {l}
          </Text>
        ))}
      </Stack>
      {demo !== undefined && (
        <Inline gap="sm" align="center">
          <Tag size="sm" color="primary" variant="plain">
            live
          </Tag>
          <Box
            as="a"
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit" }}
          >
            <Text variant="body">{demo} (새 창)</Text>
          </Box>
        </Inline>
      )}
    </Stack>
  </Card>
);

const note = (
  id: string,
  name: string,
  blurb: string,
  lines: string[],
  demo?: string,
): ComponentEntry => ({
  kind: "component",
  id,
  name,
  layer: "Templates",
  component: TemplateNote,
  blurb,
  interactiveOnly: true,
  render: () => <TemplateNote title={name} lines={lines} demo={demo} />,
});

export const templateEntries: ComponentEntry[] = [
  note(
    "app-frame",
    "AppFrame",
    "App 아키타입 — 지속 nav chrome.",
    [
      "navigation 3 category — local · global · account",
      "chrome 5 축 — desktopSidebar · desktopHeaderNav · brandNav · mobileDrawer · mobileDock",
      "각 축은 boolean | 'local' | 'global'",
      "brand · header · account 3 앵커 + aside · navBottom 슬롯",
    ],
    "/demo/dashboard",
  ),
  note(
    "page-frame",
    "PageFrame",
    "Page 아키타입 — marketing topbar + 문서 스크롤.",
    [
      "가운데 정렬 container + 넓은 거터 (editorial whitespace)",
      "brand · nav(global) · header · footer 슬롯",
      "≥768 topbar / <768 drawer 자동 전환",
    ],
    "/demo/marketing",
  ),
  note(
    "focus-frame",
    "FocusFrame",
    "Focus 아키타입 — nav 없는 단일 작업 한 칸.",
    [
      "auth · 404 · paywall · onboarding step",
      "header(위) · footer(아래) · width ladder (sm~xl)",
      "Card 강제 안 함 — 소비자가 children 을 감쌈",
    ],
  ),
  note(
    "section",
    "Section",
    "PageFrame 의 컨텐츠 단위 — 한 호흡 자리.",
    [
      "full-bleed bg + container + 96px 잡지 padding",
      "color · tall · paddingY prop",
      "tokens.layout.section 직접 호출 (ShapeSizes ladder 와 직교)",
    ],
  ),
];
