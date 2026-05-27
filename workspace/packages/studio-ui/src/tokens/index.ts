// studio-ui/tokens — non-React 소비자 자리.
//
// React UI 없이 토큰 값/타입만 필요할 때:
//   import { tokens, PALETTE_COLORS, motionTokens } from "studio-ui/tokens";
//
// 같은 export 가 main entry (studio-ui) 에도 있음 — 이 entry 는 *번들 크기* 만 작음
// (React/UI 코드가 함께 끌려오지 않음).

export * from "../web/tokens";
export * from "../core/tokens";
