# Deploy Readiness Plan

Studio UI 의 *첫 배포* (npm publish + Vercel deploy + 공개 자리) 까지의 자리 전체 계획. 2026-05-22 작성.

이 자리는 `release.md` (npm 절차 자리) · `tests.md` (테스트 자리) 의 상위 자리. 두 plan 의 *순서와 의존 관계* 를 정리한다.

---

## 결정된 자리

### A. 패키지 구조 — 한 패키지로 합치기

`@studio-ui/core` + `@studio-ui/web` → **`studio-ui` 단일 패키지**.

- scope 없음. import 도 `from "studio-ui"`
- 폴더는 그대로 유지 (`src/core/...` · `src/web/...`) — 이론상의 medium-agnostic 경계는 *eslint + 폴더* 로 보존
- 미래에 *진짜* 두 번째 medium (PPT · projector · native) 이 추가될 때 분리. 지금은 분리할 명백한 이유 없음
- Changesets 도입 불필요 (단일 패키지). 손 release 로 시작

### B. 첫 publish 버전 — `0.1.0`

`0.0.1` placeholder 폐기. `0.1.0` 으로 cut — *pre-1.0* 의 명시적 자리 (API 변화 가능 자리).

### C. publish 자동화 단계 — 손 release 로 시작

`tag-on-push` GitHub Action 자동화는 *NPM_TOKEN* 등록이 2FA 보호를 약화시킴. 솔로 + 낮은 release 빈도 단계에서는 *손 release* 가 더 안전. 자동화는 *release 빈도가 높아질 때* 또는 *외부 기여자가 들어올 때* 도입.

---

## 자리 (우선순위 순)

순서는 *의존 관계* 에 따름. 위쪽 자리가 아래쪽 자리의 전제.

### 1. 패키지 합치기 (`core` + `web` → `studio-ui`)

**무엇** — `workspace/packages/core` · `workspace/packages/web` 를 `workspace/packages/studio-ui` 한 자리로 통합.

**상세 자리**
- `workspace/packages/studio-ui/` 신설. `src/core/` (이전 core src) · `src/web/` (이전 web src). 또는 *기존 web 의 폴더 구조 유지* + core 흡수 (실용적). 실제 자리는 작업 시점에 결정.
- `package.json` 한 자리 — name: `studio-ui`, version: `0.1.0`, exports (`.` · `./tokens` · `./styles.css`), dependencies (vanilla-extract), peerDependencies (react)
- 내부 import 정리 — `@studio-ui/core` · `@studio-ui/web` 의 모든 cross-package import 를 *상대 경로* 또는 *내부 alias* 로 치환
- `app/` 의 import 도 `from "studio-ui"` 로 치환
- `app/vite.config.ts` alias 도 갱신
- 기존 `core/web` README · CHANGELOG · LICENSE 통합
- eslint 의 `no-restricted-imports` 규칙도 새 자리에 맞춰 갱신 (palette 격리 보존)
- CLAUDE.md · docs (`theory.md` 등) 의 *패키지 분담* 절 갱신 — 폴더 분담으로 재서술

**확인 자리** — `pnpm typecheck` · `pnpm lint` · `pnpm test` · `pnpm build` · app dev/build 모두 통과

### 2. 보안 — vite bump + Dependabot

**무엇**
- `vite@^5.4.0` → `vite@^5.4.20+` (GHSA-4w7w-66w2-5vf9 해결)
- `.github/dependabot.yml` 자리 — weekly `npm` ecosystem, group all deps (low PR churn)
- `npm audit signatures` 1 회 확인

### 3. 빌드 파이프라인 점검

**무엇**
- `pnpm build:publish` 실행 → `dist/*.d.ts` 가 정상 emit 되는지 확인 (현재 emit 안 된 상태)
- `npm pack --dry-run` 으로 *실제 tarball 내용 · 크기* 확인. 불필요한 파일이 들어가지 않는지
- `exports` 의 모든 entry 가 실제로 dist 에 존재하는지 (`./tokens` · `./styles.css`)

### 4. 최적화 진단 + 개선

**무엇** — *app 새로고침이 오래 걸리는 자리* 의 원인 추적 + 개선

**진단 자리**
- `vite build` + `rollup-plugin-visualizer` → bundle 의 무게 분포 (react-markdown · remark-gfm · 자체 코드)
- dev server 의 *cold start vs warm reload* 시간 측정 (Chrome devtools)
- `optimizeDeps.include` 가 실제로 일하는지 (network panel 의 module 요청 수)
- React.lazy split 의 *route 별 chunk size*
- CSS (vanilla-extract) — *미사용 클래스 purge* 가 일어나고 있는지

**개선 후보**
- `optimizeDeps.exclude` 가 필요한 자리 (`@studio-ui/*` source alias 와의 충돌)
- `react-markdown` 의 무게가 크면 — *런타임 파싱 대신 빌드타임 변환* (vite-plugin-md 등) 검토
- font 로드 전략 (woff2 · subset · `font-display: swap`) — *editorial serif* 자리 미정 (memory)
- 이미지 자리 점검 (`/demo/dashboard` 등에서 사용되는 자리)

### 5. Vercel 배포 설정

**무엇** — `studio-ui.bsiku.dev` 가 가리킬 자리 마련

**상세 자리**
- `vercel.json` (repo root 또는 `workspace/`) — Root Directory · Build Command · Output Directory · install command · SPA rewrite (`react-router-dom` 안전망)
- GitHub 연동 — preview-on-PR 자동
- custom domain `studio-ui.bsiku.dev` 등록 + DNS (사용자가 직접 해야 하는 자리 — *DNS 레코드 추가* 단계만 안내)
- `Cache-Control` 헤더 (docs `.md` fetch · 정적 asset)
- preview deploy URL 을 README badge 에 추가 가능

### 6. README · 진입로 재구성

**무엇** — npm/github 첫인상 자리 + `developer-docs/` 연결

**상세 자리**
- root README 재작성 — *hero 한 단락 + 한 문장 차별점* (Modern Editorial & Quiet Cream · medium-agnostic core · 절대 규칙 5)
- 시각적 hero — `/demo/dashboard` 스크린샷 (다크/라이트 2 장 or gif). `docs/assets/` 자리 신설
- 구조 지도 — `docs/` · `developer-docs/` · `app/` · `reports/` 의 *외부 독자용* 한 문단 안내
- npm 패키지 README (단일 패키지 통합본) — install · usage · 5 시스템 · 절대 규칙 5 · 링크 (docs · developer-docs · explorer · demo)
- comparison 자리 (선택) — *Radix · shadcn · MUI 와 어떻게 다른가* 한 문장

### 7. Test 채우기

**무엇** — 65 개 컴포넌트의 *render smoke + props → DOM* 자리 (`tests.md` 옵션 C)

**상세 자리**
- Primitives 5 · Atoms 30 · Molecules 22 · Components 19 · Templates 4 — render smoke 자리
- Deep 자리 (포커스/키보드 회귀) — Modal · Popover · Dropdown · Select · DatePicker · Form · Tabs · Toast · Menu · CommandPalette
- 기존 a11y.test.tsx 패턴 확장
- 목표 — *publish 전 회귀 안전망*. 100% coverage 가 아님

### 8. RELEASING.md + `0.1.0` publish

**무엇** — 손 release checklist + 실제 publish

**상세 자리**
- `RELEASING.md` (repo root) — `release.md` 의 자리 1 을 *실제 명령 listing* 으로 구체화
- `npm whoami` 확인 + npm 계정 2FA 활성화 확인
- `studio-ui` 이름 선점 확인 (`npm view studio-ui`) — 이미 잡혀있으면 *대안 이름* 결정 자리 발생
- `pnpm build:publish` → `npm pack --dry-run` → `npm publish --access=public` (scope 없는 단일 패키지는 `--access` 불필요하지만 명시 무해)
- `git tag v0.1.0 && git push --tags`
- GitHub Release 페이지 작성 — CHANGELOG 의 `0.1.0` 항목 그대로

### 9. Marketing — 일반 사용자 자리

**무엇** — 기술자 외 인지 자리 (Landing 은 이미 괜찮음 — 보강만)

**상세 자리**
- OG image · favicon · 로고 자리 점검
- *왜 이걸 써야 하는가* 의 한 문단 (philosophy 의 외부 번역)
- 배포 채널 — designsystems.surf · awesome-design-systems · personal blog · Twitter/X · "Show HN" (publish 후 자리)
- demo 동영상/gif (선택) — `/demo/dashboard` 의 인터랙션 + 다크모드 토글 등
- (선택) `npmtrends.com` · `bundlephobia.com` link 를 README 에 추가 — *외부 측정 자리*

---

## 작업 흐름

1 → 2 → 3 → 4 (병행 가능: 5 · 6) → 7 → 8 → 9

- 1 (패키지 합치기) 가 모든 자리의 전제. 1 이 끝나기 전엔 다른 자리 못 손댐
- 5 (Vercel) 과 6 (README) 은 1·2·3 끝난 후 *병행 가능*
- 7 (Test) 은 publish 직전에 채우는 자리 — 7 채우는 동안 8 의 RELEASING.md 작성 병행 가능
- 9 (Marketing) 는 publish *후* 의 자리

---

## 미해결 자리 / 작업 중 결정할 자리

- *editorial serif 의 실제 face · scale · variant* — *4 (최적화 — font 로드)* 자리에서 결정 필요. memory `project-display-font-direction` 참조
- *npm `studio-ui` 이름이 이미 선점되었는지* — *8* 자리에서 확인. 선점됐을 경우 대안 (`studio-ui-react` · `@studio-baeks/ui` · `baeks-ui` 등) 결정 자리
- *Vercel custom domain DNS* — 사용자가 외부에서 수행하는 자리. *5* 단계에서 명령 안내
