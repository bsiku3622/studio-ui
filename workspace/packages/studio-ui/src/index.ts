// studio-ui — Public API.
//
// Studio Baeks 의 Modern Editorial & Quiet Cream 디자인 시스템.
// 5 시스템 (Color · Shape · Motion · Interaction · Layout) × 6 레이어
// (Tokens → Primitives → Atoms → Molecules → Components → Templates).
//
// 사용:
//   import "@studio-baeks/studio-ui/styles.css";  // 모든 CSS var · helper class
//   import { tokens, StudioUIProvider, Button } from "@studio-baeks/studio-ui";
//
// 내부 폴더 분담:
//   src/core/  — medium-agnostic 자리 (Color · Motion · System · Font · helpers)
//   src/web/   — medium-specific = screen (Shape · Text · Layout · Provider · 전 UI 레이어)
//
// 미래에 다른 medium (PPT · projector · native) 이 추가될 때 분리 자리.

// CSS emit — core (color/motion/system/font) · web (shape/text/layout).
import "./core/styles/theme.css";
import "./web/styles/theme.css";

// Web 의 모든 공개 자리 — tokens 객체 · 타입 · const · Provider · Primitives · Atoms ·
// Molecules · Components · Templates · resolvers (shape/text/layout) · hooks.
export * from "./web";

// Core 의 모든 공개 자리 — color/motion/system/font 타입 · 값 · helpers · resolvers
// (color · interaction).
export * from "./core";
