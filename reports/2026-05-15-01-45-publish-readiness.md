# 2026-05-15 — Publish Readiness Sprint

이 글은 *Studio UI 가 npm publish 직전 자리에 도달하기 위해* 진행된 단일 작업 세션의 결과를 정리한다. 시작 자리는 *디자인 시스템으로서의 기능적 완결성은 있으나, 외부에 배포 가능한 패키지로서는 미비한 자리*. 끝 자리는 *손 release 1 회로 npm publish 가능* 한 자리.

세션은 13 개의 audit-driven task 로 시작했고, 작업 중 발견된 사후 자리 (Ladle 잔재 · Popover auto-flip · dts emit) 3 개가 추가됨. 모든 task 가 마감되거나 *plan 자리* 로 미뤄짐.

---

## 0. TL;DR

### 채워진 기술 자리

- **ResponsiveValue 의 마지막 누락 자리** — Stack/Inline/Grid 의 display-mode props (align · justify · wrap · columns · rows · rowGap · columnGap) 이 viewport 별 분기 받음
- **Popover auto-flip** — side · align 둘 다 viewport collision 시 반대편으로 flip. 6 컴포넌트 (Popover · Tooltip · Menu · Dropdown · Select · MultiSelect · DatePicker) 자동 수혜
- **공식 publish 도구 자리** — package.json 의 subpath exports (`./tokens` 추가), sideEffects, engines pin, .d.ts emit (publish 전용), MIT LICENSE, English README
- **CI** — GitHub Actions workflow 깔림 (typecheck · lint · test · build · demo build, main/dev branch + PR trigger)

### 정리된 자리

- **Ladle 잔재** — 데모 앱이 시각 검증의 자리를 이미 채웠으므로 Ladle 폐기 (234 패키지 제거)
- **`.olds/` 디렉토리** — 옛 design anchor (cream.html · cream2.html · palette.html) 폐기. demo dashboard 페이지가 *현재 anchor*
- **lint 17 error** — demo 페이지의 dead import / 미사용 var / `any` 정리 (CI 가 깔리는 자리에 맞춰)

### 미룬 자리 (plan 자리에 기록)

- **컴포넌트 단위 테스트** — `docs/build/plans/tests.md` 에 옵션 C (smoke 전체 + deep 선택적) 전략 + paging 계획
- **`docs/components.md`** — `docs-site.md` 의 *카탈로그 단일 파일 자리* 항목으로 미룸 (단일 파일 vs 디렉토리 인덱스 결정 자리)
- **Changesets** — `release.md` 신규. 외부 기여자 · 잦은 release · 1.0+ 중 한 조건 충족 시 도입 검토

### 새로 작성된 docs

- `docs/foundations/overlay-positioning.md` — Popover-backed 6 컴포넌트의 *공통 backing* 설명 (scroll-context portal · auto-flip · 2-pass measure · 4 한계)
- `docs/build/plans/tests.md` — 컴포넌트 단위 테스트 plan
- `docs/build/plans/release.md` — release / Changesets plan
- `CONTRIBUTING.md` (repo root) — 외부 기여자 진입로

---

## 1. ResponsiveValue 의 마지막 자리

audit 시점에 한 subagent 가 *ResponsiveValue 가 Box-level prop 에 미구현* 이라고 보고. 직접 5 레이어를 추적해보니 *완전히 구현됨*. subagent 의 오판이었음.

진짜 빈 자리는 *display-mode props* — `Stack` 의 align · justify · wrap, `Inline` 의 같은 자리, `Grid` 의 columns · rows · rowGap · columnGap. 이 자리는 *Primitive 의 자기 정체성* 이라 Box forward 가 안 되고, 별도 resolver 자리가 필요했음.

**구현 :**
- `workspace/packages/web/src/resolvers/flex.ts` 신규 — Stack/Inline 용. `resolveFlexClass(props, baseClass)` 가 ResponsiveValue 받아 viewport 별 className 조합 emit
- `workspace/packages/web/src/resolvers/grid.ts` 신규 — Grid 용. `{ className, style }` 반환. columns/rows 는 *free-form value* 라 CSS custom property channel (`--studio-ui-grid-template-cols-{bp}`) 사용. rowGap/columnGap 은 *ShapeSizes ladder* 라 className.
- `workspace/packages/web/src/styles/theme.css.ts` — Pass 6 (Flex classes) + Pass 7 (Grid classes with cascading var fallback) 추가
- 3 Primitive (`Stack` · `Inline` · `Grid`) 가 새 resolver 사용으로 재작성
- 17 + 16 = 33 tests 신규

**docs sync :** `CLAUDE.md` 의 stale 표현 (*ResponsiveValue 는 후속 자리* 같은) 제거. `docs/foundations/responsive.md` 의 Grid 예시 + `docs/build/systems/layout.md § 4.7` 에 *two-channel emit* 설명 추가.

---

## 2. Popover 의 두 자리 — auto-flip 추가 + Foundations 문서 승격

### 출발 자리

전 세션 (2026-05-14) 에서 Popover backing 이 *portal-to-scroll-parent + absolute* 로 재구성됨. scroll lag 와 Card overflow clip 두 자리는 해결됐지만 *네 가지 trade-off* 가 남음 (report `2026-05-14-13-54-popover-scroll-clip.md` 에 기록). 이 자리들이 메인 docs 로 *승격* 될 필요가 있었음.

### 새 자리 — auto-flip

문서화만 하는 것이 아니라 *한 trade-off 의 실 발생 빈도를 거의 0 으로* 만들 수 있다는 발상 — viewport collision 시 side · align 자동 flip. Floating UI · Popper.js · Radix 모두 표준 패턴.

**구현 :** `workspace/packages/web/src/molecules/Popover.tsx` 에 `resolveSide` + `resolveAlign` 추가. `computePosition` 의 반환값에 `side` · `align` 동봉. `PopoverContent` 가 *resolved* 값을 `data-side` · `data-align` 으로 노출 (CSS arrow 등 외부 표식이 실제 자리 반영).

동작 :
- `side: "bottom"` 인데 아래 공간 부족 + 위 공간 충분 → `top` 으로 flip
- `align: "start"` 인데 우측 잘림 + 좌측 가능 → `end` 로 flip
- 양쪽 다 부족 → preferred 유지 (그 자리에서 그나마 보이게)
- `center` 는 대칭이라 flip 대상 아님

backing 한 자리 수정으로 6 컴포넌트 (Select · MultiSelect · Dropdown · DatePicker · Tooltip · Popover 자체) 모두 수혜.

### Foundations 자리

새 docs `docs/foundations/overlay-positioning.md` 작성. user-facing 자리에서 :
- 어떤 컴포넌트가 backing 을 공유하는가
- 3 동작 (scroll-context portal · auto-flip · 2-pass measure) 의 *왜*
- 4 한계 (popup 폭 자체가 너무 큼 · position:relative side-effect · nested scroll 미검증 · 2-pass cost) 의 *발생 조건 · 영향 · 회피*

기존 report 는 *결정의 history* 자리로 격하 표시. 두 글이 짝.

CHANGELOG 의 *Known limitations* 자리는 *auto-flip 후 residual* 만 남는 것으로 갱신.

---

## 3. Publish 인프라 — 5 자리

### 3.1 LICENSE · README · CHANGELOG (Tasks #2 #3)

- `/LICENSE` + `workspace/packages/core/LICENSE` + `workspace/packages/web/LICENSE` — MIT (Studio Baeks 2026)
- `workspace/packages/core/README.md` (~30 줄) + `workspace/packages/web/README.md` (~70 줄) — English. 설치 · Quick start · 레이어 카탈로그 · ResponsiveValue 예시 · subpath 엔트리 설명 · Scope (개인 디자인 시스템, best-effort)
- 각 `package.json` 에 `license` · `author` · `homepage: "https://studio-ui.bsiku.dev"` · `repository.directory` · `bugs.url` 추가
- `/CHANGELOG.md` + 패키지 미러 — Keep a Changelog 형식. `[Unreleased]` 섹션에 시스템 inventory 전체. *pre-1.0 versioning policy* 명시 (0.0.x 단계에서 SemVer 미적용)

### 3.2 GitHub Actions CI (Task #7)

`.github/workflows/ci.yml` :
- trigger : push to `main`/`dev` + PR targeting `main`/`dev`
- `concurrency` 그룹 + `cancel-in-progress` — 같은 브랜치 새 push 시 이전 run 자동 취소
- steps : checkout → pnpm@11 → Node 22 (pnpm cache) → `pnpm install --frozen-lockfile` → typecheck → lint → test → build → demo build
- working-directory : `workspace`
- branch protection rule 은 미적용 (혼자 작업 단계)

`engines` 필드 추가 (`node: >=20` · root 는 `pnpm: >=11` 까지). README badge 추가.

이 시점에 *lint 17 error* 가 발견 — demo 페이지 4 파일의 dead imports · 미사용 var · `any`. CI 가 깔리는 자리에 맞춰 함께 fix (4 파일에 걸쳐 17 자리 정리, `flatten` 의 `any` → `unknown` + 내부 type guard).

### 3.3 Subpath exports (Task #10)

```json
"exports": {
  ".":            { "import": "./dist/index.js",        "types": "./dist/index.d.ts"        },
  "./tokens":     { "import": "./dist/tokens/index.js", "types": "./dist/tokens/index.d.ts" },
  "./styles.css": "./dist/style.css"
}
```

`./tokens` 추가 — non-React 소비자 (Tailwind 플러그인 · 디자인 스크립트 · 다른 medium) 가 *토큰만* 가져갈 자리. core · web 둘 다 동일 패턴.

`sideEffects: ["**/*.css", "**/*.css.ts"]` — 번들러에게 *CSS 외 JS 는 side-effect 없음* 을 알림. 트리쉐이킹 보조.

*추가하지 않은 자리* — 레이어별 subpath (`./primitives` · `./atoms` 등). 이미 트리쉐이킹으로 해결되고 API 표면만 늘어남. 최소 선택 원칙과 일치.

vite config 의 다중 entry — `dist/tokens.js` 대신 `dist/tokens/index.js` 로 (tsc 의 `dist/tokens/` 폴더와 *같은 자리* 에서 짝, 충돌 방지).

### 3.4 .d.ts emit — publish 전용 (Task #16, 사후 자리)

subpath exports 작업 직후 발견 — `dist/index.d.ts` 가 *실제로 emit 되지 않음* (vite-plugin-dts 미설치). 손으로 적힌 exports map 의 `types` 경로는 dead.

**결정 :** dev / CI build 는 빠르게 유지 (vite 만, ~3 초). publish 시점에만 dts emit (`tsc --emitDeclarationOnly`, ~10 초). 분리 이유 — tsc 의 declaration emit 이 vite 보다 ~3x 느림, dev iteration 속도 보호.

**구현 :**
- `tsconfig.build.json` (core · web) — `emitDeclarationOnly: true` + `rootDir: "src"` + `paths` override (parent 의 `@studio-ui/core → src` 매핑 제거, node_modules 통한 dist 의 .d.ts 사용) + 테스트 파일 exclude
- `build:types` · `build:publish` scripts 추가
- workspace root 의 `build:publish` 종합 — core → web 순
- `.gitignore` 에 `packages/*/src/**/*.d.ts` 가드 (stray emit 방지)

### 3.5 docs sync

`docs/build/stacks.md` 의 *package.json 예시* 갱신 — exports 3 자리 + sideEffects 패턴 + scripts (build/build:types/build:publish). *Build modes* 섹션 신규 추가 — 두 모드 분리의 *왜* 설명.

---

## 4. 정리 자리

### 4.1 Ladle 잔재 (Task #15, 사후 자리)

전 단계에서 *컴포넌트 단위 테스트* 를 논의하는 중 user 가 *지금 시스템에 Ladle 잔재가 남아있다* 고 지적. 데모 앱이 이미 시각 검증 자리를 채웠으므로 Ladle 폐기 결정.

**삭제 :**
- `workspace/packages/web/.ladle/` · `workspace/packages/web/build/` (Ladle 빌드 artifact) · `workspace/packages/web/src/_foundation/` (7 stories + helpers) · `Box.stories.tsx` · `Button.stories.tsx`
- `@ladle/react` devDep + scripts (`stories` · `stories:build`)
- `onlyBuiltDependencies` 에서 `@swc/core` · `msw` (Ladle transitive)
- `.gitignore` 의 `build/` 라인 + Ladle 코멘트
- **234 패키지 제거** (Ladle + transitive)

**docs sync :** `docs/build/stacks.md` 의 section 7 (Ladle 전체) 삭제 + 8/9/10/11 → 7/8/9/10 renumber. `docs/build/contributing.md` 의 4 곳 Ladle 참조를 *demo 앱* 으로 치환.

### 4.2 `.olds/` (Task #12)

옛 design anchor (cream.html · cream2.html · palette.html 등) 가 들어있던 자리. user 의 memory ([[feedback-button-size-ceiling]]) 에 의하면 *dashboard 페이지가 현재 anchor* — `.olds/` 는 이미 dead.

**삭제 :** 2.0M, 6 sub-dirs. `.gitignore` 의 Archive 섹션 + `.olds/` 라인 제거. `CLAUDE.md` 의 트리 구조 + docs 진입점에서 `.olds/` 항목 제거. `docs/build/plans/docs-site.md` 의 dead pointer 제거. `docs/build/contributing.md` 의 *active check* (cream2.html anchor) 를 *demo dashboard 페이지 anchor* 로 갱신.

*역사 자리* (systems/*.md 의 "cream.html 에서 검증된 값" 같은 lineage 서술, demo TS 의 "cream2.html 복원" origin 메모) 는 유지 — 파일 없이도 design 역사로 유효.

---

## 5. Plan 자리로 미룬 작업

### 5.1 컴포넌트 단위 테스트 — `tests.md` (Task #6)

옵션 3 갈래 (A: layer-by-layer · B: risk-first · C: smoke 전체 + deep 선택적) 검토 후 **옵션 C** 채택. 이유 — pre-1.0 단계의 *전체 회귀 baseline* 이 가장 가치.

4 갈래 정의 :
1. Render smoke — `render(<Component />)` 통과 + 기대 root tag
2. Props → DOM — `color="terracotta"` → expected `data-*` / className
3. A11y — role · aria-* · label↔input id 연결
4. Interaction — click · keyboard · controlled/uncontrolled

paging 계획 : 4 turn (스택 + Primitives 6 → Atoms 26 → Molecules 20 + Components 14 + Templates 5 → Deep 7 자리 [Popover · Modal · Drawer · Form · Select · Tabs · DatePicker]).

자리 = `docs/build/plans/tests.md`.

### 5.2 `docs/components.md` — `docs-site.md` 의 항목 (Task #8)

`CLAUDE.md` 가 `docs/components.md` (단일 파일) 을 가리키지만 실제 자리는 `docs/components/README.md` (디렉토리 + sub 페이지). 두 길 중 결정 자리 :
- **(a)** 단일 파일 — `docs/components.md` 에 65 컴포넌트 전체 카탈로그 통합
- **(b)** 디렉토리 인덱스 — 현재 자리 유지, `CLAUDE.md` 표현만 정정

`docs-site.md` 의 *미작성* 섹션에 항목으로 기록.

### 5.3 Changesets / Release — `release.md` (Task #11)

도구 가치 분석 :
- 단일 메인테이너 · 외부 기여자 0 · pre-1.0 · release 주기 미정 → *지금* 의 가치 0
- 매 PR 마다 changeset 파일 강제 → ceremony

**결정 :** 손 release 5 분으로 시작. 외부 기여자 · 잦은 release · 1.0+ 중 한 조건 충족 시 Changesets 도입.

자리 = `docs/build/plans/release.md`. 향후 도입 시 추가될 자리 (config · scripts · GitHub Action) 도 함께 기록.

---

## 6. 외부 기여자 진입로 — `CONTRIBUTING.md` (Task #13)

repo root 자리 — GitHub 자동 인식. *얕은 진입* + 깊은 자리로의 링크.

구성 :
- Quick links (Theory · Contributing deep · Stacks · Values · Plans)
- Development setup (clone · install · dev, Node >=20 · pnpm >=11)
- Before submitting a PR — CI 와 같은 명령
- Change categories cheat sheet — A/B/C/D + deep guide 링크
- PR format (7 항목, 7번은 Changesets 도입 시 활성화)
- Five absolute rules — 압축 + Theory 링크
- Code of conduct — *개인 프로젝트 best-effort* 명시
- License — MIT

이미 있는 `docs/build/contributing.md` (deep guide) 와 짝. root 의 `CONTRIBUTING.md` = 진입로 + 압축, `docs/build/contributing.md` = 깊은 절차.

---

## 7. Task 흐름 — 전체 그림

이번 세션의 task 16 개 :

| # | 자리 | 상태 |
|---|---|---|
| 1 | display-mode prop ResponsiveValue | ✅ |
| 2 | package-level README + LICENSE | ✅ |
| 3 | CHANGELOG 작성 (version 0.0.1) | ✅ |
| 4 | 데모 앱 누락 시나리오 정리 (scope cleanup) | ✅ |
| 5 | Popover scroll-clip 한계 메인 docs 승격 | ✅ Foundations 페이지 신규 |
| 6 | 컴포넌트 단위 테스트 | ⏭ plan 자리 (`tests.md`) |
| 7 | GitHub Actions CI | ✅ |
| 8 | `docs/components.md` | ⏭ plan 자리 (`docs-site.md`) |
| 9 | `helpers.ts` 의 any 타입 제거 | ✅ |
| 10 | subpath exports | ✅ |
| 11 | Changesets | ⏭ plan 자리 (`release.md`) |
| 12 | `.olds/` 디렉토리 정리 | ✅ 전체 삭제 |
| 13 | CONTRIBUTING.md | ✅ |
| 14 | Popover auto-flip (사후 자리) | ✅ |
| 15 | Ladle stories 잔재 정리 (사후 자리) | ✅ |
| 16 | .d.ts emit (사후 자리) | ✅ |

진행 자리 13 · plan 자리 3 · 시스템 자리 0 (모든 자리가 진행되거나 명시적으로 미뤄짐).

---

## 8. *publish 자리* 와의 관계

이 세션 끝 자리 = *npm publish 가능*. 손 release 5 단계로 첫 publish 가능 :

1. `[Unreleased]` 항목 확인
2. 두 패키지 version 동기 bump
3. CHANGELOG `[Unreleased]` → `[X.Y.Z] - YYYY-MM-DD`
4. `cd workspace && pnpm build:publish`
5. `pnpm --filter @studio-ui/core publish` → `pnpm --filter @studio-ui/web publish`

세 plan 자리 (tests · docs/components · release 자동화) 는 *publish 자리의 전제 조건이 아님*. release 후 점진적으로 채울 자리.

---

## 9. 검증

세션 끝 자리에서 실행되는 모든 명령 :

- `pnpm typecheck` — core · web · demo 모두 ✓
- `pnpm lint` — 0 error
- `pnpm test` — 78 tests (resolver 6 + token 1, vitest)
- `pnpm build` — core (1.09 kB + 3.44 kB tokens + 39.60 kB CSS), web (81.26 kB + 9.58 kB chunk + 96.45 kB CSS), 3.7 sec
- `pnpm build:publish` — 위 + 전체 .d.ts emit, 9.7 sec
- `pnpm --filter @studio-ui/demo build` — ✓

CI workflow 가 처음 4 개를 매 push · PR 에서 자동 실행.

---

## 10. 짝 자리

- `CHANGELOG.md` (+ 두 패키지 미러) — 채워진 자리의 *history*
- `docs/build/plans/` — 채울 자리의 *plan* (4 파일)
- `docs/foundations/overlay-positioning.md` — Popover backing 의 *user-facing* 정리
- `docs/reports/2026-05-14-13-54-popover-scroll-clip.md` — *결정의 history*

다음 자리는 *첫 npm publish*. 시점은 user 의 결정.
