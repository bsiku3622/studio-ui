// /demo/dev — Token Inspector + CSS Variable Viewer.
// tokens 객체를 트리로 펼쳐서 각 값의 *CSS var 이름* 과 *실제 computed 값* 을 표시.
// rem → px 환산, 색 swatch, 검색.

import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Card,
  Code,
  Divider,
  Field,
  Inline,
  Kbd,
  PageFrame,
  Stack,
  Tag,
  Text,
  Section,
} from "@studio-baeks/studio-ui";

import { tokens } from "@studio-baeks/studio-ui";

// ─────────────────────────────────────────────────────────────────────────────
// tokens 객체를 (path, value) flat pair 로 변환

type Entry = {
  path: string[];
  value: string;
};

const isVar = (s: string) => typeof s === "string" && s.includes("var(");

const flatten = (obj: unknown, path: string[] = []): Entry[] => {
  const out: Entry[] = [];
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [key, v] of Object.entries(obj)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out.push(...flatten(v, [...path, key]));
    } else if (typeof v === "string") {
      out.push({ path: [...path, key], value: v });
    }
  }
  return out;
};

const extractVarName = (varExpr: string): string | null => {
  const m = varExpr.match(/var\(([^,)]+)/);
  return m && m[1] ? m[1].trim() : null;
};

// ─────────────────────────────────────────────────────────────────────────────
// computed value resolver — getComputedStyle(documentElement) lookup

const getComputed = (varName: string): string => {
  if (typeof document === "undefined") return "—";
  return getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
};

const remToPx = (rem: string): string | null => {
  const m = rem.match(/^(-?\d*\.?\d+)rem$/);
  if (!m || !m[1]) return null;
  const px = parseFloat(m[1]) * 16;
  return `${px}px`;
};

const isColorish = (computed: string) =>
  /^(rgb|hsl|oklch|#)/i.test(computed.trim());

// ─────────────────────────────────────────────────────────────────────────────
// row

const TokenRow = ({ entry }: { entry: Entry }) => {
  const varName = isVar(entry.value) ? extractVarName(entry.value) : null;
  const computed = varName ? getComputed(varName) : entry.value;
  const px = remToPx(computed);
  const color = isColorish(computed);
  const pathStr = entry.path.join(".");

  return (
    <Box
      paddingY="sm"
      paddingX="md"
      style={{
        borderBottomWidth: 1,
        borderBottomStyle: "solid",
        borderBottomColor: tokens.color.semantic.border,
        display: "grid",
        gridTemplateColumns: "1fr 1.4fr 1fr auto",
        alignItems: "center",
        gap: "0.75rem",
      }}
    >
      <Inline gap="sm" align="center">
        <Text variant="caption" weight="medium">
          {pathStr}
        </Text>
      </Inline>
      <Box style={{ overflow: "hidden" }}>
        {varName ? (
          <Code>{varName}</Code>
        ) : (
          <Text variant="caption" muted>
            (literal)
          </Text>
        )}
      </Box>
      <Inline gap="sm" align="center">
        {color && (
          <Box
            radius="sm"
            style={{
              width: "1.25rem",
              height: "1.25rem",
              background: computed,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: tokens.color.semantic.border,
              flexShrink: 0,
            }}
          />
        )}
        <Stack gap="xs">
          <Code>{computed || entry.value}</Code>
          {px && (
            <Text variant="caption" muted>
              ≈ {px}
            </Text>
          )}
        </Stack>
      </Inline>
      <Button
        size="xs"
        color="stone"
        variant="ghost"
        onClick={() => {
          navigator.clipboard?.writeText(
            varName ? `var(${varName})` : entry.value,
          );
        }}
      >
        copy
      </Button>
    </Box>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// section

const TokenSection = ({
  title,
  description,
  entries,
  search,
}: {
  title: string;
  description: string;
  entries: Entry[];
  search: string;
}) => {
  const filtered = useMemo(() => {
    if (!search) return entries;
    const s = search.toLowerCase();
    return entries.filter(
      (e) =>
        e.path.join(".").toLowerCase().includes(s) ||
        e.value.toLowerCase().includes(s),
    );
  }, [entries, search]);

  if (filtered.length === 0 && search) return null;

  return (
    <Card>
      <Stack gap="md">
        <Stack gap="xs">
          <Inline gap="sm" align="baseline" justify="between">
            <Text variant="h2" as="h3">
              {title}
            </Text>
            <Tag size="xs" color="stone" variant="outline">
              {filtered.length} / {entries.length}
            </Tag>
          </Inline>
          <Text variant="caption" muted>
            {description}
          </Text>
        </Stack>
        <Box
          color="elevated"
          radius="md"
          style={{
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: tokens.color.semantic.border,
            overflow: "hidden",
          }}
        >
          <Box
            color="subtle"
            paddingY="xs"
            paddingX="md"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr 1fr auto",
              gap: "0.75rem",
              borderBottomWidth: 1,
              borderBottomStyle: "solid",
              borderBottomColor: tokens.color.semantic.border,
            }}
          >
            <Text variant="overline" muted>
              path
            </Text>
            <Text variant="overline" muted>
              CSS variable
            </Text>
            <Text variant="overline" muted>
              computed (rem · color)
            </Text>
            <Box />
          </Box>
          {filtered.slice(0, 80).map((e) => (
            <TokenRow key={e.path.join(".")} entry={e} />
          ))}
          {filtered.length > 80 && (
            <Box padding="sm">
              <Text variant="caption" muted>
                + {filtered.length - 80} more — 검색해서 좁히세요
              </Text>
            </Box>
          )}
        </Box>
      </Stack>
    </Card>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

const SECTIONS: { key: keyof typeof tokens; title: string; desc: string }[] = [
  {
    key: "color",
    title: "Color",
    desc: "Semantic · accent · status. core 가 정의한 wrapper.",
  },
  {
    key: "shapes",
    title: "Shape",
    desc: "height · padding · radius · gap · icon · shadow.",
  },
  { key: "text", title: "Text", desc: "variant × {size, weight, lineHeight, tracking}." },
  { key: "layout", title: "Layout", desc: "intent · ladder · z-tier · chrome." },
  {
    key: "motion",
    title: "Motion",
    desc: "duration · easing — literal (CSS var 없음).",
  },
  { key: "font", title: "Font", desc: "family · feature settings." },
];

export const DevLab = () => {
  const [search, setSearch] = useState("");

  const sections = SECTIONS.map((s) => ({
    ...s,
    entries: flatten(tokens[s.key]).map((e) => ({
      ...e,
      path: [s.key as string, ...e.path],
    })),
  }));

  const total = sections.reduce((sum, s) => sum + s.entries.length, 0);

  return (
    <PageFrame>
      <Section paddingY="section">
      <Stack gap="xl">
          <Stack gap="sm">
            <Text variant="display" as="h1">
              Token Inspector
            </Text>
            <Text variant="body" muted>
              <code>tokens</code> 객체의 모든 자리를 *path · CSS var · computed
              값* 세 column 으로. 검색 · 복사 가능. computed 값은 실시간
              (theme · primary 토글에 즉시 반응).
            </Text>
          </Stack>

          <Box
            color="elevated"
            radius="lg"
            padding="md"
            style={{
              position: "sticky",
              top: "1rem",
              zIndex: 5,
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: tokens.color.semantic.border,
              boxShadow: tokens.shapes.shadow.sm,
            }}
          >
            <Inline gap="md" align="center" justify="between" wrap>
              <Box style={{ flex: 1, minWidth: "16rem" }}>
                <Field
                  placeholder="token path · var 이름 · 값으로 검색"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Box>
              <Inline gap="sm" align="center">
                <Tag size="xs" color="stone" variant="outline">
                  {total} tokens
                </Tag>
                {search && (
                  <Button
                    size="sm"
                    color="stone"
                    variant="ghost"
                    onClick={() => setSearch("")}
                  >
                    Clear
                  </Button>
                )}
                <Inline gap="xs">
                  <Kbd>1</Kbd>
                  <Text variant="caption" muted>
                    rem = 16px
                  </Text>
                </Inline>
              </Inline>
            </Inline>
          </Box>

          {sections.map((s) => (
            <TokenSection
              key={s.key}
              title={s.title}
              description={s.desc}
              entries={s.entries}
              search={search}
            />
          ))}

          <Card>
            <Stack gap="md">
              <Text variant="h2" as="h3">
                Usage
              </Text>
              <Divider />
              <Box
                as="pre"
                color="subtle"
                padding="md"
                radius="md"
                style={{
                  fontFamily: "ui-monospace, monospace",
                  fontSize: "0.8125rem",
                  lineHeight: 1.6,
                  overflowX: "auto",
                }}
              >
{`import { tokens } from "@studio-baeks/studio-ui";

// JSX
<Box style={{ padding: tokens.shapes.padding.md.layout }} />

// raw CSS (codegen)
.my-class {
  background: var(--studio-ui-semantic-canvas);
  padding: var(--studio-ui-shape-padding-md);
}`}
              </Box>
              <Text variant="caption" muted>
                절대 규칙 1 — TS 토큰만. raw hex · var literal · inline style 의
                색·크기·시간 직접 주입 금지.
              </Text>
            </Stack>
          </Card>
      </Stack>
      </Section>
    </PageFrame>
  );
};
