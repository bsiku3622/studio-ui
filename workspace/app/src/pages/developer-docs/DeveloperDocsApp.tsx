// /developer-docs[/*] — 시스템을 고치는 사람용 별도 앱. /docs · /reports · /archive
// 와 분리된 별개 글로벌 앱. repo 루트 developer-docs/** (developer-docs/loader).
// GNB 에 노출하지 않고 Tour Guide · Contributing 의 링크로만 진입한다.
// 본문 + TOC 는 docs 와 같은 MarkdownRenderer 재사용.

import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
  AppFrame,
  Box,
  Spinner,
  Stack,
  TableOfContents,
  Text,
  type AppFrameNavItem,
} from "@studio-baeks/studio-ui";

import {
  DEFAULT_SLUG,
  DEV_DOCS,
  findDevDoc,
  loadDevDocContent,
  resolveDevDocSlug,
} from "./loader";
import {
  MarkdownRenderer,
  extractHeadings,
  type MdLinkResolver,
} from "../docs/MarkdownRenderer";
import { SITE_NAV, SiteBrand } from "../_site/chrome";

// AppFrame.local — 이 앱(developer-docs) 내부 IA. 단일 그룹.
const DEV_DOCS_NAV: AppFrameNavItem[] = DEV_DOCS.map((d) => ({
  id: d.slug,
  label: d.title,
  group: "Developer Docs",
}));

const resolveDevDocLink: MdLinkResolver = (currentSlug, href) =>
  `/developer-docs/${resolveDevDocSlug(currentSlug, href)}`;

export const DeveloperDocsApp = () => {
  const params = useParams();
  const splat = params["*"] ?? "";
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();

  const activeSlug = splat || DEFAULT_SLUG;
  const entry = findDevDoc(activeSlug);

  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!entry) {
      setContent(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    loadDevDocContent(activeSlug).then((c) => {
      if (cancelled) return;
      setContent(c ?? null);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeSlug, entry]);

  const headings = useMemo(
    () => (content ? extractHeadings(content).filter((h) => h.level <= 3) : []),
    [content],
  );

  // Fragment scroll — main 이 자기 overflow-y: auto (docs 와 동일).
  useEffect(() => {
    if (!hash || !content) return;
    const id = decodeURIComponent(hash.slice(1));
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [hash, pathname, content]);

  const localGroup = {
    items: DEV_DOCS_NAV,
    active: activeSlug,
    onChange: (s: string) => navigate(`/developer-docs/${s}`),
  };
  const globalGroup = {
    items: SITE_NAV,
    active: "/developer-docs",
    onChange: (route: string) => navigate(route),
  };

  if (!entry) {
    return (
      <AppFrame
        brand={<SiteBrand />}
        desktopHeaderNav
        sidebarFoldable={false}
        local={localGroup}
        global={globalGroup}
      >
        <Stack gap="md">
          <Text variant="display" as="h1">
            Not found
          </Text>
          <Text variant="body" muted>
            "{activeSlug}" 라는 Developer Docs 문서가 없습니다.
          </Text>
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
            items={headings.map((h) => ({
              id: h.id,
              label: h.label,
              level: h.level,
            }))}
          />
        ) : undefined
      }
    >
      <Box padding="lg">
        {loading || !content ? (
          <Stack gap="md" align="center" insetTop="lg">
            <Spinner />
            <Text variant="caption" muted>
              Loading…
            </Text>
          </Stack>
        ) : (
          <Stack gap="sm">
            <Text variant="caption" muted>
              Developer Docs · 시스템을 고치는 사람용
            </Text>
            <MarkdownRenderer
              content={content}
              currentSlug={activeSlug}
              resolveLink={resolveDevDocLink}
            />
          </Stack>
        )}
      </Box>
    </AppFrame>
  );
};
