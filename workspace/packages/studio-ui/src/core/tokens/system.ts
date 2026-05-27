// System tokens (mode-independent) — color 와 별도 카테고리.

// 직접 literal 값 — codegen 이 그대로 emit.
export const systemColorTokens = {
  disabledOpacity: "0.5",
} as const;
export type SystemColorKeys = keyof typeof systemColorTokens;

// System aliases — codegen 이 target var 로 풀어냄.
// value 파일에는 CSS var literal 을 두지 않는다 (절대 규칙 1).
// 형태: { 키: path 배열 } — pathToCssVar 로 target var 이름 합성.
export const systemColorAliases = {
  borderFocus: ["accent", "primary", "500"],
} as const;
export type SystemColorAliasKeys = keyof typeof systemColorAliases;
