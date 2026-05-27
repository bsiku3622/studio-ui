// Color · Font reference objects — core 가 emit 한 CSS var 의 TS wrapper.
//
// 컴포넌트가 raw "var(...)" 안 쓰고 tokens.color.X.Y · tokens.font.X 로 참조.
// VALUES (colors.ts) 의 *구조* 만 walker 가 읽어 var ref tree 자동 생성.
// path = CSS var 이름. mode 는 selector 가 결정 (path 아님) — 그래서 light/dark 중
// 한 mode 만 넘기면 충분 (둘 다 같은 key 집합).
//
// 절대 규칙 5 — 이 파일은 palette / accent-slots 의 *값* 을 import 안 함.

import {
  semanticColorTokens,
  surfaceColorSlots,
  interactionColorTokens,
  systemColorTokens,
  systemColorAliases,
  fontTokens,
  type AccentColors,
} from "./colors";
import { PALETTE_COLORS } from "./palette";
import { buildVarTree } from "./helpers";

// ───── flat / mode-aware 자리 — walker 적용 ──────────────────────────────────

const semantic = buildVarTree(semanticColorTokens.light, ["semantic"]);
const surface = buildVarTree(surfaceColorSlots.light, ["surface"]);
const interaction = buildVarTree(interactionColorTokens.light, ["interaction"]);

// systemColorTokens 와 systemColorAliases 를 합쳐 system 트리 키 집합 구성.
// 값은 무시 — buildVarTree 는 키 path 만 사용.
const systemAliasKeys = Object.fromEntries(
  Object.keys(systemColorAliases).map((k) => [k, ""]),
) as Record<string, string>;
const system = buildVarTree(
  { ...systemColorTokens, ...systemAliasKeys } as Record<string, string>,
  ["system"],
);

// ───── Accent · Status — color × slot loop ─────────────────────────────────
// OKLCH 값이 build 타임에 합성되므로 walker 가 적용 안 됨. 단순 var() 참조만 생성.

const ACCENT_COLORS = [...PALETTE_COLORS, "primary"] as const satisfies readonly AccentColors[];
export type AccentColorKey = AccentColors;

// s 접두 — TS object key 가 숫자-only 보다 identifier-shape 가 자연스러워서.
//   tokens.color.accent.X.s500  vs  tokens.color.accent.X["500"]
const ACCENT_SLOTS_REF = ["s100", "s200", "s300", "s400", "s500", "s600", "s700", "canvas"] as const;
export type AccentSlotKey = (typeof ACCENT_SLOTS_REF)[number];

// status 는 canvas 슬롯 없음 (theme.css.ts 가 emit 하지 않음).
const STATUS_SLOTS_REF = ["s100", "s200", "s300", "s400", "s500", "s600", "s700"] as const;
export type StatusSlotKey = (typeof STATUS_SLOTS_REF)[number];

const STATUS_TYPES = ["error", "warning", "success", "info"] as const;
export type StatusKey = (typeof STATUS_TYPES)[number];

// s500 → 500. canvas → canvas. (TS 의 s 접두 제거 — CSS var 이름은 숫자)
const slotSuffix = (slot: AccentSlotKey): string =>
  slot === "canvas" ? "canvas" : slot.slice(1);

const buildAccent = (color: AccentColorKey): Record<AccentSlotKey, string> => {
  const out = {} as Record<AccentSlotKey, string>;
  for (const slot of ACCENT_SLOTS_REF) {
    out[slot] = `var(--studio-ui-accent-${color}-${slotSuffix(slot)})`;
  }
  return out;
};

const buildStatus = (status: StatusKey): Record<StatusSlotKey, string> => {
  const out = {} as Record<StatusSlotKey, string>;
  for (const slot of STATUS_SLOTS_REF) {
    out[slot] = `var(--studio-ui-status-${status}-${slot.slice(1)})`;
  }
  return out;
};

const accentTree = Object.fromEntries(
  ACCENT_COLORS.map((c) => [c, buildAccent(c)]),
) as Record<AccentColorKey, Record<AccentSlotKey, string>>;

const statusTree = Object.fromEntries(
  STATUS_TYPES.map((s) => [s, buildStatus(s)]),
) as Record<StatusKey, Record<StatusSlotKey, string>>;

// ───── Public ──────────────────────────────────────────────────────────────

export const colorTokens = {
  semantic,
  surface,
  interaction,
  system,
  accent: accentTree,
  status: statusTree,
} as const;

// Font 는 색이 아닌 별도 카테고리 (tokens.font.X — 최상위). 같은 helper 로 derive.
export const fontTokensRef = buildVarTree(fontTokens, ["font"]);
