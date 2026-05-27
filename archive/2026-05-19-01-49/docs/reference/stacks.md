# Stack 결정

이 문서는 도구 stack 의 결정을 정리한다. 각 도구가 왜 골라졌는지, 어떤 시스템 약속을 기계적으로 강제 하는지를 추적한다.

---

## 0. 시스템이 도구에게 요구하는 것

여섯 가지가 stack 선택을 결정한다.

1. **Motion 토큰의 빌드 타임 인라인** — [Motion System § 6](../systems/motion.md). atom 정적 CSS의 `motionTokens.{role}.duration / easing` 이 빌드 시 ms · cubic-bezier 문자열로 박혀야 한다. 런타임 JS 번들에 motion 객체가 들어가지 않는다. 이 하나가 도구 선택의 절반을 결정한다.

2. **Single source of truth (TS)** — [Theory § 10](../theory.md) 절대 규칙 1, 2. 모든 색·크기·시간 값이 TS 상수로만 정의되고, 다른 곳 (CSS hex, inline style, Tailwind utility) 에서 값을 따로 갖지 않는다.

3. **Pure resolver 함수** — [Spec § 6](./spec.md). 컴포넌트가 호출하는 resolver 5 종은 props → className의 순수 함수다. React state도, context도, side effect도 아니다.

4. **codegen 단계의 분리** — [Spec § 5](./spec.md). `core/styles/theme.css.ts` (8 pass) + `web/styles/theme.css.ts` (5 pass) + `atoms/*.css.ts` 가 빌드 시 정적 CSS로 추출된다. 일반 번들러 파이프라인 밖 의 단계다.

5. **Import 격리 — Palette 모듈** — `palette.ts` 와 `accent-slots.ts` 의 값은 codegen만 import할 수 있다. resolver, provider, 컴포넌트가 import하면 빌드가 fail한다. 린터의 일이다.

6. **medium-agnostic vs medium-specific 분리** — [Theory § 3](../theory.md). Color, Motion, System, Font는 medium 무관 (`@studio-ui/core`) 이고, Shape는 medium 의존 (`@studio-ui/web`) 이다. 미래에 PPT/projector 패키지가 추가될 때 core의 부분만 가져오고 자기 shape를 갖도록 한다. 모노레포 도구 (pnpm workspace) 가 이 분리를 표현한다.

이 여섯 요구를 만족시키는 도구 조합이 stack이다.

> **추가 요구 — 최소 선택 원칙**: 사용자가 한 컴포넌트에 대해 결정해야 하는 prop을 의미 차원 (`color`, `size`, `variant`, `status`) 으로 좁히고, 형태값 (shadow, padding, radius, fontSize) 은 시스템이 일괄 결정한다. 도구 차원에서는 컴포넌트 작성자가 토큰 값을 손으로 옮겨 적을 여지 자체를 없애는 것 으로 표현된다. vanilla-extract의 정적 평가 + `tokens` 객체 (`tokens.X.Y.Z`) 가 raw `var(...)` 작성을 차단한다.

---

## 1. CSS-in-TS — `vanilla-extract`

가장 핵심이다. 이 하나가 잘못되면 시스템 전체가 다시 짜져야 한다.

### 풀어야 할 문제

컴포넌트의 정적 CSS를 어떻게 만들 것인가. 세 가지 길이 있다.

**길 A — 진짜 CSS 파일**:

```css
.btn { transition: 160ms cubic-bezier(0.4, 0, 0.2, 1); }
```

TS 상수 `motionTokens.state.duration` 의 값이 손으로 `.css` 파일에 옮겨 적힌다. SSOT가 깨진다.

**길 B — 런타임 CSS-in-JS** (Emotion / styled-components):

```tsx
const Button = styled.button`transition: ${motionTokens.state.duration} ${motionTokens.state.easing};`
```

값은 TS에서 오니 SSOT는 통과한다. 그런데 런타임에 JS가 styles를 생성한다. `motionTokens` 객체가 JS 번들에 통째로 들어간다. [Motion System § 6](../systems/motion.md) 의 "motion만 예외 — 빌드 시 정적 CSS에 인라인" 약속이 깨진다.

**길 C — 빌드 타임 CSS-in-TS (`vanilla-extract`)**:

```ts
// Button.css.ts
import { style } from "@vanilla-extract/css";
import { motionTokens } from "@studio-ui/core";

export const buttonRoot = style({
  transition: `background-color ${motionTokens.state.duration} ${motionTokens.state.easing}`,
});
```

컴파일러 가 `.css.ts` 파일을 읽어 `motionTokens.state.duration` 을 정적으로 평가하고, 결과를 진짜 `.css` 파일로 떨어뜨린다.

```css
/* 빌드 산출물 */
.button-root_abc123 { transition: background-color 160ms cubic-bezier(0.4, 0, 0.2, 1); }
```

런타임 JS에는 `button-root_abc123` 이라는 문자열 한 개 만 남는다. `motionTokens` 객체는 dead-code-eliminate된다. spec.md가 묘사한 그림이 정확히 이것이다.

### 다른 후보

**Tailwind CSS** — 인기 있고 강력하다. 그러나 유틸리티 클래스 라이브러리 이지 결정적 토큰 시스템 이 아니다. 4-variant ColorProfile 같은 것은 utility-first 모델로 표현하기 어색하다. motion 토큰을 className으로 표현할 수 없다. 시스템의 결정 을 컴포넌트 작성자 손 으로 매번 옮겨 적게 된다. 절대 규칙을 약하게 강제한다.

**Stylex (Meta)** — 같은 빌드 타임 CSS-in-TS다. 더 새것이고 Meta가 만들었다. 그러나 ecosystem이 작고 vite 통합이 vanilla-extract만큼 단단하지 않다.

**Panda CSS** — Chakra 팀의 새 도구다. recipe 패턴이 ColorProfile과 닮았다. 진지한 후보다. 하지만 마법이 많아 (atomic 자동 추출) emit 순서를 흐릴 위험이 있다. 우리 시스템은 명시적 emit 순서 가 cascade 기반이라 위험하다.

**CSS Modules + 손 codegen** — 가능하지만 vanilla-extract가 이미 잘 푸는 문제를 다시 푸는 일이다.

### 결론

**vanilla-extract** — 빌드 타임 평가 + TS 타입 안전성 + 정적 CSS 출력의 세 조건을 깔끔하게 만족하는 유일한 안정적 후보다.

---

## 2. 번들러 — `Vite`

vanilla-extract가 정해지면 거의 자동이다.

### Vite가 하는 두 역할

**개발 시** (`pnpm dev`):
- ESM-native dev server, instant cold start
- HMR — `.css.ts` 저장 시 페이지 새로고침 없이 스타일 갱신
- `@vanilla-extract/vite-plugin` 이 `.css.ts` 를 런타임에 평가 해 dev 환경에서 정적 CSS처럼 작동
- 사이트 앱 (`app/`) 이 여기서 작동

**배포 시** (`pnpm build`):
- Production build = Rollup. 같은 config의 `vite build` 가 라이브러리 ESM을 떨어뜨린다.
- vanilla-extract plugin이 `.css.ts` 를 진짜 `.css` 파일로 컴파일 + dead-code-elimination한다.
- code-splitting / tree-shaking이 자동이다.

### 두 패키지의 dual build

```
workspace/
├── packages/core/  → vite build (lib mode) → dist/{index.js, style.css}
└── packages/web/   → vite build (lib mode) → dist/{index.js, style.css}
```

각 패키지의 `vite.config.ts` 가 lib mode 진입점 (`src/index.ts`) 만 지정한다. `app` 은 별도 vite project다. `pnpm dev` 가 `--filter @studio-ui/app dev` 로 dispatch한다.

### 결론

**Vite** — 같은 도구가 dev playground, 라이브러리 빌드, demo 사이트 셋을 모두 다루는 유일한 경량 후보다.

---

## 3. 테스트 — `vitest`

vitest는 **Vite의 자식** 이다. Vite의 transform 파이프라인을 그대로 재사용한다. `.css.ts` 파일이 테스트 환경에서도 자동으로 처리된다.

### 테스트 대상 ([Spec § 10](./spec.md))

- **codegen 결정성** — `theme.css.ts` 출력 snapshot을 잠근다. accent slot 값 변경 시에만 갱신한다.
- **Resolver 순수성** — 같은 props에 대해 같은 className. property test (fast-check) N 회 입력 × 2 회 호출.
- **Provider 부수효과** — `@testing-library/react` 로 mount 후 root attribute와 `documentElement.style` 을 검증한다.
- **CSS var 이름 정합성** — 모든 var가 namespace 정규식에 매칭되는지.
- **`tokens` 객체와 globals.css의 path 일치** — 같은 path 배열이 양쪽에서 같은 이름을 만드는지.

### 결론

**vitest** — Vite를 쓰면 자동으로 따라온다. 별도 결정이 아니다.

---

## 4. 린터 — `ESLint + typescript-eslint`

스택의 마지막 근육 이다. 절대 규칙 5 (Palette · accent-slots 격리) 를 기계적으로 강제 한다.

### 풀어야 할 문제

[Spec § 8.2](./spec.md) import 표는 다음과 같이 정해져 있다.

> palette · accent-slots는 codegen에서만 값으로 import 가능하다. resolver · provider · 컴포넌트는 값을 import하면 빌드가 fail한다.

TS 컴파일러로는 못 잡는다. 어느 모듈이 어느 모듈을 import할 수 있는가 는 린터의 일이다.

### `no-restricted-imports` — 패키지 + 내부 우회 차단

```js
// workspace/eslint.config.js
{
  files: [
    "packages/core/src/resolvers/**/*.{ts,tsx}",
    "packages/web/src/**/*.{ts,tsx}",
    "apps/*/src/**/*.{ts,tsx}",
  ],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [
        {
          group: ["**/tokens/palette", "@studio-ui/core/tokens/palette"],
          importNames: ["palette"],
          message: "palette의 값은 core의 styles/theme.css.ts에서만 import 가능하다 (절대 규칙 5).",
        },
        {
          group: ["**/tokens/accent-slots", "@studio-ui/core/tokens/accent-slots"],
          message: "accent slot의 값은 빌드 타임 전용이다. core의 styles/theme.css.ts에서만.",
        },
        // oklch-curve 패턴은 코드에 oklch-curve 모듈이 없으므로 현재는 노이즈. 미래 호환을 위해 보존 가능.
      ],
    }],
  },
}
```

PR review가 매번 잡지 않아도 위반이 자동 차단된다.

### 패키지 차원의 1 차 차단

eslint가 내부 우회 를 차단하는 동안, 패키지 인터페이스 자체 도 1 차 차단을 한다.

- `@studio-ui/core` 의 `index.ts` 가 `palette` 와 `accent-slots` 의 값을 export하지 않는다.
- exports map에 `./tokens/palette` 같은 subpath가 없다. `import { palette } from "@studio-ui/core/tokens/palette"` 도 차단된다.

이중 안전망이다. 패키지 인터페이스가 1차, eslint가 2차다.

### 결론

**ESLint + typescript-eslint** — 검증된 도구다. 정밀한 룰 표현이 가능하다.

---

## 5. React 19

특별한 이야기는 없다. React-기반 컴포넌트 라이브러리이고, React 19가 현재다.

주의할 점 한 가지는, Studio UI 컴포넌트가 내부적으로 React 신기능 (Server Components, Suspense, useTransition) 을 쓰지 않는다는 것 이다. resolver는 순수 함수, Provider는 effect 두 개다. `peerDependencies: { react: ">=18" }` 로 18.x도 받는다. 19를 기준으로 하되 18 호환을 유지한다.

---

## 6. 패키지 매니저 — `pnpm 11`

### 두 역할

- **monorepo workspace 안정성** — pnpm이 압도적이다.
- **install 속도** — bun > pnpm > npm > yarn 순이다.
- **npm publish workflow** — pnpm + npm으로 검증된다.

### 모노레포 구조

```jsonc
// workspace/package.json (workspace root)
{
  "name": "studio-ui-monorepo",
  "private": true,
  "type": "module",
  "scripts": {
    "dev":       "pnpm --filter @studio-ui/app dev",
    "build":     "pnpm --filter @studio-ui/core build && pnpm --filter @studio-ui/web build",
    "typecheck": "pnpm -r typecheck",
    "lint":      "eslint packages apps --max-warnings 0",
    "test":      "pnpm -r test"
  },
  "packageManager": "pnpm@11.0.9",
  "pnpm": {
    "onlyBuiltDependencies": ["esbuild", "@swc/core", "msw"]
  }
}
```

```yaml
# workspace/pnpm-workspace.yaml
packages:
  - "packages/*"
  - "apps/*"
allowBuilds:
  esbuild: true
```

build script가 순차인 이유는, `web` 이 `core` 의 dist 산출을 import하기 때문이다 (`@studio-ui/core` workspace dep). core가 먼저 빌드되어야 web 빌드 시 type과 runtime resolve가 가능하다.

### pnpm 11의 build script 차단 처리

pnpm 11은 dependency의 build script (postinstall) 를 자동 차단한다. 두 곳에서 해결한다.

1. workspace root `package.json` 의 `pnpm.onlyBuiltDependencies` — 현재 `["esbuild"]` 다. `esbuild` 는 binary fetch가 필요하다.
2. `pnpm-workspace.yaml` 의 `allowBuilds` — 같은 목록이다.

새 dep가 build script를 요구하면 처음에 차단되며, `pnpm approve-builds` 인터랙티브 또는 위 목록 추가로 해결한다.

### 결론

**pnpm 11** — workspace 안정성과 esbuild build approve 처리.

---

## 7. TypeScript

`strict: true`, `noUncheckedIndexedAccess: true`, `verbatimModuleSyntax: true`. 토론이 없다.

이론 전체가 type-driven이다. `PaletteColors`, `AccentColors`, `ShapeSizes`, `ColorVariants`, `MotionRoles` 같은 union 타입이 컴파일러에 의해 기계적으로 강제 되어야 한다. strict mode가 꺼지면 절반의 약속이 silently 깨진다.

`verbatimModuleSyntax: true` 는 type-only import (`import type`) 를 강제한다. 런타임에 토큰 값 이 의도치 않게 import되는 것을 정적으로 잡는다.

---

## 8. 전체 그림 — 두 패키지의 `package.json`

```jsonc
// packages/core/package.json
{
  "name": "@studio-ui/core",
  "version": "0.0.1",
  "type": "module",
  "exports": {
    ".":            { "import": "./dist/index.js",        "types": "./dist/index.d.ts"        },
    "./tokens":     { "import": "./dist/tokens/index.js", "types": "./dist/tokens/index.d.ts" },
    "./styles.css": "./dist/style.css"
  },
  "sideEffects": ["**/*.css", "**/*.css.ts"],
  "dependencies": {
    "@vanilla-extract/css": "^1.16.0"
  },
  "devDependencies": {
    "@vanilla-extract/vite-plugin": "^4.0.0",
    "vite":     "^5.4.0",
    "vitest":   "^2.1.0",
    "typescript": "^5.6.0"
  }
}

// packages/web/package.json
{
  "name": "@studio-ui/web",
  "version": "0.0.1",
  "type": "module",
  "exports": {
    ".":            { "import": "./dist/index.js",        "types": "./dist/index.d.ts"        },
    "./tokens":     { "import": "./dist/tokens/index.js", "types": "./dist/tokens/index.d.ts" },
    "./styles.css": "./dist/style.css"
  },
  "sideEffects": ["**/*.css", "**/*.css.ts"],
  "dependencies": {
    "@studio-ui/core":     "workspace:*",
    "@vanilla-extract/css": "^1.16.0"
  },
  "peerDependencies": {
    "react":     ">=18",
    "react-dom": ">=18"
  },
  "devDependencies": {
    "@types/react":     "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "react":            "^19.0.0",
    "react-dom":        "^19.0.0",
    "@vanilla-extract/vite-plugin": "^4.0.0",
    "vite":     "^5.4.0",
    "vitest":   "^2.1.0",
    "typescript": "^5.6.0"
  },
  "scripts": {
    "build":         "vite build",
    "build:types":   "tsc -p tsconfig.build.json",
    "build:publish": "pnpm build && pnpm build:types",
    "test":          "vitest",
    "typecheck":     "tsc --noEmit"
  }
}
```

각 패키지는 세 진입점을 노출한다.

- `.` — 전체 API (대부분 소비자가 이 자리)
- `./tokens` — 토큰 객체 + 타입만. *non-React* 자리 (Tailwind 플러그인 · 디자인 스크립트 · 다른 medium) 의 진입점. `.` 보다 작음
- `./styles.css` — CSS (모든 소비자가 import)

`sideEffects: ["**/*.css", "**/*.css.ts"]` 는 번들러에게 *CSS 외 JS 는 side-effect 없음* 을 알린다. 사용 안 한 컴포넌트가 묶이지 않는다. `.css` / `.css.ts` 패턴이 들어간 이유 — vanilla-extract 의 `.css.ts` import 가 *side-effect 자리* 이므로 빌드 시점에 보존되어야 한다.

### Build modes

- `pnpm build` — vite 만. `dist/index.js` · `dist/tokens/index.js` · `dist/style.css` 만 emit. dev / CI 에서 빠르게. **`.d.ts` 미생성**.
- `pnpm build:publish` — vite + `tsc --emitDeclarationOnly`. `dist/**/*.d.ts` 자리까지 채움. `tsconfig.build.json` (src 만, 테스트 제외) 로 분리. **npm publish 시점만**.

이 분리의 이유 — tsc 의 declaration emit 이 vite 빌드보다 훨씬 느림 (서너 배). dev iteration 속도를 지키려면 평소 build 에 dts 를 안 묶는다.

소비자 import 패턴 :

```ts
// 일반 React 소비자
import "@studio-ui/core/styles.css";   // color · motion · system · font · interaction · body global
import "@studio-ui/web/styles.css";    // shape · text · width / height intent
import { StudioUIProvider, Button, Box, tokens } from "@studio-ui/web";

// non-React 소비자 — 토큰만 (Tailwind 플러그인 · 디자인 스크립트 등)
import { tokens } from "@studio-ui/web/tokens";       // tokens 객체 + 타입
import { PALETTE_COLORS, motionTokens } from "@studio-ui/core/tokens";
```

각 의존성이 위 글에서 왜 들어왔는지 모두 풀려 있다. 한 줄도 그냥 들어간 것이 없다.

---

## 9. 요약 표

| 도구 | 역할 | 결정 이유 |
|---|---|---|
| **vanilla-extract** | CSS-in-TS 컴파일러 | motion 인라인 + SSOT 강제. 시스템 약속의 핵심 |
| **Vite** | dev server + lib build | vanilla-extract first-class 통합. 같은 config dual-mode |
| **vitest** | test | Vite plugin 체인 재사용 |
| **ESLint + typescript-eslint** | 린터 | `no-restricted-imports` 로 절대 규칙 5 (Palette 격리) 자동 강제 |
| **TypeScript strict + verbatimModuleSyntax** | 타입 시스템 | type-driven 이론 + 런타임 토큰 누출 정적 차단 |
| **React 19** | UI 프레임워크 | 현재 표준, peerDep 18+ |
| **pnpm 11** | 패키지 매니저 | workspace 안정성, esbuild build approve |
| **demo 앱** | 시각 검증 | 컴포넌트 × variant × status × size 의 시각 카탈로그 + 조합 결과 (대시보드 · Explorer 등). `app/` |

이 7 개가 시스템의 모든 약속을 기계적으로 강제 할 수 있는 최소 조합이다.

---

## 10. 변경 시 영향 범위

stack 결정이 바뀔 때 어디를 다시 써야 하는지의 지도다.

| 바뀌는 것 | 영향 받는 문서 / 코드 |
|---|---|
| vanilla-extract → 다른 CSS-in-TS | [Motion System § 6](../systems/motion.md), [Spec § 8.4](./spec.md), atom `*.css.ts` 전부 |
| Vite → 다른 번들러 | 각 패키지의 `vite.config.ts`, [Spec § 9](./spec.md) |
| pnpm → 다른 패키지 매니저 | `package.json`, `pnpm-workspace.yaml`, CI workflow |
| ESLint → Biome | `eslint.config.js` → `biome.json`, [Spec § 8.3](./spec.md) |
| React 19 → 다른 프레임워크 | 시스템 전체 — Provider 패턴 재설계 필요 |

stack 변경은 작아 보여도 시스템 약속과 직결되므로, 변경 시 위 항목들을 같은 PR 에 함께 갱신한다.
