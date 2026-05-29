// Text VALUES — Typography 시스템의 모든 수치 단일 출처.
//
// ╔════════════════════════════════════════════════════════════════════════╗
// ║ 구조 (3 축)                                                            ║
// ║                                                                        ║
// ║   VARIANT   — 9 단 컨텐츠 위계 (display~overline). 각 variant 가       ║
// ║               {size, weight, lineHeight, tracking} 묶음.              ║
// ║               viewport override 는 VARIANT_RESPONSIVE 가 별도 자리.   ║
// ║                                                                        ║
// ║   WEIGHT    — fontWeight 축. Text 의 weight prop 이 variant 내장       ║
// ║               weight 를 override 하는 자리 (normal~bold).             ║
// ║                                                                        ║
// ║   TRACKING  — chrome 라벨 letterSpacing 축 (Badge · Kbd · Table       ║
// ║               header). variant 내장 tracking 과 직교.                 ║
// ╚════════════════════════════════════════════════════════════════════════╝
//
// shape ladder ⟂ text variant. Text 는 자기 variant vocabulary 만.
// 모든 size rem (base 16px). 출처 cream2.html (display..overline).
//
// pure .ts — 부수효과 없음. theme.css.ts · tokens.ts 가 각자 derive.

// ───── variant vocabulary (9 단 컨텐츠 위계) ────────────────────────────────

export const TEXT_VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "lead",
  "body",
  "caption",
  "overline",
] as const;
export type TextVariants = (typeof TEXT_VARIANTS)[number];

// ───── VARIANT_BASE — variant 별 {size, weight, lineHeight, tracking} ──────
//
// Heading variants (display~h4) 는 clamp(min, preferred-vw, max) 자리 — viewport
// 따라 자연 적응. max = desktop 자기 자리 (cream/editorial 정체성의 큰 호흡),
// min = 한 단계 작은 variant 의 size (위계 연속), preferred = vw 단위.
// lead / body / caption / overline 은 *fixed size* — 본문 가독성 자리는
// viewport 무관 (현재 VARIANT_RESPONSIVE override 없음).

export const TEXT_VARIANT_BASE = {
  display: {
    // editorial 정체성 anchor — 48~104px. 페이지당 단 한 자리의 거대 호흡.
    size: "clamp(3rem, 7.5vw, 6.5rem)",
    weight: "800",
    lineHeight: "1.08",
    tracking: "-0.025em",
  },
  h1: {
    // Simulizer 28~36px. 큰 page title 자리. 이전 28~44 → 24~32.
    size: "clamp(1.5rem, 3vw, 2rem)",
    weight: "700",
    lineHeight: "1.2",
    tracking: "-0.02em",
  },
  h2: {
    // 18~22px. section header.
    size: "clamp(1.125rem, 1.8vw, 1.375rem)",
    weight: "700",
    lineHeight: "1.3",
    tracking: "-0.015em",
  },
  h3: {
    // 16~18px.
    size: "clamp(1rem, 1.4vw, 1.125rem)",
    weight: "600",
    lineHeight: "1.35",
    tracking: "-0.01em",
  },
  h4: {
    // 14~15px. small heading — body 와 거의 같음, weight 만 강조.
    size: "clamp(0.875rem, 1.1vw, 0.9375rem)",
    weight: "600",
    lineHeight: "1.4",
    tracking: "-0.005em",
  },
  lead: {
    // 15px fixed — body 보다 한 단 큰 *읽기 paragraph*. simulizer 의 body+1.
    size: "0.9375rem", // 15px
    weight: "400",
    lineHeight: "1.55",
    tracking: "0",
  },
  body: {
    // 13px fixed — simulizer 의 fs-13 (밀집 본문).
    size: "0.8125rem", // 13px
    weight: "400",
    lineHeight: "1.55",
    tracking: "0",
  },
  caption: {
    // 12px fixed — body 아래. metadata.
    size: "0.75rem", // 12px
    weight: "400",
    lineHeight: "1.5",
    tracking: "0",
  },
  overline: {
    // 11px fixed — 최소 텍스트. uppercase 라벨 (mono scaffold).
    size: "0.6875rem", // 11px
    weight: "600",
    lineHeight: "1.5",
    tracking: "0.08em",
  },
} as const satisfies Record<TextVariants, {
  size: string;
  weight: string;
  lineHeight: string;
  tracking: string;
}>;

// ───── VARIANT_RESPONSIVE — viewport 별 field override ────────────────────
//
// VARIANT_BASE 가 mobile (base). 이 자리는 *override 가 필요한 variant 만*
// tablet / desktop 자리에 *바뀌는 field 만* 적음. CSS var 를 만들지 않고
// theme.css.ts 가 @media block 으로 직접 emit (variant class 안).
//
// breakpoint 이름은 tokens/breakpoints.ts 의 Breakpoint 와 동일 (mobile 은 base).

type TextFieldPartial = Partial<{
  size: string;
  weight: string;
  lineHeight: string;
  tracking: string;
}>;

// fixed-text tier (lead 16 · body 14 · caption 13 · overline 11) 는 viewport
// override 없음 — 현재 빈 자리. 향후 특정 variant 조정 필요 시 여기에 추가.
// (명시 타입 — 빈 객체라도 소비자의 Object.entries 가 올바른 value 타입을 받게.)
export const TEXT_VARIANT_RESPONSIVE: Partial<
  Record<TextVariants, Partial<Record<"tablet" | "desktop", TextFieldPartial>>>
> = {};

// ───── WEIGHT 축 — fontWeight (Text 의 weight prop) ───────────────────────
//
// variant 내장 weight 와 직교 — Text 의 `weight` prop 이 이 축에서 골라
// variant default 를 override. CSS font-weight 표준 숫자 (디자인 결정 아닌
// spec 값) 이지만 토큰화해 컴포넌트 hardcode 를 제거.

export const TEXT_WEIGHT = {
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
} as const;
export type TextWeight = keyof typeof TEXT_WEIGHT;

// ───── TRACKING 축 — chrome 라벨 letterSpacing ────────────────────────────
//
// variant 의 *컨텐츠 위계* tracking 과 직교. Badge · Kbd · Table header 같은
// *작은 chrome 라벨* 의 letterSpacing 자리 — overline size 를 쓰지만 overline
// 의 0.08em 보다 좁게 조이는 자리.

export const TEXT_TRACKING = {
  tight: "0.02em", // Badge · Kbd — 작은 inline 라벨
  wide: "0.06em", //  Table header — uppercase 표 헤더
} as const;
export type TextTracking = keyof typeof TEXT_TRACKING;

// ───── transform — overline 만 uppercase ──────────────────────────────────
// var 로 emit 하지 않고 emit 시 직접 적용.

export const TEXT_TRANSFORM: Partial<Record<TextVariants, string>> = {
  overline: "uppercase",
};

// ───── default fg per variant ─────────────────────────────────────────────
// caption/overline 은 muted (label·부연 자리). emit 시 .studio-ui-text-{variant}
// 의 color 속성으로 적용. 명시 override 는 .studio-ui-text-muted modifier 또는 inline.

export const TEXT_DEFAULT_FG: Record<TextVariants, "fg" | "fgMuted"> = {
  display: "fg",
  h1: "fg",
  h2: "fg",
  h3: "fg",
  h4: "fg",
  lead: "fg",
  body: "fg",
  caption: "fgMuted",
  overline: "fgMuted",
};

// ───── display font 적용 variant ──────────────────────────────────────────
// editorial 정체성 face (font.display = Bricolage 영문 + 한글 Pretendard) 를
// 받는 variant. **display 한 자리만** — 나머지(h1↓)는 body global 의
// font.sans (Pretendard) 상속. editorial face 는 페이지당 단 하나의 거대
// 순간으로 희소화한다 (h1·로고성 제목이 거대 Bricolage 로 떠 과해지는 문제
// 회피 + 최소 선택). text variant 와 font 는 직교 — variant 가 face 를
// 정하지 않는다 (display 만 예외 face).

export const TEXT_DISPLAY_FONT_VARIANTS = new Set<TextVariants>(["display"]);

// ───── mono font 적용 variant ────────────────────────────────────────────
// overline = chrome 라벨 자리 → mono uppercase tracking 으로 emit (Modern
// Editorial 시그니처: eyebrow · 사이드바 섹션 · meta · table header 가 한 결).
// font.mono 스택이 한·영 하이브리드 — 영문 chrome 은 JetBrains Mono, 한글은
// Pretendard fallback 으로 빠져 한·영 일관성을 보존한다 (mono 글리프 없는 한글
// tofu 회피). code · Kbd 의 직접 코드/키 라벨은 atom 차원에서 mono 적용 (별개).

export const TEXT_MONO_FONT_VARIANTS = new Set<TextVariants>(["overline"]);
