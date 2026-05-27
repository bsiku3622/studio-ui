// /reports[/:slug] — 작업 리포트 사이트. docs 와 분리된 별개 글로벌 앱.
// repo 의 reports/*.md (docs/ 밖) 를 lazy raw import (reports/loader).
// 사이드바: 날짜별 그룹 (최신 우선). 본문 + TOC 는 docs 와 같은 MarkdownRenderer 재사용.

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
  REPORT_GROUPS,
  findReport,
  loadReportContent,
} from "./loader";
import {
  MarkdownRenderer,
  extractHeadings,
  type MdLinkResolver,
} from "../docs/MarkdownRenderer";
import { resolveRelativeSlug } from "../docs/loader";
import { SITE_NAV, SiteBrand } from "../_site/chrome";

// AppFrame.local — 날짜 그룹의 report 들을 FrameNavItem 으로. 이 앱(reports) 내부 IA.
const REPORTS_NAV: AppFrameNavItem[] = REPORT_GROUPS.flatMap((group) =>
  group.slugs.flatMap((slug) => {
    const r = findReport(slug);
    return r
      ? [
          {
            id: slug,
            label: r.title,
            group: group.title,
            // html 시안은 우측에 HTML Badge (NavItem.trailing → Badge 렌더).
            ...(r.kind === "html" ? { trailing: "HTML" } : {}),
          },
        ]
      : [];
  }),
);

// 상대 .md 링크 분기 — reports 파일은 repo 루트 reports/ 거주 (docs/ 밖).
// currentSlug 를 가상 "reports/<slug>" 로 넘겨 docs 트리 기준으로 resolve 한 뒤,
// reports/* → /reports/<name>, 그 외 → /docs/<slug> (cross-app).
const resolveReportLink: MdLinkResolver = (currentSlug, href) => {
  const resolved = resolveRelativeSlug(currentSlug, href);
  if (resolved.startsWith("reports/")) {
    return `/reports/${resolved.slice("reports/".length)}`;
  }
  return `/docs/${resolved}`;
};

export const ReportsApp = () => {
  const params = useParams();
  const splat = params["*"] ?? "";
  const navigate = useNavigate();
  const { hash, pathname } = useLocation();

  const activeSlug = splat || DEFAULT_SLUG;
  const report = findReport(activeSlug);

  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!report) {
      setContent(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    loadReportContent(activeSlug).then((c) => {
      if (cancelled) return;
      setContent(c ?? null);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeSlug, report]);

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
    items: REPORTS_NAV,
    active: activeSlug,
    onChange: (s: string) => navigate(`/reports/${s}`),
  };
  const globalGroup = {
    items: SITE_NAV,
    active: "/reports",
    onChange: (route: string) => navigate(route),
  };

  if (!report) {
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
          <Text variant="body" muted>"{activeSlug}" 라는 report 가 없습니다.</Text>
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
            {report.date && (
              <Text variant="caption" muted>
                {report.date}
                {report.time ? ` · ${report.time}` : ""}
                {report.kind === "html" ? " · HTML" : ""}
              </Text>
            )}
            {report.kind === "html" ? (
              // 독립 HTML 문서 (자체 <head>·style·font) → iframe 으로 격리.
              // 본문 CSS 가 앱으로 새지 않게. 길어서 자체 스크롤.
              <Box radius="md" clip variant="outline" color="canvas">
                <iframe
                  title={report.title}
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
                currentSlug={`reports/${activeSlug}`}
                resolveLink={resolveReportLink}
              />
            )}
          </Stack>
        )}
      </Box>
    </AppFrame>
  );
};
