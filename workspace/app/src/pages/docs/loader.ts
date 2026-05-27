// Docs loader — repo의 docs/**/*.md를 lazy raw import.
// Vite import.meta.glob (lazy + ?raw) → 각 .md 가 별도 chunk.
// vite.config.ts의 server.fs.allow가 docs/ 접근 허용 (workspace 밖).
//
// 파일은 glob 으로 *자동 감지* 된다. 새 .md 를 docs/ 에 추가하면 사이드바에
// 자동으로 잡힌다 — 여기에 파일명을 손으로 적지 않는다. 수동으로 정의하는 것은
// 섹션(폴더) 순서/제목 (SECTION_ORDER) 뿐이다. SECTION_ORDER 에 없는 폴더는
// 맨 뒤에 자동으로 붙는다.
//
// reports/ 는 docs/ 밖 (repo 루트) 으로 분리됨 — 별개 앱(/reports). 이 glob 과 무관.

// 경로: src/pages/docs/ → up 5 → studio-ui/ → docs/
const MD_GLOB = import.meta.glob<string>("../../../../../docs/**/*.md", {
  query: "?raw",
  import: "default",
});

export type DocsMeta = {
  slug: string; // "theory", "systems/color", "components" (디렉토리 index), "" (사이트 home)
  title: string; // 사이드바 자리. slug-derived (또는 TITLE_OVERRIDES).
  path: string; // import path
};

// 파일 경로 → slug
// "../../../../../docs/theory.md"               → "theory"
// "../../../../../docs/systems/color.md"        → "systems/color"
// "../../../../../docs/components/README.md"    → "components"      (디렉토리 index)
// "../../../../../docs/README.md"               → ""               (사이트 home)
const pathToSlug = (filepath: string): string => {
  const m = filepath.match(/\/docs\/(.*)\.md$/);
  if (!m || !m[1]) return "";
  const raw = m[1];
  if (raw === "README") return "";
  if (raw.endsWith("/README")) return raw.slice(0, -"/README".length);
  return raw;
};

// 사이드바 title 수동 override. 자동 derive 가 어색한 자리만 적음.
// Overview 5 개는 사용자 지정 이름 — Home="What is Studio UI",
// tour-guide="Tour Guide".
const TITLE_OVERRIDES: Record<string, string> = {
  "": "What is Studio UI",
  "overview/tour-guide": "Tour Guide",
  "get-started/install": "Installation",
  "get-started/provider-setup": "Provider Setup",
  "get-started/your-first-screen": "Your First Screen",
  "get-started/use-appshell": "Use AppShell",
  "get-started/do-and-dont": "Do / Don't",
  "foundations/color": "Color System",
  "foundations/shape": "Shape System",
  "foundations/motion": "Motion System",
  "foundations/interaction": "Interaction System",
  "foundations/layout": "Layout System",
};

// kebab-case slug 의 마지막 segment → Title Case display.
const deriveTitle = (slug: string): string => {
  if (TITLE_OVERRIDES[slug]) return TITLE_OVERRIDES[slug];
  if (!slug) return "Home";
  const last = slug.split("/").pop() ?? slug;
  return last
    .split("-")
    .map((w) => (w.length === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
};

// slug → lazy content loader. boot 시 path 만 알면 됨.
const slugToLoader = new Map<string, () => Promise<string>>(
  Object.entries(MD_GLOB).map(([path, loader]) => [pathToSlug(path), loader]),
);

// 동기 인덱스 — slug + title + path. content 는 별도 async.
export const DOCS: DocsMeta[] = Object.entries(MD_GLOB).map(([path]) => {
  const slug = pathToSlug(path);
  return { slug, title: deriveTitle(slug), path };
});

export const findDoc = (slug: string): DocsMeta | undefined =>
  DOCS.find((d) => d.slug === slug);

// async content loader. 결과는 caller 가 cache (DocsApp 의 useState).
export const loadDocContent = async (
  slug: string,
): Promise<string | undefined> => {
  const loader = slugToLoader.get(slug);
  if (!loader) return undefined;
  return loader();
};

// ── Sidebar 그룹 — 폴더 = 섹션. 파일은 자동 감지, 여기엔 *순서/제목* 만. ──

// 손으로 유지하는 유일한 인덱스. docs/ 에 새 폴더를 만들고 여기에 적으면 그 순서로,
// 안 적어도 맨 뒤에 자동으로 붙는다.
const SECTION_ORDER: Array<{ key: string; title: string }> = [
  { key: "overview", title: "Overview" }, // Home + overview/*
  { key: "get-started", title: "Get Started" },
  { key: "foundations", title: "Foundations" }, // 5 시스템 + a11y·responsive·theming·editorial-identity
  { key: "tokens", title: "Tokens" },
  { key: "library", title: "Component Library" },
];

// doc → 섹션 key. 홈("")은 Overview 로 합류, 디렉토리 index = 그 디렉토리,
// 그 외 = 첫 segment.
const sectionKey = (d: DocsMeta): string => {
  if (d.slug === "") return "overview";
  if (d.path.endsWith("/README.md")) return d.slug; // 디렉토리 index
  return d.slug.includes("/") ? (d.slug.split("/")[0] ?? "") : "";
};

// 섹션 안 정렬 — 적힌 것 먼저(rank), 나머지는 알파벳.
// Overview 5 개만 예외적으로 사용자 지정 순서:
// What is Studio UI → Theory → Philosophy → Contributing → Tour Guide.
const SLUG_RANK: Record<string, number> = {
  // Overview — 지정 순서
  "": 0,
  "overview/theory": 1,
  "overview/philosophy": 2,
  "overview/contributing": 3,
  "overview/tour-guide": 4,
  // Get Started — 지정 순서
  "get-started/install": 0,
  "get-started/provider-setup": 1,
  "get-started/your-first-screen": 2,
  "get-started/use-appshell": 3,
  "get-started/do-and-dont": 4,
  // Foundations — 5 시스템만 지정, 나머지(a11y·editorial-identity·responsive·theming)는 가나다
  "foundations/color": 0,
  "foundations/shape": 1,
  "foundations/motion": 2,
  "foundations/interaction": 3,
  "foundations/layout": 4,
  // Tokens
  tokens: 0, // tokens/README (디렉토리 index) 먼저
  "tokens/color": 1,
  "tokens/shape": 2,
  "tokens/motion": 3,
  // Component Library
  "library/overview": 0,
  "library/layers": 1,
  "library/playground": 2,
  "library/primitives": 3,
  "library/atoms": 4,
  "library/molecules": 5,
  "library/components": 6,
  "library/templates": 7,
};

export const DOCS_GROUPS: Array<{ title: string; slugs: string[] }> = (() => {
  const byKey = new Map<string, DocsMeta[]>();
  for (const d of DOCS) {
    const k = sectionKey(d);
    const arr = byKey.get(k);
    if (arr) arr.push(d);
    else byKey.set(k, [d]);
  }
  const known = SECTION_ORDER.map((s) => s.key);
  const orderedKeys = [
    ...known,
    ...[...byKey.keys()].filter((k) => !known.includes(k)).sort(),
  ];
  const titleOf = (k: string): string =>
    SECTION_ORDER.find((s) => s.key === k)?.title ??
    (k ? k.charAt(0).toUpperCase() + k.slice(1) : "Overview");

  return orderedKeys
    .filter((k) => byKey.has(k))
    .map((k) => {
      const docs = byKey.get(k)!.slice().sort((a, b) => {
        const ra = SLUG_RANK[a.slug] ?? 99;
        const rb = SLUG_RANK[b.slug] ?? 99;
        return ra !== rb ? ra - rb : a.slug.localeCompare(b.slug);
      });
      return { title: titleOf(k), slugs: docs.map((d) => d.slug) };
    });
})();

// 사이트 진입 시 default slug (slug 없을 때) — docs/README.md 의 지도.
export const DEFAULT_SLUG = "";

// 상대 경로 (./foo.md, ../bar/baz.md) 를 절대 slug로 변환.
// currentSlug 기준의 디렉토리에서 출발해 ./ 와 ../ 를 따라간다.
export const resolveRelativeSlug = (
  currentSlug: string,
  href: string,
): string => {
  const doc = findDoc(currentSlug);
  const isDirIndex = doc?.path.endsWith("/README.md") ?? false;
  const dirParts = currentSlug.split("/").filter(Boolean);
  if (!isDirIndex && dirParts.length > 0) dirParts.pop(); // 일반 페이지면 파일명 제거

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
