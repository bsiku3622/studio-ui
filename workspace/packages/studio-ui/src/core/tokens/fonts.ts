// Font tokens — color 와 별도 namespace (tokens.font.X — 최상위).

export type FontKeys = "sans" | "mono" | "display";

export const fontTokens: Record<FontKeys, string> = {
  sans: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  // mono — 영문/숫자/기호는 JetBrains Mono. Pretendard fallback 이 뒤에 있어 한글
  // 글리프는 sans 로 빠진다 (mono 는 한글 글리프 없음). overline 라벨의 *한·영
  // 하이브리드* (영문 chrome=mono, 한글=고딕) + code·Kbd 의 한글 tofu 회피.
  mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, 'Pretendard Variable', Pretendard, monospace",
  // display — editorial 정체성. 영문은 Bricolage Grotesque, 한글은 Pretendard 로
  // 자동 fallback (Bricolage 는 한글 글리프 없음). display·h1 variant 만 사용.
  display:
    "'Bricolage Grotesque', 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};
