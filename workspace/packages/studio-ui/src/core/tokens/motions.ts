// Motion tokens — Primitive (duration · easing) + Semantic (motion.*).
// 다른 시스템과 달리 CSS var 로 emit 하지 않는다 — 컴포넌트 정적 CSS 에 직접 인라인.
// 자세한 결정 이유는 docs/foundations/motion.md.

export type MotionDurations = "instant" | "fast" | "base" | "moderate" | "slow";
export type MotionEasings = "standard" | "decelerate" | "accelerate";

export const motionDurationTokens: Record<MotionDurations, string> = {
  instant: "0ms",
  fast: "80ms",
  base: "160ms",
  moderate: "240ms",
  slow: "360ms",
};

export const motionEasingTokens: Record<MotionEasings, string> = {
  standard: "cubic-bezier(0.4, 0, 0.2, 1)",
  decelerate: "cubic-bezier(0, 0, 0.2, 1)",
  accelerate: "cubic-bezier(0.4, 0, 1, 1)",
};

// Loop durations — 무한 반복 애니메이션 (spinner 회전 · skeleton pulse) 의 1 주기.
// transition duration (instant~slow) 과 별도 축 — transition 은 *상태 전이* 시간,
// loop 는 *반복 주기*. 두 축을 합치면 360ms 상한이 루프 주기를 막는다.
export type MotionLoopDurations = "spin" | "pulse";
export const motionLoopDurationTokens: Record<MotionLoopDurations, string> = {
  spin: "900ms", //  Spinner 회전 1 바퀴
  pulse: "1400ms", // Skeleton pulse 1 주기
};

export type MotionRoles = "hover" | "focus" | "press" | "state" | "enter" | "exit" | "scroll";
// offset · scale — enter/press/scroll 모션의 transform 변위·축소. keyframe 이 직접 인라인.
// duration/easing 만 있는 role 도 있어 두 필드는 optional.
// stagger — scroll role 의 자식 간 시작 시간 차 (numbered list 의 차례 등장).
export type MotionToken = {
  duration: string;
  easing: string;
  offset?: string;
  scale?: string;
  stagger?: string;
};

export const motionTokens = {
  hover: { duration: motionDurationTokens.fast, easing: motionEasingTokens.standard },
  focus: { duration: motionDurationTokens.fast, easing: motionEasingTokens.standard },
  // press offset — active 시 눌림 변위 (Button :active 등).
  press: { duration: motionDurationTokens.instant, easing: motionEasingTokens.standard, offset: "1px" },
  state: { duration: motionDurationTokens.base, easing: motionEasingTokens.standard },
  // enter offset/scale — 등장 시작점 (translateY 변위 + scale 축소). 방향(부호)은 keyframe 이 결정.
  enter: {
    duration: motionDurationTokens.moderate,
    easing: motionEasingTokens.decelerate,
    offset: "0.5rem",
    scale: "0.98",
  },
  exit: { duration: motionDurationTokens.moderate, easing: motionEasingTokens.accelerate },
  // scroll — CSS scroll-timeline 으로 viewport 진입 시 reveal. editorial 답게 미세하고 차분.
  // offset: 시작 시 translateY (양수 → 위로 이동). stagger: 자식 사이 시간차.
  scroll: {
    duration: "600ms",
    easing: motionEasingTokens.decelerate,
    offset: "0.75rem",
    stagger: "80ms",
  },
} satisfies Record<MotionRoles, MotionToken>;
