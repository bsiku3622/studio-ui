// 빌드 타임 — 모든 globalStyle 이 정적 CSS 로 추출된다.
//
// core 의 theme.css.ts 는 medium-agnostic 토큰만 emit (Pass 1-8):
// 1. semantic / interaction / system / font (:root + [data-theme=dark])
// 2. accent slot OKLCH literal + primary alias (:root + [data-theme=dark])
// 3. surface (:root + [data-theme=dark])
// 4. status defaults (:root only)
// 5. accent / surface variant classes — .studio-ui-is-interactive 가 hover/active 게이트
// 6. status modifier
// 7. interaction — disabled/loading
// 8. body global (font-family · bg · fg) + reduced-motion
//
// medium-specific shape / text 패스는 packages/web/src/styles/theme.css.ts 가 emit.

import { globalStyle } from "@vanilla-extract/css";

// codegen 자리에서만 accent-slots 의 *값* 을 import 가능 (절대 규칙 5).
import { ACCENT_HUE, ACCENT_LIGHT_LC, ACCENT_DARK_LC } from "../tokens/accent-slots";

import {
  ACCENT_SLOTS,
  SURFACE_COLORS,
  StatusColorMap,
  accentColorProfile,
  fontTokens,
  interactionColorTokens,
  semanticColorTokens,
  surfaceColorProfile,
  surfaceColorSlots,
  systemColorAliases,
  systemColorTokens,
  type AccentColors,
  type ColorVariants,
} from "../tokens/colors";
import { PALETTE_COLORS } from "../tokens/palette";
import { walkValues, pathToCssVar } from "../tokens/helpers";

const ACCENT_VARIANTS: ColorVariants[] = ["solid", "tonal", "plain", "outline", "ghost"];
const SURFACE_VARIANTS: Exclude<ColorVariants, "tonal" | "plain">[] = ["solid", "outline", "ghost"];
const STATUSES = Object.keys(StatusColorMap) as Array<keyof typeof StatusColorMap>;

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 1 — semantic · interaction · system · font                           │
// │                                                                            │
// │ walker (walkValues + pathToCssVar) 가 VALUES 의 path 를 그대로 CSS var     │
// │ 이름으로 변환. mode 는 path 가 아니라 selector 가 결정 — light/dark VALUES │
// │ 각각을 :root / [data-theme=dark] 에 emit.                                 │
// ╰───────────────────────────────────────────────────────────────────────────╯

const buildSemanticInteractionVars = (mode: "light" | "dark"): Record<string, string> => {
  const out: Record<string, string> = {};
  walkValues(semanticColorTokens[mode], ["semantic"], (path, value) => {
    out[pathToCssVar(path)] = value;
  });
  walkValues(interactionColorTokens[mode], ["interaction"], (path, value) => {
    out[pathToCssVar(path)] = value;
  });
  return out;
};

const systemVars: Record<string, string> = {};
walkValues(systemColorTokens, ["system"], (path, value) => {
  systemVars[pathToCssVar(path)] = value;
});
// System aliases — borderFocus 등이 다른 var 를 가리키는 자리.
for (const [key, targetPath] of Object.entries(systemColorAliases) as Array<
  [string, readonly string[]]
>) {
  systemVars[pathToCssVar(["system", key])] = `var(${pathToCssVar(targetPath)})`;
}

const fontVars: Record<string, string> = {};
walkValues(fontTokens, ["font"], (path, value) => {
  fontVars[pathToCssVar(path)] = value;
});

globalStyle(":root", {
  vars: { ...buildSemanticInteractionVars("light"), ...systemVars, ...fontVars },
});
globalStyle("[data-theme=dark]", {
  vars: buildSemanticInteractionVars("dark"),
});

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 2 — accent slot OKLCH literal (cream hand-tuned)                     │
// ╰───────────────────────────────────────────────────────────────────────────╯

const buildAccentSlotVars = (mode: "light" | "dark"): Record<string, string> => {
  const out: Record<string, string> = {};
  const lcMap = mode === "light" ? ACCENT_LIGHT_LC : ACCENT_DARK_LC;
  for (const color of PALETTE_COLORS) {
    const lc = lcMap[color];
    const H = ACCENT_HUE[color];
    ACCENT_SLOTS.forEach((slot, i) => {
      const entry = lc[i];
      if (!entry) return;
      const [L, C] = entry;
      out[`--studio-ui-accent-${color}-${slot}`] = `oklch(${L} ${C} ${H})`;
    });
    out[`--studio-ui-accent-${color}-canvas`] = `var(--studio-ui-semantic-bg)`;
  }
  return out;
};

// primary alias 는 mode 무관 — Provider 가 런타임에 override. :root 단일 emit.
const buildPrimaryAliasVars = (): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const slot of ACCENT_SLOTS) {
    out[`--studio-ui-accent-primary-${slot}`] = `var(--studio-ui-accent-terracotta-${slot})`;
  }
  out[`--studio-ui-accent-primary-canvas`] = `var(--studio-ui-semantic-bg)`;
  return out;
};

globalStyle(":root", { vars: { ...buildAccentSlotVars("light"), ...buildPrimaryAliasVars() } });
globalStyle("[data-theme=dark]", { vars: buildAccentSlotVars("dark") });

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 3 — surface                                                           │
// ╰───────────────────────────────────────────────────────────────────────────╯

const buildSurfaceVars = (mode: "light" | "dark"): Record<string, string> => {
  const out: Record<string, string> = {};
  walkValues(surfaceColorSlots[mode], ["surface"], (path, value) => {
    out[pathToCssVar(path)] = value;
  });
  return out;
};

globalStyle(":root", { vars: buildSurfaceVars("light") });
globalStyle("[data-theme=dark]", { vars: buildSurfaceVars("dark") });

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 4 — status defaults (:root only)                                     │
// ╰───────────────────────────────────────────────────────────────────────────╯

const statusDefaultVars: Record<string, string> = {};
for (const status of STATUSES) {
  const color = StatusColorMap[status];
  for (const slot of ACCENT_SLOTS) {
    statusDefaultVars[`--studio-ui-status-${status}-${slot}`] =
      `var(--studio-ui-accent-${color}-${slot})`;
  }
  // canvas — solid variant 의 fg 자리 (semantic bg 색). accent 와 동일 구조.
  statusDefaultVars[`--studio-ui-status-${status}-canvas`] =
    `var(--studio-ui-accent-${color}-canvas)`;
}
globalStyle(":root", { vars: statusDefaultVars });

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 5 — accent · surface variant classes                                 │
// ╰───────────────────────────────────────────────────────────────────────────╯

const allAccentColors: AccentColors[] = [...PALETTE_COLORS, "primary"];

const fillAccent = (template: string, color: AccentColors): string =>
  template.replace(/\{color\}/g, color);

for (const color of allAccentColors) {
  for (const variant of ACCENT_VARIANTS) {
    const profile = accentColorProfile[variant];
    const className = `.studio-ui-accent-${color}-${variant}`;
    globalStyle(className, {
      backgroundColor: fillAccent(profile.bg, color),
      color: fillAccent(profile.fg, color),
      borderColor: fillAccent(profile.border, color),
      borderWidth: "var(--studio-ui-shape-border-width)",
      borderStyle: "solid",
    });
    globalStyle(`.studio-ui-is-interactive${className}:hover`, {
      backgroundColor: fillAccent(profile.bgHover, color),
    });
    globalStyle(`.studio-ui-is-interactive${className}:active`, {
      backgroundColor: fillAccent(profile.bgActive, color),
    });
  }
}

const fillSurface = (template: string, level: (typeof SURFACE_COLORS)[number]): string =>
  template.replace(/\{level\}/g, level);

for (const level of SURFACE_COLORS) {
  for (const variant of SURFACE_VARIANTS) {
    const profile = surfaceColorProfile[variant];
    const className = `.studio-ui-surface-${level}-${variant}`;
    globalStyle(className, {
      backgroundColor: fillSurface(profile.bg, level),
      color: profile.fg,
      borderColor: profile.border,
      borderWidth: "var(--studio-ui-shape-border-width)",
      borderStyle: "solid",
    });
    // Surface overlay 모델 — base bg 위에 linear-gradient layer 로 overlay color 를 깐다.
    // boxShadow inset 999px 같은 magic 없음. background-color 는 그대로 유지되고
    // background-image 가 위 layer 로 합성됨 (CSS spec 의 painting order 기본).
    globalStyle(`.studio-ui-is-interactive${className}:hover`, {
      backgroundImage: `linear-gradient(${profile.bgHover}, ${profile.bgHover})`,
    });
    globalStyle(`.studio-ui-is-interactive${className}:active`, {
      backgroundImage: `linear-gradient(${profile.bgActive}, ${profile.bgActive})`,
    });
  }
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 5b — status × variant classes                                         │
// │                                                                            │
// │ accent variant 와 평행. {color} 자리에 status name (error 등) 사용,        │
// │ var prefix 만 `--studio-ui-accent-` → `--studio-ui-status-` 로 swap.       │
// │ → Provider 의 statusColors override 가 *전 시스템에* 작용.                 │
// ╰───────────────────────────────────────────────────────────────────────────╯

const fillStatus = (template: string, status: (typeof STATUSES)[number]): string =>
  template
    .replace(/\{color\}/g, status)
    .replace(/--studio-ui-accent-/g, "--studio-ui-status-");

for (const status of STATUSES) {
  for (const variant of ACCENT_VARIANTS) {
    const profile = accentColorProfile[variant];
    const className = `.studio-ui-color-status-${status}-${variant}`;
    globalStyle(className, {
      backgroundColor: fillStatus(profile.bg, status),
      color: fillStatus(profile.fg, status),
      borderColor: fillStatus(profile.border, status),
      borderWidth: "var(--studio-ui-shape-border-width)",
      borderStyle: "solid",
    });
    globalStyle(`.studio-ui-is-interactive${className}:hover`, {
      backgroundColor: fillStatus(profile.bgHover, status),
    });
    globalStyle(`.studio-ui-is-interactive${className}:active`, {
      backgroundColor: fillStatus(profile.bgActive, status),
    });
  }
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 6 — status modifier                                                  │
// ╰───────────────────────────────────────────────────────────────────────────╯

// Status modifier — non-focus: border color + fg color 변경. border-width 유지 (1px).
// Focus: outline 색을 status 색으로 *var override*. outline width 는 Field 의 focus 규칙과
// 동일하게 유지 (focusRingWidth). border 두께도 그대로 (1px).
// → 모든 focus 가 같은 두께의 outline 으로 통일. status 는 *색* 만 다름.
for (const status of STATUSES) {
  const className = `.studio-ui-status-${status}`;
  globalStyle(className, {
    borderColor: `var(--studio-ui-status-${status}-400)`,
    color: `var(--studio-ui-status-${status}-700)`,
  });
  globalStyle(`${className}:focus-visible`, {
    vars: {
      "--studio-ui-system-border-focus": `var(--studio-ui-status-${status}-500)`,
    },
  });
}

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 7 — interaction (disabled · loading)                                 │
// ╰───────────────────────────────────────────────────────────────────────────╯

globalStyle(".studio-ui-interaction-disabled, .studio-ui-interaction-loading", {
  opacity: "var(--studio-ui-system-disabled-opacity)",
  pointerEvents: "none",
});

// ╭───────────────────────────────────────────────────────────────────────────╮
// │ Pass 8 — body global (font · warm bg) + reduced motion                    │
// ╰───────────────────────────────────────────────────────────────────────────╯

// html font-size 강제 *안 함* — browser default (보통 16px) 유지. 모든 token rem 값이
// 이를 기준으로 작동. 사용자가 browser/OS 폰트 크기 키우면 그대로 비례 확대 (접근성 보존).
globalStyle("html, body", {
  margin: 0,
  padding: 0,
  fontFamily: "var(--studio-ui-font-sans)",
  lineHeight: 1.5,
  // cap-height normalization — Bricolage 의 영문 cap-height 가 Pretendard 의 0.72em
  // 기준으로 scale 되어 display ↔ body 위계가 visual 로도 일치한다. 한·영 visual
  // height 의 본질적 mismatch 는 size-adjust + unicode-range 로 추후 해결.
  fontSizeAdjust: "cap-height 0.72",
  background: "var(--studio-ui-semantic-bg)",
  color: "var(--studio-ui-semantic-fg)",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
});

// h1-h6 reset — browser default margin / font-size 제거. text variant 클래스가 모든 스타일 책임.
globalStyle("h1, h2, h3, h4, h5, h6", {
  margin: 0,
  fontSize: "inherit",
  fontWeight: "inherit",
});

// p reset — body global flow.
globalStyle("p", { margin: 0 });

globalStyle("*, *::before, *::after", { boxSizing: "border-box" });

// reduced motion — Pass 8 의 일부.
globalStyle("*, *::before, *::after", {
  "@media": {
    "(prefers-reduced-motion: reduce)": {
      transitionDuration: "0.01ms !important",
      animationDuration: "0.01ms !important",
    },
  },
});
