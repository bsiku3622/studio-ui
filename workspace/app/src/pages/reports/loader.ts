// Reports loader — repo의 reports/**/*.{md,html}를 lazy raw import (docs/ 밖,
// repo 루트). .md = MarkdownRenderer, .html = iframe srcDoc (격리 렌더).
// docs site와 분리된 별개 앱(/reports).
//
// 세 종류가 한 앱에 산다 — *자동 감지* (glob recursive), 폴더/이름으로 구분:
//   - reports/README.md       인덱스. slug = "". 진입 default, 사이드바 최상단.
//   - reports/*.md            날짜·시간 보고서. 파일명 규칙:
//                               YYYY-MM-DD-HH-MM-Title.md  (시간 = 24h, 분까지)
//                             파일명의 `:` 는 URL/파일시스템에서 위험하므로
//                             *저장은 `HH-MM`*, *표시만 `HH:MM`*. date(YYYY-MM-DD)
//                             별 그룹, 그룹 안에서 시간까지 최신 우선.
//                             모든 보고서가 파일명에 시각을 담는다 (구 파일은
//                             fs birthtime 으로 일괄 rename 완료 — legacy 맵 없음).
//   - reports/plans/*.md      향후 계획. slug = "plans/<name>". 한 그룹 "Future Plans".
//
// 파일을 reports/ 또는 reports/plans/ 에 추가하면 사이드바에 자동으로 잡힌다.
// content는 진입 시점 lazy fetch (docs loader와 동일 전략).

// 경로: src/pages/reports/ → up 5 → studio-ui/ → reports/
// 두 종류를 raw 로 읽는다 — .md (MarkdownRenderer) · .html (독립 문서 →
// iframe srcDoc 로 격리 렌더. mockup·시안 류 작업 기록물).
const MD_GLOB = import.meta.glob<string>("../../../../../reports/**/*.md", {
  query: "?raw",
  import: "default",
});
const HTML_GLOB = import.meta.glob<string>("../../../../../reports/**/*.html", {
  query: "?raw",
  import: "default",
});

export type ReportKind = "md" | "html";

export type ReportMeta = {
  slug: string; // "2026-05-17-14-25-site-restructure" | "plans/app-restructure"
  date: string; // "2026-05-17" (plan 은 "")
  time: string; // "14:25" (24h, 분까지. 시간 정보 없으면 "")
  kind: ReportKind; // md = MarkdownRenderer · html = iframe srcDoc
  isPlan: boolean; // reports/plans/ 거주 여부
  title: string;
  path: string; // import path
};

// [path, loader, kind] 합본 — md + html 한 목록.
const ALL_ENTRIES: Array<[string, () => Promise<string>, ReportKind]> = [
  ...Object.entries(MD_GLOB).map(
    ([p, l]) => [p, l, "md"] as [string, () => Promise<string>, ReportKind],
  ),
  ...Object.entries(HTML_GLOB).map(
    ([p, l]) => [p, l, "html"] as [string, () => Promise<string>, ReportKind],
  ),
];

// "../../../../../reports/README.md"                      → ""  (인덱스)
// "../../../../../reports/2026-05-17-site-restructure.md" → "2026-05-17-site-restructure"
// "../../../../../reports/plans/app-restructure.md"       → "plans/app-restructure"
const pathToSlug = (filepath: string): string => {
  const m = filepath.match(/\/reports\/(.*)\.(?:md|html)$/);
  const raw = m?.[1] ?? "";
  return raw === "README" ? "" : raw;
};

const isPlanSlug = (slug: string): boolean => slug.startsWith("plans/");

// 날짜·시간 보고서 slug 분해:
//   "2026-05-17-14-25-site-restructure" → date "2026-05-17", time "14:25",
//                                         rest "site-restructure"
//   "2026-05-13-narrative" (레거시)      → date "2026-05-13", time "",
//                                         rest "narrative"
// 시간(HH-MM)은 *선택* — date 바로 뒤 `-\d{2}-\d{2}-` 패턴일 때만 시간으로 본다.
const splitSlug = (
  slug: string,
): { date: string; time: string; rest: string } => {
  const withTime = slug.match(/^(\d{4}-\d{2}-\d{2})-(\d{2})-(\d{2})-(.+)$/);
  if (withTime) {
    const [, date, hh, mm, rest] = withTime;
    return { date: date!, time: `${hh}:${mm}`, rest: rest! };
  }
  const dateOnly = slug.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
  if (dateOnly && dateOnly[1] && dateOnly[2]) {
    return { date: dateOnly[1], time: "", rest: dateOnly[2] };
  }
  return { date: "", time: "", rest: slug };
};

// slug → "HH:MM" — 파일명 시각. 모든 보고서가 시각을 담으므로 fallback 없음
// (구 파일은 일괄 rename 완료). 시각 없는 파일이 들어오면 "" (date 만).
const resolveTime = (slug: string): string => splitSlug(slug).time;

// 자동 derive 가 어색한 자리만 수동 override (slug 기준, 시각 포함된 새 slug).
const TITLE_OVERRIDES: Record<string, string> = {
  "2026-05-16-20-34-shape-typography-overhaul": "Shape · Typography Overhaul",
  "2026-05-16-01-05-frame-family-page-focus": "Frame Family · Page/Focus",
  "2026-05-17-11-42-appframe-4-axis": "AppFrame 4-Axis Chrome",
  "2026-05-17-12-17-headernav-axis": "headerNav Axis · Navbar items",
  "2026-05-17-12-59-nav-categories": "Nav Categories (local/global/account)",
};

const titleCase = (s: string): string =>
  s
    .split("-")
    .map((w) => (w.length === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const deriveTitle = (slug: string): string => {
  if (slug === "") return "What is Reports?";
  if (TITLE_OVERRIDES[slug]) return TITLE_OVERRIDES[slug]!;
  if (isPlanSlug(slug)) return titleCase(slug.slice("plans/".length));
  return titleCase(splitSlug(slug).rest);
};

const slugToLoader = new Map<string, () => Promise<string>>(
  ALL_ENTRIES.map(([path, loader]) => [pathToSlug(path), loader]),
);

// 동기 인덱스 — 날짜 보고서 최신 우선(slug 역순), plan 은 알파벳.
export const REPORTS: ReportMeta[] = ALL_ENTRIES.map(([path, , kind]) => {
  const slug = pathToSlug(path);
  const isPlan = isPlanSlug(slug);
  return {
    slug,
    date: isPlan ? "" : splitSlug(slug).date,
    time: isPlan ? "" : resolveTime(slug),
    kind,
    isPlan,
    title: deriveTitle(slug),
    path,
  };
})
  .sort((a, b) => {
    // 인덱스("") 최상단 → plan → 날짜·시간 보고서(분까지 최신 우선)
    if (a.slug === "" || b.slug === "")
      return a.slug === "" ? (b.slug === "" ? 0 : -1) : 1;
    if (a.isPlan !== b.isPlan) return a.isPlan ? -1 : 1; // plan 먼저
    if (a.isPlan) return a.slug.localeCompare(b.slug); // plan: 알파벳
    // 보고서: date + time(없으면 00:00) 으로 분 단위 최신 우선
    const ka = `${a.date} ${a.time || "00:00"}`;
    const kb = `${b.date} ${b.time || "00:00"}`;
    return ka < kb ? 1 : ka > kb ? -1 : a.slug.localeCompare(b.slug);
  });

export const findReport = (slug: string): ReportMeta | undefined =>
  REPORTS.find((r) => r.slug === slug);

export const loadReportContent = async (
  slug: string,
): Promise<string | undefined> => {
  const loader = slugToLoader.get(slug);
  if (!loader) return undefined;
  return loader();
};

// 사이드바 그룹 — "Future Plans" (plans/) 먼저, 그 다음 날짜별 (최신 우선).
export const REPORT_GROUPS: Array<{ title: string; slugs: string[] }> = (() => {
  const plans = REPORTS.filter((r) => r.isPlan);
  const groups: Array<{ title: string; slugs: string[] }> = [];

  if (REPORTS.some((r) => r.slug === "")) {
    groups.push({ title: "Reports", slugs: [""] });
  }
  if (plans.length > 0) {
    groups.push({ title: "Future Plans", slugs: plans.map((r) => r.slug) });
  }

  const byDate = new Map<string, string[]>();
  for (const r of REPORTS) {
    if (r.isPlan || r.slug === "") continue;
    const key = r.date || "Undated";
    const arr = byDate.get(key);
    if (arr) arr.push(r.slug);
    else byDate.set(key, [r.slug]);
  }
  for (const [title, slugs] of byDate.entries()) groups.push({ title, slugs });

  return groups;
})();

// 진입 default = 인덱스("")가 있으면 인덱스, 없으면 최신 날짜 보고서.
export const DEFAULT_SLUG = REPORTS.some((r) => r.slug === "")
  ? ""
  : (REPORTS.find((r) => !r.isPlan)?.slug ?? REPORTS[0]?.slug ?? "");
