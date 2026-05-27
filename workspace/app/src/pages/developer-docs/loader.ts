// Developer Docs loader — repo 루트 developer-docs/**/*.md 를 lazy raw import.
// /docs · /reports · /archive 와 분리된 별개 앱(/developer-docs).
// 시스템을 *고치는* 사람용 — 아키텍처 · 빌드 · 내부 API · 기여 절차.
// GNB 에 노출하지 않고 Tour Guide · Contributing 의 링크로만 진입한다.
//
// 파일은 glob 으로 자동 감지된다. developer-docs/ 에 .md 를 추가하면
// 사이드바에 자동으로 잡힌다. README.md 가 인덱스(빈 slug).

// 경로: src/pages/developer-docs/ → up 5 → studio-ui/ → developer-docs/
const MD_GLOB = import.meta.glob<string>(
  "../../../../../developer-docs/**/*.md",
  { query: "?raw", import: "default" },
);

export type DevDocMeta = {
  slug: string; // "architecture", "tokens", "" (README 인덱스)
  title: string; // 사이드바 자리. slug-derived (또는 TITLE_OVERRIDES).
  path: string; // import 경로 (dir-index 판정용)
};

// "../../../../../developer-docs/architecture.md" → "architecture"
// "../../../../../developer-docs/README.md"       → "" (인덱스)
const pathToSlug = (filepath: string): string => {
  const m = filepath.match(/\/developer-docs\/(.*)\.md$/);
  if (!m || !m[1]) return "";
  const raw = m[1];
  if (raw === "README") return "";
  if (raw.endsWith("/README")) return raw.slice(0, -"/README".length);
  return raw;
};

// 자동 derive 가 어색한 자리만 적는다.
const TITLE_OVERRIDES: Record<string, string> = {
  "": "Overview",
  "internal-apis": "Internal APIs",
};

const deriveTitle = (slug: string): string => {
  if (TITLE_OVERRIDES[slug] !== undefined) return TITLE_OVERRIDES[slug];
  const last = slug.split("/").pop() ?? slug;
  return last
    .split("-")
    .map((w) => (w.length === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
};

const slugToLoader = new Map<string, () => Promise<string>>(
  Object.entries(MD_GLOB).map(([path, loader]) => [pathToSlug(path), loader]),
);

// 인덱스("") 먼저, 나머지는 알파벳.
export const DEV_DOCS: DevDocMeta[] = Object.entries(MD_GLOB)
  .map(([path]) => {
    const slug = pathToSlug(path);
    return { slug, title: deriveTitle(slug), path };
  })
  .sort((a, b) => {
    if (a.slug === "") return -1;
    if (b.slug === "") return 1;
    return a.slug.localeCompare(b.slug);
  });

export const findDevDoc = (slug: string): DevDocMeta | undefined =>
  DEV_DOCS.find((d) => d.slug === slug);

export const loadDevDocContent = async (
  slug: string,
): Promise<string | undefined> => {
  const loader = slugToLoader.get(slug);
  if (!loader) return undefined;
  return loader();
};

// 진입 default = README 인덱스.
export const DEFAULT_SLUG = "";

// 상대 .md 링크 → 절대 slug. docs/loader 의 resolveRelativeSlug 와 같은 로직.
export const resolveDevDocSlug = (
  currentSlug: string,
  href: string,
): string => {
  const doc = findDevDoc(currentSlug);
  const isDirIndex =
    (doc?.path.endsWith("/README.md") ?? false) || currentSlug === "";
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
