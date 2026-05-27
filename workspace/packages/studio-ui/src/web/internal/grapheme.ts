// grapheme — *시각 단위* 로 문자열을 자르는 helper.
//
// JS 의 String.length · slice 는 *UTF-16 code unit* 단위. emoji ZWJ sequence
// (예: 🧑🏿‍🚀, 👨‍👩‍👧‍👦) 와 한글 합성 자모, flag combo 등이 *여러 code unit* 이므로
// byte-level slice 는 sequence 를 깨뜨려 □ 박스로 만든다.
//
// Intl.Segmenter (Baseline · 모든 modern browser) 가 *grapheme cluster* 단위 자리.
// 시각적 한 글자 = 한 grapheme. Avatar · Initial 등이 안전하게 자기 자리를 자른다.

const SEGMENTER =
  typeof Intl !== "undefined" && typeof (Intl as { Segmenter?: unknown }).Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

export const truncateGraphemes = (input: string, max: number): string => {
  if (max <= 0 || !input) return "";
  if (SEGMENTER) {
    const out: string[] = [];
    for (const { segment } of SEGMENTER.segment(input)) {
      out.push(segment);
      if (out.length >= max) break;
    }
    return out.join("");
  }
  // fallback — Segmenter 미지원 환경. code-unit slice 로 *근사*.
  return input.slice(0, max);
};
