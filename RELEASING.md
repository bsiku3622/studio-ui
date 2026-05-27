# Releasing

Studio UI 의 *손 release* 절차. 패키지: `@studio-baeks/studio-ui` (npm).

자동화 (Changesets · tag-on-push Action) 는 *release 빈도가 높아질 때* 또는 *외부 기여자가 들어올 때* 도입. 단계 자동화 자리는 `reports/plans/release.md`.

---

## 사전 자리 (최초 한 번)

### 1. npm 계정

```bash
npm whoami         # 현재 로그인 계정 확인. 비어있으면 npm login.
```

- **2FA 활성화** — npmjs.com → Account → Two-Factor Authentication. *모든 publish* 에 OTP 필수. supply-chain 공격 (npm 계정 탈취 → 악성 patch publish) 의 1 차 방어선.
- **`@studio-baeks` org** — 첫 scoped publish 가 자리를 만든다. 또는 미리 npmjs.com → Add Organization → `studio-baeks` (free) 로 만들어둘 수 있다.

### 2. 로컬 git

```bash
git config user.email   # GitHub 계정 이메일이 맞는지
git config user.name    # 표시 이름
```

---

## Release checklist (매 publish)

### 1. CHANGELOG 갱신

`workspace/packages/studio-ui/CHANGELOG.md` 의 `[Unreleased]` 자리를 *해당 버전 자리* 로 변환:

```diff
- ## [Unreleased]
+ ## [Unreleased]
+
+ ## [0.1.0] - 2026-05-23
```

기록할 자리:
- `### Added` — 새 자리
- `### Changed` — 동작 변경
- `### Fixed` — 버그 fix
- `### Removed` — 제거 자리
- `### Breaking` — *major bump 의 자리*

### 2. version bump

`workspace/packages/studio-ui/package.json` 의 `version` 필드 갱신.

SemVer:
- `MAJOR` (1.0.0 → 2.0.0) — breaking
- `MINOR` (0.1.0 → 0.2.0) — backward-compatible 추가
- `PATCH` (0.1.0 → 0.1.1) — backward-compatible 버그 fix

*Pre-1.0* 단계는 `0.x` — minor bump 도 breaking 가능. README · CHANGELOG 에 명시.

### 3. 사전 검증

```bash
cd workspace
pnpm typecheck     # TypeScript strict 통과
pnpm lint          # ESLint 통과
pnpm test          # vitest 전 자리 통과
pnpm audit         # 모더리트 이상 0 자리
```

### 4. 빌드

```bash
cd workspace
pnpm build:publish   # vite build + tsc dts emit
```

검증:
- `packages/studio-ui/dist/index.js` 존재
- `packages/studio-ui/dist/index.d.ts` 존재
- `packages/studio-ui/dist/tokens/index.js` 존재
- `packages/studio-ui/dist/tokens/index.d.ts` 존재
- `packages/studio-ui/dist/studio-ui.css` 존재

### 5. tarball preview

```bash
cd workspace/packages/studio-ui
npm pack --dry-run
```

확인 자리:
- `total files` 가 비정상적으로 크지 않은지
- `.test.*` · `tsconfig.json` · `vite.config.ts` · `node_modules` 가 포함되지 않았는지 (`files: ["dist"]` 가 보장)
- `unpacked size` 가 1 MB 이내인지 (현재 ~560 kB)

### 6. publish

```bash
cd workspace/packages/studio-ui
npm publish --access=public
```

- `--access=public` — scope 패키지는 default 가 private. 무료 public 등록을 명시.
- 첫 publish 면 npm 이 `@studio-baeks` org 가 없다는 메시지 → 자동 생성 (확인 prompt).
- 2FA 활성 상태면 OTP 입력 prompt.

### 7. git tag + push

```bash
cd <repo root>
git tag v0.1.0
git push origin main --tags
```

tag 형식: `v<version>` (lowercase `v` + SemVer).

### 8. GitHub Release

[github.com/bsiku3622/studio-ui/releases/new](https://github.com/bsiku3622/studio-ui/releases/new)
- **Tag** — 위 tag 선택
- **Title** — `v0.1.0`
- **Description** — `CHANGELOG.md` 의 해당 버전 항목 복사

---

## Trouble

### publish 가 거부됐다

- `403 Forbidden` — scope `@studio-baeks` 를 가지지 않은 계정. `npm whoami` 확인.
- `402 Payment Required` — `--access=public` 빼먹음. scope 패키지의 default 가 private.
- `409 Conflict` — 같은 버전이 이미 publish 됨. 새 version 으로 bump.

### publish 후 실수 발견

- npm 은 publish 후 24h 이내 `npm unpublish` 가능. 그러나 *재사용* 은 정책상 막힘 — 같은 버전으로 다시 publish 못 함. *반드시* 새 patch 버전을 cut.
- 보안 자리는 `npm deprecate` 로 해당 버전을 *비추천* 표시.

### 빌드 산출물이 dist 에 없다

`pnpm build:publish` 가 실행됐는지 확인. tsc 가 type emit 했는지 별도 자리 (`pnpm build` 만 하면 dts 안 나옴 — `build:types` 가 dts 자리).

---

## Automation 자리 (미래)

다음 *한두 개 충족* 시 자동화 검토 (`reports/plans/release.md` 자리 2):

- **외부 기여자가 들어옴** — Changesets 도입. PR 마다 `.changeset/*.md` 자리.
- **Release 주기가 짧아짐** — 한 달 여러 publish. 손 작업 누적 비용.
- **1.0 release 후** — SemVer 엄격 → 손 실수 비용 큼.

자동화 도입 시:
- `@changesets/cli` 도입
- `changesets/action` — main merge 시 *Release PR* 자동
- `NPM_TOKEN` (automation 토큰, 2FA bypass) GitHub Action secret 자리
