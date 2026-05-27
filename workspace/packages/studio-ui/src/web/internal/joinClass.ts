// className 들을 falsy 제외하고 합치는 단일 자리.
// 모든 primitive · atom · molecule · component 가 동일하게 import.
export const joinClass = (...parts: Array<string | undefined | false | null>): string =>
  parts.filter(Boolean).join(" ");
