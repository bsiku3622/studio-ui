// Scroll reveal — CSS scroll-timeline 으로 viewport 진입 시 fade-up.
// editorial 어휘: 미세한 변위 (0.75rem) + decelerate easing, 600ms.
// 자식 stagger 80ms 로 차례 등장 (numbered list 의 의도된 순서).
//
// CSS animation-timeline: view() 의 modern 브라우저 spec.
// Safari 26+ · Chrome 115+. 미지원 브라우저는 graceful — 정적 표시 (애니메이션 없음).
//
// reduced-motion 사용자는 즉시 visible — 시스템 차원 a11y 보존.

import { globalStyle, keyframes } from "@vanilla-extract/css";

import { motionTokens } from "../../core";

const offset = motionTokens.scroll.offset!;
const duration = motionTokens.scroll.duration;
const easing = motionTokens.scroll.easing;
const stagger = motionTokens.scroll.stagger!;

const fadeUp = keyframes({
  from: {
    opacity: 0,
    transform: `translateY(${offset})`,
  },
  to: {
    opacity: 1,
    transform: "translateY(0)",
  },
});

// .studio-ui-scroll-reveal — 한 요소가 viewport 에 진입할 때 fade-up.
// animation-timeline: view() — 자기 요소 기준 viewport intersection 추적.
// 미지원 브라우저 + fullPage 캡처 + JS 비활성 환경에서는 *opacity 1 정적 표시* 가
// fallback. animation 의 from-state (opacity 0) 가 적용되지 않게 starting-style 으로
// 모는 게 아니라 default 가 visible 인 상태에서 animation 이 위에 덧씌우게 한다.
globalStyle(".studio-ui-scroll-reveal", {
  opacity: 1,
  animation: `${fadeUp} ${duration} ${easing} forwards`,
  animationTimeline: "view()",
  animationRange: "entry 0% cover 40%",
});

// .studio-ui-scroll-stagger 의 자식 — n 번째 자식이 (n × stagger) 만큼 delay.
// CSS scroll-timeline 은 animation-delay 와 호환 (Chrome 115+ 확정).
// 1~10 자식까지 명시. 그 이상은 시각적 차이 무의미해 명시 안 함.
for (let i = 1; i <= 10; i++) {
  globalStyle(`.studio-ui-scroll-stagger > :nth-child(${i})`, {
    opacity: 1,
    animation: `${fadeUp} ${duration} ${easing} forwards`,
    animationTimeline: "view()",
    animationRange: "entry 0% cover 40%",
    animationDelay: `calc(${stagger} * ${i - 1})`,
  });
}

// Reduced-motion — fade/translate 비활성. 즉시 visible.
globalStyle(".studio-ui-scroll-reveal, .studio-ui-scroll-stagger > *", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      opacity: 1,
      transform: "none",
      animation: "none",
    },
  },
});
