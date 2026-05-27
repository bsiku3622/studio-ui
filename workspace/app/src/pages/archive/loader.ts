// Archive loader — repo 루트 archive/<version>/** 의 frozen 문서 스냅샷을
// lazy raw import. /reports 와도 /docs 와도 분리된 별개 앱(/archive).
//
// archive 는 시점 기록물(reports)이 아니라 *버전 박제* 다. IA 를 갈아엎을 때
// 그 직전 docs 트리 전체를 한 버전 폴더로 통째 보관한다.
//
//   archive/
//     2026-05-19-01-49/        ← 버전 = 폴더명 (YYYY-MM-DD-HH-MM)
//       docs/
//         theory.md            slug = "2026-05-19-01-49/docs/theory"
//         systems/color.md     slug = "2026-05-19-01-49/docs/systems/color"
//         ...
//
// 폴더를 archive/<YYYY-MM-DD-HH-MM>/ 로 추가하면 사이드바에 자동으로
// 잡힌다 (버전별 그룹, 최신 우선). content 는 진입 시점 lazy fetch.

// 경로: src/pages/archive/ → up 5 → studio-ui/ → archive/
const MD_GLOB = import.meta.glob<string>("../../../../../archive/**/*.md", {
  query: "?raw",
  import: "default",
});
const HTML_GLOB = import.meta.glob<string>("../../../../../archive/**/*.html", {
  query: "?raw",
  import: "default",
});

export type ArchiveKind = "md" | "html";

export type ArchiveMeta = {
  slug: string; // "2026-05-19-01-49/docs/systems/color"
  version: string; // "2026-05-19-01-49" (slug 의 첫 세그먼트)
  versionLabel: string; // "2026-05-19 01:49" (사이드바 그룹 제목)
  kind: ArchiveKind;
  title: string; // "Systems / Color"
  path: string; // import 경로 (resolver 의 dir-index 판정용)
};

const ALL_ENTRIES: Array<[string, () => Promise<string>, ArchiveKind]> = [
  ...Object.entries(MD_GLOB).map(
    ([p, l]) => [p, l, "md"] as [string, () => Promise<string>, ArchiveKind],
  ),
  ...Object.entries(HTML_GLOB).map(
    ([p, l]) => [p, l, "html"] as [string, () => Promise<string>, ArchiveKind],
  ),
];

// "../../../../../archive/2026-05-19-01-49/docs/systems/color.md"
//   → "2026-05-19-01-49/docs/systems/color"
const pathToSlug = (filepath: string): string => {
  const m = filepath.match(/\/archive\/(.*)\.(?:md|html)$/);
  return m?.[1] ?? "";
};

// 버전 = slug 첫 세그먼트. "2026-05-19-01-49/docs/theory" → "2026-05-19-01-49"
const versionOf = (slug: string): string => slug.split("/")[0] ?? "";

// "2026-05-19-01-49" → "2026-05-19 01:49" (HH-MM 만 HH:MM 으로, 날짜는 그대로)
const versionLabelOf = (version: string): string => {
  const m = version.match(/^(\d{4}-\d{2}-\d{2})-(\d{2})-(\d{2})$/);
  return m ? `${m[1]} ${m[2]}:${m[3]}` : version;
};

const titleCase = (s: string): string =>
  s
    .split("-")
    .map((w) => (w.length === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

// 스냅샷은 docs/ 로 래핑돼 있다. "<version>/docs/systems/color"
//   → "Systems / Color" (version + docs/ 접두는 노이즈 — 벗긴다)
const deriveTitle = (slug: string): string => {
  const version = versionOf(slug);
  let rest = slug.slice(version.length + 1); // "docs/systems/color"
  if (rest.startsWith("docs/")) rest = rest.slice("docs/".length);
  if (rest === "" || rest === "README") return "Index (README)";
  return rest
    .split("/")
    .map((seg) => (seg === "README" ? "README" : titleCase(seg)))
    .join(" / ");
};

const slugToLoader = new Map<string, () => Promise<string>>(
  ALL_ENTRIES.map(([path, loader]) => [pathToSlug(path), loader]),
);
const slugToPath = new Map<string, string>(
  ALL_ENTRIES.map(([path]) => [pathToSlug(path), path]),
);

export const ARCHIVE: ArchiveMeta[] = ALL_ENTRIES.map(([path, , kind]) => {
  const slug = pathToSlug(path);
  const version = versionOf(slug);
  return {
    slug,
    version,
    versionLabel: versionLabelOf(version),
    kind,
    title: deriveTitle(slug),
    path,
  };
}).sort((a, b) => {
  // 버전 최신 우선 (문자열 역순 — YYYY-MM-DD-HH-MM 는 사전식 = 시간순).
  // 같은 버전 안에서는 README 를 맨 위, 그 외 경로 알파벳.
  if (a.version !== b.version) return a.version < b.version ? 1 : -1;
  const aIdx = /\/README$/.test(a.slug) || a.slug.endsWith("/docs/README");
  const bIdx = /\/README$/.test(b.slug) || b.slug.endsWith("/docs/README");
  if (aIdx !== bIdx) return aIdx ? -1 : 1;
  return a.slug.localeCompare(b.slug);
});

export const findArchive = (slug: string): ArchiveMeta | undefined =>
  ARCHIVE.find((a) => a.slug === slug);

export const loadArchiveContent = async (
  slug: string,
): Promise<string | undefined> => {
  const loader = slugToLoader.get(slug);
  if (!loader) return undefined;
  return loader();
};

// 사이드바 그룹 — 버전별 (최신 우선). 그룹 제목 = versionLabel.
export const ARCHIVE_GROUPS: Array<{ title: string; slugs: string[] }> = (() => {
  const byVersion = new Map<string, string[]>();
  for (const a of ARCHIVE) {
    const arr = byVersion.get(a.version);
    if (arr) arr.push(a.slug);
    else byVersion.set(a.version, [a.slug]);
  }
  // ARCHIVE 가 이미 최신 버전 우선 정렬 → Map 삽입 순서가 그대로 그룹 순서.
  return [...byVersion.entries()].map(([version, slugs]) => ({
    title: versionLabelOf(version),
    slugs,
  }));
})();

// 진입 default = 최신 버전의 README (docs 지도).
export const DEFAULT_SLUG = ARCHIVE[0]?.slug ?? "";

// 상대 .md 링크 → 같은 버전 안 절대 slug. docs/loader 의 resolveRelativeSlug 와
// 같은 로직이되, dir-index(README) 판정을 archive 자체 인덱스로 한다
// (docs loader 의 findDoc 는 archive slug 를 모른다).
export const resolveArchiveSlug = (
  currentSlug: string,
  href: string,
): string => {
  const path = slugToPath.get(currentSlug);
  const isDirIndex = path?.endsWith("/README.md") ?? false;
  const dirParts = currentSlug.split("/").filter(Boolean);
  if (!isDirIndex && dirParts.length > 0) dirParts.pop();

  const hrefClean = href.replace(/\.md$/, "");
  const hashIndex = hrefClean.indexOf("#");
  const pathPart = hashIndex >= 0 ? hrefClean.slice(0, hashIndex) : hrefClean;
  const hashPart = hashIndex >= 0 ? hrefClean.slice(hashIndex) : "";

  const parts = [...dirParts];
  for (const seg of pathPart.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") parts.pop();
    else parts.push(seg);
  }
  return parts.join("/") + hashPart;
};
