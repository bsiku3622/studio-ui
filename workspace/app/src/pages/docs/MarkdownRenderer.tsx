// Markdown → Studio UI 컴포넌트 매핑.
// react-markdown 의 components prop 으로 각 element 를 Studio UI atom/molecule 에 위임.
// rehype-slug 가 heading 에 자동 id 부여 → TableOfContents scroll-spy 동작.

import type { ComponentProps, ReactNode } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { useNavigate } from "react-router-dom";

import {
  AlertBanner,
  Box,
  Code,
  CodeBlock,
  Divider,
  Link,
  Stack,
  Table,
  Text,
} from "@studio-baeks/studio-ui";

import { docsProse } from "./MarkdownRenderer.css";
import { resolveRelativeSlug } from "./loader";

// YAML frontmatter (--- … ---) 는 작성·추적용 메타라 화면에 렌더하지 않는다.
// 파일 맨 앞 블록만 제거 (frontmatter 없는 문서는 그대로 통과).
export const stripFrontmatter = (md: string): string =>
  md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

type Components = NonNullable<ComponentProps<typeof ReactMarkdown>["components"]>;

// 외부 링크인지 (절대 URL · mailto · tel · fragment-only)
const isExternalHref = (href: string): boolean =>
  /^(https?:|mailto:|tel:|\/\/)/.test(href);

const isFragmentOnly = (href: string): boolean => href.startsWith("#");

// 상대 .md 링크 → 절대 SPA route. default 는 docs (/docs/<slug>).
// reports 같은 별개 앱은 자기 resolver 를 주입 (cross-app 링크 분기).
export type MdLinkResolver = (currentSlug: string, href: string) => string;

const defaultLinkResolver: MdLinkResolver = (currentSlug, href) =>
  `/docs/${resolveRelativeSlug(currentSlug, href)}`;

// 컴포넌트 매핑 (currentSlug 캡처를 위해 factory 패턴)
const buildComponents = (
  currentSlug: string,
  navigate: (to: string) => void,
  resolveLink: MdLinkResolver,
): Components => ({
  // ─── Heading 위계 ─────────────────────────────────────────────
  // .md 의 h1 = page title (h1 — display face 안 씀, 로고 거대화 회피) /
  // h2 = section (h2) / h3 = subsection (h3) / h4+ = deeper (h4).
  // display 는 마케팅 masthead 의 한 자리만 — 문서 제목엔 안 쓴다.
  h1: ({ children, id }) => (
    <Text variant="h1" as="h1" id={id}>{children}</Text>
  ),
  h2: ({ children, id }) => (
    <Text variant="h2" as="h2" id={id}>{children}</Text>
  ),
  h3: ({ children, id }) => (
    <Text variant="h3" as="h3" id={id}>{children}</Text>
  ),
  h4: ({ children, id }) => (
    <Text variant="h4" as="h4" id={id}>{children}</Text>
  ),
  h5: ({ children, id }) => (
    <Text variant="h4" as="h5" id={id}>{children}</Text>
  ),
  h6: ({ children, id }) => (
    <Text variant="h4" as="h6" id={id}>{children}</Text>
  ),

  // ─── Body text ──────────────────────────────────────────────────
  // 자기 font-size · line-height 는 prose container CSS 가 owner (15px / 1.7) — raw <p>.
  p: ({ children }) => <p>{children}</p>,

  // ─── Inline / Block code ───────────────────────────────────────
  // react-markdown v9: className 에 language-* 있으면 fenced block, 아니면 inline.
  code: ({ className, children }) => {
    const lang = className?.match(/language-(\w+)/)?.[1];
    const text = String(children).replace(/\n$/, "");
    if (lang) {
      return <CodeBlock code={text} language={lang} />;
    }
    // newline 포함이면 (no language 의 fenced) block 으로 fallback.
    if (text.includes("\n")) {
      return <CodeBlock code={text} />;
    }
    return <Code>{children}</Code>;
  },
  // pre wrapping 는 CodeBlock 이 자체 처리 → fragment 로 통과.
  pre: ({ children }) => <>{children}</>,

  // ─── Link ──────────────────────────────────────────────────────
  // 외부 / mailto / fragment-only는 일반 anchor로 그대로.
  // 상대 .md 링크는 다른 doc의 slug로 resolve해 SPA navigate.
  a: ({ href, children }) => {
    const raw = href ?? "#";
    if (isExternalHref(raw) || isFragmentOnly(raw)) {
      return <Link href={raw} color="primary">{children}</Link>;
    }
    // 상대 경로 (./, ../, foo.md, foo/bar.md, 또는 .md 없는 디렉토리 path)
    // .md 확장자 있는 것만 doc 링크로 변환. 그 외 (예: /api/foo) 는 일반 링크.
    if (!raw.endsWith(".md") && !raw.includes(".md#")) {
      return <Link href={raw} color="primary">{children}</Link>;
    }
    const target = resolveLink(currentSlug, raw);
    return (
      <Link
        href={target}
        color="primary"
        onClick={(e) => {
          // modifier 없는 좌클릭만 SPA. 새 탭 등은 기본 동작.
          if (e.defaultPrevented) return;
          if (e.button !== undefined && e.button !== 0) return;
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          navigate(target);
        }}
      >
        {children}
      </Link>
    );
  },

  // ─── Blockquote → AlertBanner ──────────────────────────────────
  blockquote: ({ children }) => (
    <AlertBanner status="info">{children}</AlertBanner>
  ),

  // ─── List ──────────────────────────────────────────────────────
  // 자기 indent · spacing 은 prose container CSS 가 owner (글로벌 셀렉터).
  ul: ({ children }) => <ul>{children}</ul>,
  ol: ({ children }) => <ol>{children}</ol>,
  li: ({ children }) => <li>{children}</li>,

  // ─── Table ─────────────────────────────────────────────────────
  table: ({ children }) => <Table>{children as ReactNode}</Table>,
  thead: ({ children }) => <Table.Head>{children as ReactNode}</Table.Head>,
  tbody: ({ children }) => <Table.Body>{children as ReactNode}</Table.Body>,
  tr: ({ children }) => <Table.Row>{children as ReactNode}</Table.Row>,
  th: ({ children }) => <Table.HeaderCell>{children as ReactNode}</Table.HeaderCell>,
  td: ({ children }) => <Table.Cell>{children as ReactNode}</Table.Cell>,

  // ─── Emphasis / Strong / Strikethrough ────────────────────────
  // 시각 (italic · weight · line-through) 은 prose container CSS 가 owner.
  em: ({ children }) => <em>{children}</em>,
  strong: ({ children }) => <strong>{children}</strong>,
  del: ({ children }) => <del>{children}</del>,

  // ─── Horizontal rule ──────────────────────────────────────────
  hr: () => <Divider />,
});

export type MarkdownRendererProps = {
  content: string;
  /** 현재 doc의 slug. 상대 링크 (./foo.md, ../bar/baz.md) resolve에 사용. */
  currentSlug: string;
  /** 상대 .md 링크 → 절대 SPA route. 미지정 시 docs (/docs/<slug>). */
  resolveLink?: MdLinkResolver;
};

export const MarkdownRenderer = ({
  content,
  currentSlug,
  resolveLink = defaultLinkResolver,
}: MarkdownRendererProps) => {
  const navigate = useNavigate();
  const components = buildComponents(currentSlug, navigate, resolveLink);
  return (
    <Box className={docsProse}>
      <Stack gap="md">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug]}
          components={components}
        >
          {stripFrontmatter(content)}
        </ReactMarkdown>
      </Stack>
    </Box>
  );
};

// Heading 들 추출 (TOC 자리). rehype-slug 와 같은 github-slugger 사용 — 한글 unicode + 중복 counter 동일.
import GithubSlugger from "github-slugger";

export type HeadingItem = { id: string; label: string; level: 2 | 3 | 4 };

export const extractHeadings = (md: string): HeadingItem[] => {
  const slugger = new GithubSlugger();
  const lines = stripFrontmatter(md).split("\n");
  const out: HeadingItem[] = [];
  let inCodeBlock = false;
  for (const line of lines) {
    if (line.startsWith("```")) inCodeBlock = !inCodeBlock;
    if (inCodeBlock) continue;
    const m = line.match(/^(#{2,4})\s+(.+?)\s*$/);
    if (!m || !m[1] || !m[2]) continue;
    const level = m[1].length as 2 | 3 | 4;
    const label = m[2].replace(/`/g, "");
    out.push({ id: slugger.slug(label), label, level });
  }
  return out;
};
