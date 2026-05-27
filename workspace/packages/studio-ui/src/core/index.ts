// @studio-ui/core — Public API (medium-agnostic).
//
// Color · Motion · System · Font 토큰 + Color · Interaction resolver 만 노출.
// Shape 는 medium-specific 이라 @studio-ui/web 으로 격하됨 (자세히는 docs/foundations/shape.md).
//
// 사용:
//   import "@studio-ui/core/styles.css";   // globals (semantic · accent · surface · status · ...)
//   import { resolveColorClassnames, motionTokens, type AccentColors } from "@studio-ui/core";
//
// palette · accent-slots 의 *값* 은 export 안 함 (절대 규칙 5 의 패키지 차원 강제).

import "./styles/theme.css";

// Resolvers — Color + Interaction (medium-agnostic 만)
export {
  resolveColorClassnames,
  resolveInteractionClass,
  type InteractionState,
} from "./resolvers";

// Tokens · types · const · helpers — barrel 이 tokens/index.ts 한 곳에 모여있음.
export * from "./tokens";
