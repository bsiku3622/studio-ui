// /archive[/:slug] — 버전 박제된 구 문서 스냅샷 뷰어. /docs · /reports 와
// 분리된 별개 글로벌 앱. repo 루트 archive/<version>/** (archive/loader).
// 사이드바: 버전별 그룹 (최신 우선). 본문 + TOC 는 docs 와 같은
// MarkdownRenderer 재사용.
//
// 주의: archive 는 frozen snapshot 이다. 본문 안 상대 링크는 같은 버전 안에서
// 만 resolve 한다 (cross-version·cross-app 이동 없음 — 박제의 무결성).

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
  ARCHIVE_GROUPS,
  DEFAULT_SLUG,
  findArchive,
  loadArchiveContent,
  resolveArchiveSlug,
} from "./loader";
import {
  MarkdownRenderer,
  extractHeadings,
  type MdLinkResolver,
} from "../docs/MarkdownRenderer";
import { SITE_NAV, SiteBrand } from "../_site/chrome";

// AppFrame.local — 버전 그룹의 문서들을 FrameNavItem 으로. 이 앱(archive) 내부 IA.
const ARCHIVE_NAV: AppFrameNavItem[] = ARCHIVE_GROUPS.flatMap((group) =>
  group.slugs.flatMap((slug) => {
    const a = findArchive(slug);
    return a
      ? [
          {
            id: slug,
            label: a.title,
            group: group.title,
            ...(a.kind === "html" ? { trailing: "HTML" } : {}),
          },
        ]
      : [];
  }),
);

// 상대 .md 링크 → 같은 버전 안 /archive/<resolved>. 박제이므로 외부로 안 샌다.
const resolveArchiveLink: MdLinkResolver = (currentSlug, href) =>
  `/archive/${resolveArchiveSlug(currentSlug, href)}`;

export const ArchiveApp = () => {
  const params = useParams();
  const splat = params["*"] ?? "";
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();

  const activeSlug = splat || DEFAULT_SLUG;
  const entry = findArchive(activeSlug);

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
    loadArchiveContent(activeSlug).then((c) => {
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
    items: ARCHIVE_NAV,
    active: activeSlug,
    onChange: (s: string) => navigate(`/archive/${s}`),
  };
  const globalGroup = {
    items: SITE_NAV,
    active: "/archive",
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
          <Text variant="display" as="h1">Not found</Text>
          <Text variant="body" muted>"{activeSlug}" 라는 archive 문서가 없습니다.</Text>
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
          <Stack gap="sm">
            <Text variant="caption" muted>
              Archived snapshot · {entry.versionLabel}
              {entry.kind === "html" ? " · HTML" : ""}
            </Text>
            {entry.kind === "html" ? (
              <Box radius="md" clip variant="outline" color="canvas">
                <iframe
                  title={entry.title}
                  srcDoc={content}
                  style={{
                    width: "100%",
                    height: "calc(100dvh - 10rem)",
                    border: "none",
                    display: "block",
                  }}
                />
              </Box>
            ) : (
              <MarkdownRenderer
                content={content}
                currentSlug={activeSlug}
                resolveLink={resolveArchiveLink}
              />
            )}
          </Stack>
        )}
      </Box>
    </AppFrame>
  );
};
