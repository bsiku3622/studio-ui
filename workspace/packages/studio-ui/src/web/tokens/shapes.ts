// Shape VALUES — 모든 shape 수치의 single source of truth.
//
// ╔════════════════════════════════════════════════════════════════════════╗
// ║ 구조 (3 자리)                                                          ║
// ║                                                                        ║
// ║   LADDER PALETTE  — 5 단 (xs/sm/md/lg/xl) 컴포넌트 위계 vocabulary    ║
// ║                     일부 axis 는 intent split (interaction · layout)   ║
// ║                                                                        ║
// ║   STANDALONE      — shadow (3 단 강도)                                 ║
// ║                                                                        ║
// ║   CONSTANTS       — 전역 1D + atom intrinsic                           ║
// ╚════════════════════════════════════════════════════════════════════════╝
//
// ratio bucket — 각 ladder 가 *둘 중 하나* 의 곡선을 쓴다 (지 알아서 값 갖는 자리 최소화):
//   loose  (rung ×1.5,  xs→xl span ×5)    — 극단이 실제로 쓰이는 축
//   tight  (rung ×1.12, xs→xl span ×1.57) — 5 단이 미세 위계인 축
//   standalone (hand-set)                  — ratio 안 맞아 자기 값 갖는 자리
//
// 축 split + bucket:
//   height       — interaction(tight) · layout(loose)
//   width        — layout(loose) 만        (interaction width 자리 시스템에 없음)
//   padding      — interaction(tight) · layout(loose)
//   gap          — flat, loose
//   fontSize     — flat, tight             (chrome text — interaction 성격)
//   dot          — flat, tight             (작은 시각 요소 — Icon·Dot·Spinner 공용)
//   radius       — interaction(단일 6px) · layout(3 단) — 비대칭 split
//
// Avatar 는 height.interaction, Dot 은 dot axis 를 그대로 씀 (자기 ladder 없음).
//
// ratio 는 *intent 의 함수* — interaction → tight, layout → loose. anchor (md) 는
// 컴포넌트 default (height.interaction 32 = Button 등) — (A) 6 축 동결. layout-size
// 축 (height.layout · width.layout) 은 컴포넌트 default 가 없어 endpoint-driven.
//
// Marketing 호흡 (96px section padding) 은 *layout-level scale* — tokens/layout.ts
// 의 LAYOUT_SECTION 자리. shape ladder 와 직교.
//
// 이 파일은 *pure .ts* — 부수효과 없음. theme.css.ts 와 tokens.ts 가 같은
// VALUES 를 walk 해서 CSS var emit + TS reference 객체를 각자 derive.

// ───── Ladder vocabulary ────────────────────────────────────────────────────

export const SHAPE_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type ShapeSizes = (typeof SHAPE_SIZES)[number];

export const SHAPE_INTENTS = ["interaction", "layout"] as const;
export type ShapeIntent = (typeof SHAPE_INTENTS)[number];

// ───── height — interaction(tight) · layout(loose) ──────────────────────────
//
// interaction: chrome 자리 (Button · Input · NavItem · Chip).
//   tight ×1.12 — md=32 (Button anchor, 동결) 에서 ±2 rung. 26/28/32/36/40.
//   극적 대비 없음 — chrome 은 차분하게 변한다 (큰 CTA 도 40px, calm 인격).
//
// layout: container surface 자리 (Card · Sidebar · Modal · Drawer).
//   loose ×1.5 — 컴포넌트 default 가 없는 endpoint-driven 축. xs=64 · xl=320.

export const SHAPE_HEIGHT = {
  xs: {
    interaction: "1.375rem", // 22px — 컴팩트 chrome (btn-xs · 작은 row · IconButton xs)
    layout: "4rem", //          64px — thin banner · 미니 카드
  },
  sm: {
    interaction: "1.75rem", //  28px — btn-sm · Chip · Badge
    layout: "6rem", //          96px — 짧은 card · thumbnail
  },
  md: {
    interaction: "2rem", //     32px — Button · Input · NavItem ◀ anchor (동결)
    layout: "9rem", //         144px — 보통 card
  },
  lg: {
    interaction: "2.25rem", //  36px — prominent CTA
    layout: "13.5rem", //      216px — chart · feature card
  },
  xl: {
    interaction: "2.75rem", //  44px — 큰 CTA (simulizer 의 xl 자리, hero 옆 무게)
    layout: "20rem", //        320px — large feature
  },
} as const;

// ───── width — layout 만 ───────────────────────────────────────────────────
//
// interaction width 자리 *없음* — Button · Input 폭은 content + padding 으로 결정.
// 시스템이 interaction 컴포넌트의 *명시적 폭 어휘* 를 제공하지 않음.

// loose ×1.5 — endpoint-driven (컴포넌트 default 없음). xs=72 · xl=360.
export const SHAPE_WIDTH = {
  xs: { layout: "4.5rem" },   //  72px — 좁은 column (체크박스 · 아이콘)
  sm: { layout: "6.75rem" },  // 108px — label column · 작은 input
  md: { layout: "10rem" },    // 160px — input · narrow card
  lg: { layout: "15rem" },    // 240px — title column · narrow card
  xl: { layout: "22.5rem" },  // 360px — single-column form · narrow dialog
} as const;

// ───── padding — interaction · layout 두 자리 ──────────────────────────────
//
// interaction: interactive 가로/세로 (Button · Field · Chip · NavItem · Tab).
//   5 단 모두 paddingX === paddingY 라 한 ladder 로 통합. Box prop `paddingX="md"` /
//   `paddingY="md"` 두 prop 모두 이 ladder 참조. 미래 비대칭 자리 생기면 다시 분리.
//
// layout: block container uniform padding (Card · block).

// Simulizer density — 전 ladder 축소. md anchor 도 줄어 (technical product 어휘).
// interaction: 6/8/10/12/14. layout: 6/10/14/20/32.
export const SHAPE_PADDING = {
  xs: {
    interaction: "0.375rem", //  6px — btn-xs · compact chrome
    layout: "0.375rem", //       6px
  },
  sm: {
    interaction: "0.5rem", //    8px — btn-sm
    layout: "0.625rem", //      10px
  },
  md: {
    interaction: "0.625rem", // 10px — Button · Input · Chip ◀ anchor
    layout: "0.875rem", //      14px — Card · block ◀ anchor (simulizer 의 sp-3.5)
  },
  lg: {
    interaction: "0.75rem", //  12px — tab-trigger · prominent
    layout: "1.25rem", //       20px — main content
  },
  xl: {
    interaction: "0.875rem", // 14px — 큰 CTA
    layout: "2rem", //          32px
  },
} as const;

// ───── gap — flat, loose ───────────────────────────────────────────────────
//
// loose ×1.5 — flex/grid 간격은 실제로 크게 변한다 (icon+label 8 ↔ navbar 36).

// Simulizer density — gap 도 전체 축소.
export const SHAPE_GAP = {
  xs: "0.375rem", //  6px — inline icon + label
  sm: "0.5rem",   //  8px — default flex (Inline 짝 atom 간격)
  md: "0.75rem",  // 12px — Card 내부 row · default Stack ◀ default
  lg: "1.25rem",  // 20px — alert · sidebar block 간격
  xl: "2rem",     // 32px — page-level section 사이
} as const;

// ───── radius — interaction(단일) · layout(3 단) ──────────────────────────
//
// radius 는 size 비례가 *interaction 에선 안 보이고 layout 에선 보인다* — 그래서
// 비대칭 split.
//   interaction — 단일 6px. chrome radius 범위 (4~8px) 는 size 별 차이가 시각적으로
//                 거의 안 보임. height 26~40 의 좁은 chrome 에 6px 면 다 자연스러움.
//                 size ladder 제거 = 최소 선택.
//   layout      — 3 단. 큰 surface 일수록 radius 가 커야 "한 호흡" 곡선 유지.
//                 작은 surface(Tooltip) ~ 큰 surface(Modal) 의 체감 범위.

export const RADIUS_LAYOUT_SIZES = ["sm", "md", "lg"] as const;
export type RadiusLayoutSize = (typeof RADIUS_LAYOUT_SIZES)[number];

// Simulizer density — radius 축소. interaction 6px (simulizer r-sm). layout 6/8/12.
export const SHAPE_RADIUS = {
  interaction: "0.375rem", // 6px — Button · Field · Chip · NavItem 등
  layout: {
    sm: "0.375rem",  //  6px — Tooltip · Popover · 작은 surface (simulizer r-sm)
    md: "0.5rem",    //  8px — Card · Modal ◀ anchor (simulizer r-md, technical)
    lg: "0.75rem",   // 12px — 큰 Marketing card (simulizer r-lg)
  },
} as const;

// ───── fontSize — flat (chrome text · interaction 자리) ───────────────────
//
// Button · Field · Dropdown · SearchInput 같은 interactive 컴포넌트 내부 텍스트.
// text variant ladder 와 직교 (text variant 는 *컨텐츠* 의미 위계, 이 축은
// *chrome* 텍스트 — interaction 묶음의 한 자리. Button size 가 md 면 이 자리도 md).
//
// 현재 chrome text 묶음은 *fontSize 만* — weight · lineHeight · tracking 자리는
// 시스템 표현이 없어 컴포넌트가 text variant 에서 빌려 쓴다 (예: CodeBlock 의
// lineHeight). 향후 chrome text 를 묶음으로 확장 (fontSize → {size, weight,
// lineHeight, tracking} 의 5 단 ladder) 하는 자리 — Shape 시스템 성숙화 의제.

// chrome text 는 *인터랙티브 글자* — text variant 처럼 극적으로 안 커진다.
// 11~17px 의 좁은 위계 (Button/Field/Chip 내부 글자의 현실 범위).
// Simulizer density — chrome text size 도 살짝 축소.
export const SHAPE_FONT_SIZE = {
  xs: "0.625rem",   // 10px — 가장 작은 chrome (btn-xs · spec sheet 라벨)
  sm: "0.6875rem",  // 11px — Chip · btn-sm · 작은 metadata
  md: "0.8125rem",  // 13px — Button · Input · NavItem ◀ default (anchor 유지)
  lg: "0.875rem",   // 14px — prominent CTA
  xl: "1rem",       // 16px — 큰 CTA
} as const;

// ───── dot — flat, tight ──────────────────────────────────────────────────
//
// 작은 시각 요소의 크기 — Icon · Dot · Spinner · ProgressRing · IconButton 공용.
// chrome 자산이라 tight ×1.12, md=16 anchor (동결). 13~20px 범위.
// (이전 icon ladder + dot ladder 통합 — Dot atom 도 이 축을 쓴다.)

// Simulizer density — dot/icon 축소 (10/12/14/16/18 ladder, simulizer ic ladder 와 동일).
export const SHAPE_DOT = {
  xs: "0.625rem",  // 10px — status dot · 작은 표시자
  sm: "0.75rem",   // 12px — button inline icon
  md: "0.875rem",  // 14px — sidebar nav icon ◀ anchor
  lg: "1rem",      // 16px — alert icon
  xl: "1.25rem",   // 20px
} as const;

// ───── measure — prose 줄길이 (readable line-length) ───────────────────────
//
// 본문 가독 폭. width ladder(컴포넌트 폭)·layout intent 와 직교한 별도 축 —
// "한 호흡에 읽히는 줄" 의 절대값. Box `measure` prop 으로만 참조.
// 28~46rem (≈ 56~92ch @16px). Marketing hero 가 단계를 변주해도 토큰 안에서.

export const SHAPE_MEASURE = {
  xs: "28rem", // 좁은 단 (강조 카피 · 짧은 lead)
  sm: "32rem", // 좁은 본문
  md: "38rem", // 표준 본문 ◀ anchor (≈ 70ch)
  lg: "42rem", // 넓은 본문
  xl: "46rem", // 최대 — 큰 인용 · 히어로 카피
} as const;

// ───── Aggregate SHAPE_VALUES — 외부 import 자리 ─────────────────────────

export const SHAPE_VALUES = {
  height: SHAPE_HEIGHT,
  width: SHAPE_WIDTH,
  padding: SHAPE_PADDING,
  gap: SHAPE_GAP,
  radius: SHAPE_RADIUS,
  fontSize: SHAPE_FONT_SIZE,
  dot: SHAPE_DOT,
  measure: SHAPE_MEASURE,
} as const;

// ───── Shadow ladder (3 단 강도) ──────────────────────────────────────────

export const SHADOW_LEVELS = ["sm", "md", "lg"] as const;
export type ShadowLevels = (typeof SHADOW_LEVELS)[number];

// ───── Surface texture — Shape 의 surface facet (radius·shadow 가족) ─────────
// 배경 패턴. ink = semantic.border · stroke = borderWidth · period = textureCell.
//   dots  — 점 격자 (radial)
//   grid  — 완전 격자 (가로+세로 선)
//   lines — 가로 괘선 (editorial ruled)
export const TEXTURE_TYPES = ["dots", "grid", "lines"] as const;
export type TextureTypes = (typeof TEXTURE_TYPES)[number];

export const SHADOW_VALUES: Record<ShadowLevels, string> = {
  // simulizer-aligned 다층 shadow. 라이트 모드에서 카드 elevation 이 보이도록 강화.
  // multi-layer: 가까운 빛 + 멀리 떠 있는 ambient 두 겹.
  sm: "0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)",
  md: "0 2px 4px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.08)",
  lg: "0 4px 8px rgba(15, 23, 42, 0.06), 0 16px 32px rgba(15, 23, 42, 0.10)",
};

// ───── Shape constants — 전역 1D (모든 컴포넌트 공통) ───────────────────────

export const SHAPE_CONSTANTS = {
  borderWidth: "1px",
  focusRingWidth: "2px",
  // outside-focus 자리 (Checkbox · Switch · Chip · NavItem) 의 outline-offset.
  focusRingOffset: "2px",
  iconStrokeWidth: "2px",
  pillRadius: "999px", // Chip 등 알약 모양
  // overlay backdrop 의 backdrop-filter blur 반경 (Modal · Drawer · CommandPalette · LoadingOverlay 공통).
  overlayBlur: "2px",
  // surface texture (dots·grid·lines) 의 반복 주기.
  textureCell: "14px",
} as const;

// ───── Atom intrinsic — ladder 안 맞는 atom 자체 1D ────────────────────────
//
// 시각 parity 보존 위해 유지. 향후 *ladder 흡수 시도 → 안 되면 atom 재디자인* 으로
// 정리 자리. 흡수 가능 자리 (radioDot=height.interaction.xs, toggleWidth=height.interaction.xl,
// spinnerBorderWidth=iconStrokeWidth) 는 점진적으로 atom 에서 제거.

export const ATOM_INTRINSIC = {
  checkbox: "1rem", //          16px
  radio: "1rem", //             16px
  toggleWidth: "2rem", //       32px (track 가로)
  toggleHeight: "1.125rem", //  18px (track 세로 — ladder 사이)
  toggleThumb: "0.875rem", //   14px (ladder 사이)
  kbdHeight: "1.125rem", //     18px (ladder 사이)
  kbdPaddingX: "0.3125rem", //   5px (ladder 사이)
  radioDot: "0.5rem", //         8px (= height.interaction.xs)
  progressBarHeight: "0.375rem", // 6px (ladder 사이)
  badgePaddingX: "0.5rem", //    8px (= padding.layout.xs)
  spinnerBorderWidth: "0.125rem", // 2px (= iconStrokeWidth)
} as const;

// Avatar — 자기 ladder 없음. height.interaction (5 단) 을 그대로 쓴다.
// Dot — 자기 ladder 없음. dot axis (위 SHAPE_DOT, 5 단) 를 그대로 쓴다.

// ───── Override prop keys — Box 가 prop 으로 노출 ──────────────────────────

export type ShapeOverrideKeys =
  | "padding"
  | "paddingX"
  | "paddingY"
  | "radius"
  | "gap"
  | "measure";
export const SHAPE_OVERRIDE_KEYS: readonly ShapeOverrideKeys[] = [
  "padding",
  "paddingX",
  "paddingY",
  "radius",
  "gap",
  "measure",
] as const;
