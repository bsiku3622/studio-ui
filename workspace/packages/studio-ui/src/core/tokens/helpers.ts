// Token tree walker — VALUES 트리를 walk 해서 *같은 헬퍼* 가
// (1) theme.css.ts: CSS var 이름 + 값 record 생성
// (2) tokens.ts: var() 문자열 leaf 의 reference tree 생성
//
// 두 자리가 같은 트리·같은 변환 규칙을 쓰므로 이름 동기화 부담 0.

// camelCase → kebab-case
export const kebab = (s: string): string =>
  s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`).replace(/^-/, "");

// path 배열 → CSS var 이름 (--studio-ui- 접두 자동)
export const pathToCssVar = (path: readonly string[]): string =>
  `--studio-ui-${path.map(kebab).join("-")}`;

// path 배열 → var() 참조 문자열
export const pathToVarRef = (path: readonly string[]): string =>
  `var(${pathToCssVar(path)})`;

// Values 트리 (재귀 record) 를 walk. 각 string leaf 에서 visit(path, value) 호출.
//
//   walkValues({ height: { md: "2rem" } }, ["shape"], visit)
//   → visit(["shape", "height", "md"], "2rem")
export const walkValues = (
  values: Record<string, unknown>,
  prefix: readonly string[],
  visit: (path: readonly string[], value: string) => void,
): void => {
  for (const [key, v] of Object.entries(values)) {
    const path = [...prefix, key];
    if (typeof v === "string") {
      visit(path, v);
    } else if (v !== null && typeof v === "object") {
      walkValues(v as Record<string, unknown>, path, visit);
    }
  }
};

// Values 트리 → var() 참조 트리.
// 트리 모양은 그대로, 각 string leaf 가 var() 문자열로 치환됨.
//
//   buildVarTree({ height: { md: "2rem" } }, ["shape"])
//   → { height: { md: "var(--studio-ui-shape-height-md)" } }
//
// 타입은 입력 타입과 동일 — 모든 string leaf 가 string 으로 유지됨.
export const buildVarTree = <T extends Record<string, unknown>>(
  values: T,
  prefix: readonly string[],
): T => {
  const out: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(values)) {
    const path = [...prefix, key];
    if (typeof v === "string") {
      out[key] = pathToVarRef(path);
    } else if (v !== null && typeof v === "object") {
      out[key] = buildVarTree(v as Record<string, unknown>, path);
    } else {
      out[key] = v;
    }
  }
  return out as T;
};
