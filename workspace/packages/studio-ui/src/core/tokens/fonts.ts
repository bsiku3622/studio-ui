// Font tokens — color 와 별도 namespace (tokens.font.X — 최상위).

export type FontKeys = "sans" | "mono" | "display";

export const fontTokens: Record<FontKeys, string> = {
  sans: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace",
  // display — editorial 정체성. 영문은 Bricolage Grotesque, 한글은 Pretendard 로
  // 자동 fallback (Bricolage 는 한글 글리프 없음). display·h1 variant 만 사용.
  display:
    "'Bricolage Grotesque', 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};
