// /docs[/:slug] — 실제 markdown 기반 docs site.
// repo 의 docs/*.md 를 *lazy* raw import (vite import.meta.glob).
// 사이드바: DOCS_GROUPS 자동 nav (sync — slug + slug-derived title 만).
// 본문: async content load → loading → render. doc 단위 chunk.
// TOC: 로드된 markdown 의 h2/h3/h4 추출.
// Markdown → Studio UI 컴포넌트 매핑 (MarkdownRenderer).

import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
  AppFrame,
  Box,
  Divider,
  Inline,
  Spacer,
  Spinner,
  Stack,
  TableOfContents,
  Text,
  tokens,
  type AppFrameNavItem,
} from "@studio-baeks/studio-ui";

import { DEFAULT_SLUG, DOCS_GROUPS, findDoc, loadDocContent } from "./loader";
import { MarkdownRenderer, extractHeadings } from "./MarkdownRenderer";
import { SITE_NAV, SiteBrand } from "../_site/chrome";

// AppFrame.local — DOCS_GROUPS 를 FrameNavItem 배열로. 이 앱(docs) 내부 IA.
const DOCS_NAV: AppFrameNavItem[] = DOCS_GROUPS.flatMap((group) =>
  group.slugs.flatMap((slug) => {
    const doc = findDoc(slug);
    return doc ? [{ id: slug, label: doc.title, group: group.title }] : [];
  }),
);

export const DocsApp = () => {
  // splat route (`/docs/*`) 에서 path param은 params["*"] 로 접근.
  const params = useParams();
  const splat = params["*"] ?? "";
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();

  // 빈 slug면 site home 또는 default doc.
  const activeSlug = splat || DEFAULT_SLUG;
  const doc = findDoc(activeSlug);

  // editorial masthead — 이 문서가 속한 섹션(장 제목) kicker.
  const groupTitle =
    DOCS_GROUPS.find((g) => g.slugs.includes(activeSlug))?.title ?? "Docs";

  // content lazy load. slug 변경마다 fetch (Vite 가 같은 module 두 번째 호출은 cache).
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doc) {
      setContent(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    loadDocContent(activeSlug).then((c) => {
      if (cancelled) return;
      setContent(c ?? null);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeSlug, doc]);

  const headings = useMemo(
    () => (content ? extractHeadings(content).filter((h) => h.level <= 3) : []),
    [content],
  );

  // Fragment scroll — main 이 자기 overflow-y: auto 라 브라우저의 native
  // window-scroll fragment 동작이 닿지 않음. element.scrollIntoView() 가
  // nearest scrollable ancestor (= main) 를 스크롤.
  // content 가 막 렌더된 후 (다음 frame) 에 실행.
  useEffect(() => {
    if (!hash || !content) return;
    const id = decodeURIComponent(hash.slice(1));
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [hash, pathname, content]);

  // local — docs IA, global — Home/Docs/Demo (id 가 곧 route).
  const localGroup = {
    items: DOCS_NAV,
    active: activeSlug,
    onChange: (s: string) => navigate(`/docs/${s}`),
  };
  const globalGroup = {
    items: SITE_NAV,
    active: "/docs",
    onChange: (route: string) => navigate(route),
  };

  if (!doc) {
    return (
      <AppFrame
        brand={<SiteBrand />}
        desktopHeaderNav
        sidebarFoldable={false}
        local={localGroup}
        global={globalGroup}
      >
        <Stack gap="md">
          <Text variant="display" as="h1">Not found</Text>
          <Text variant="body" muted>"{activeSlug}" 라는 docs 페이지가 없습니다.</Text>
        </Stack>
      </AppFrame>
    );
  }

  return (
    <AppFrame
      brand={<SiteBrand />}
      desktopHeaderNav
      sidebarFoldable={false}
      local={localGroup}
      global={globalGroup}
      aside={
        headings.length > 0 ? (
          <TableOfContents
            items={headings.map((h) => ({ id: h.id, label: h.label, level: h.level }))}
          />
        ) : undefined
      }
    >
      <Box padding="lg">
        {loading || !content ? (
          <Stack gap="md" align="center" insetTop="lg">
            <Spinner />
            <Text variant="caption" muted>Loading…</Text>
          </Stack>
        ) : (
          <Stack gap="lg">
            {/* editorial masthead — 잡지 기사 오프너: 장(章) kicker + 경로 메타 + hairline. */}
            <Inline align="baseline" gap="md">
              <Text variant="overline" muted>
                {groupTitle}
              </Text>
              <Spacer />
              <Text
                variant="caption"
                muted
                style={{ fontFamily: tokens.font.mono }}
              >
                docs / {activeSlug || "home"}
              </Text>
            </Inline>
            <Divider />
            <MarkdownRenderer content={content} currentSlug={activeSlug} />
          </Stack>
        )}
      </Box>
    </AppFrame>
  );
};
