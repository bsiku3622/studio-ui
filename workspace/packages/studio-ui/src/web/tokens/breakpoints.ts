// Breakpoints — viewport parity 의 3 단 (mobile / tablet / desktop).
//
// 절대값: mobile < 768px · tablet 768~1279px · desktop ≥ 1280px.
// 학생 앱 + SaaS dashboard 의 실용 자리:
//   - iPad mini portrait (768) 이 tablet 시작점.
//   - iPad Pro 11 portrait (1024) 도 tablet 자리 (landscape 부터 desktop).
//   - 일반 노트북 (1280+) 이 desktop 진짜 자리.
//
// CSS 적용 — cascading min-width 메커니즘:
//   - mobile: no @media (base)
//   - tablet: @media (min-width: 768px)
//   - desktop: @media (min-width: 1280px)
// 단일 값은 모든 viewport 에 동시 적용 (base 클래스), 객체 값은 *적은 자리만 override*.

export const BREAKPOINTS = ["mobile", "tablet", "desktop"] as const;
export type Breakpoint = (typeof BREAKPOINTS)[number];

// mobile 은 base — min-width 없음. tablet · desktop 만 @media 진입점 보유.
export const BREAKPOINT_MIN_WIDTH: Record<Exclude<Breakpoint, "mobile">, string> = {
  tablet: "768px",
  desktop: "1280px",
};

// className prefix — mobile 은 빈 문자열 (base 클래스 자체).
export const BREAKPOINT_CLASS_PREFIX: Record<Breakpoint, string> = {
  mobile: "",
  tablet: "tablet-",
  desktop: "desktop-",
};

// Responsive value — 단일 T 또는 viewport 별 Partial 객체.
// 사용 예:
//   width="lg"                           // 모든 viewport = lg
//   width={{ mobile: "full" }}           // mobile = full, tablet/desktop = default (값 없음)
//   width={{ tablet: "lg" }}             // tablet+ = lg, mobile = default
//   width={{ mobile: "full", desktop: "lg" }}  // mobile = full, desktop+ = lg
export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

// ResponsiveValue 가 객체 형태인지 판별.
// 토큰 값은 항상 string (또는 boolean) — object 면 viewport 매핑.
export const isResponsiveObject = <T>(
  value: ResponsiveValue<T> | undefined,
): value is Partial<Record<Breakpoint, T>> =>
  typeof value === "object" && value !== null;

// ResponsiveValue 를 [breakpoint, value] 쌍으로 normalize.
// 단일 값은 [mobile, value] 한 쌍, 객체는 정의된 키만.
export const eachBreakpoint = <T>(
  value: ResponsiveValue<T> | undefined,
): Array<readonly [Breakpoint, T]> => {
  if (value === undefined) return [];
  if (!isResponsiveObject(value)) return [["mobile", value]];
  const out: Array<readonly [Breakpoint, T]> = [];
  for (const bp of BREAKPOINTS) {
    const v = value[bp];
    if (v !== undefined) out.push([bp, v]);
  }
  return out;
};
