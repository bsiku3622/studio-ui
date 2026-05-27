import { globalStyle, styleVariants } from "@vanilla-extract/css";

import { tokens } from "../tokens";

// bg effect — modern decorative bg layer. *변형* 이 아니라 *위에 깔리는 효과*.
// glass · noise · aurora 세 자리. 각 효과는 자기 정체성이 다르다:
//   glass  — backdrop-filter blur. 면 자체가 *투명* 한 자리 (overlay/modal/floating panel).
//            color prop 의 bg 와 겹치므로 변경: glass 가 면색 owner.
//   noise  — SVG film grain pattern overlay. 어떤 color/variant 위에도 깔린다 (살아있는 느낌).
//   aurora — 두 accent (primary · sage) radial gradient blob. hero / marketing 자리.
//
// texture (점·격자·괘선) 와 직교 — texture 는 *반복 패턴*, bg effect 는 *합성 효과*.

// SVG noise — 1.5 turbulence + opacity 0.5. base64 inline 으로 외부 의존성 0.
const noiseUrl =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>";

const primary500 = tokens.color.accent.primary.s500;
const sage500 = tokens.color.accent.sage.s500;

export const bgEffectVariant = styleVariants({
  glass: {
    // overlay/modal/floating panel — 뒤 배경이 blur 되어 보임.
    // glass 가 자기 면색의 owner — color prop 의 불투명 bg 를 덮어쓰고
    // surface.elevated 의 반투명(65%) 으로 깔린다. backdrop-filter 가 의미를 가지려면
    // 면이 *반투명* 이어야 한다 (불투명 면 위에선 blur 가 안 보임).
    background: `color-mix(in oklch, ${tokens.color.surface.elevated} 40%, transparent)`,
    backdropFilter: "blur(18px) saturate(180%)",
    WebkitBackdropFilter: "blur(18px) saturate(180%)",
    "@supports": {
      "not (backdrop-filter: blur(0))": {
        // fallback: blur 미지원 브라우저는 단순 반투명 면 (75% 로 더 채워)
        background: `color-mix(in oklch, ${tokens.color.surface.elevated} 75%, transparent)`,
      },
    },
  },
  noise: {
    // film grain overlay — 어떤 surface 위에도 살짝 깔린다. 모더니즘.
    position: "relative",
    isolation: "isolate",
    "::after": {
      content: "''",
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      backgroundImage: `url("${noiseUrl}")`,
      backgroundSize: "200px 200px",
      opacity: 0.06,
      mixBlendMode: "overlay",
    },
  },
  aurora: {
    // primary 와 sage 의 radial blob 안개. hero · marketing 한 자리.
    backgroundImage: [
      `radial-gradient(ellipse 720px 480px at 8% 6%, color-mix(in oklch, ${primary500} 14%, transparent) 0%, transparent 70%)`,
      `radial-gradient(ellipse 680px 520px at 96% 12%, color-mix(in oklch, ${sage500} 10%, transparent) 0%, transparent 70%)`,
    ].join(", "),
  },
});

// 면색 owner — glass 가 다른 chrome (PageFrame header, Card 등) 의 background 를
// 덮어써야 한다 (반투명 + blur 의미). 같은 specificity 의 cascade 충돌을 피하려고
// 자기 클래스를 두 번 셀렉터로 묶어 (0,2,0) 으로 올린다.
globalStyle(`.${bgEffectVariant.glass}.${bgEffectVariant.glass}`, {
  background: `color-mix(in oklch, ${tokens.color.surface.elevated} 40%, transparent)`,
});

export const BG_EFFECTS = ["glass", "noise", "aurora"] as const;
export type BgEffect = (typeof BG_EFFECTS)[number];
