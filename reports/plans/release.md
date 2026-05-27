# Release Plans

Studio UI 의 *npm publish 절차* 가 채워질 자리. 현재는 *손 release* (5 분 자리), 향후 조건 충족 시 *Changesets 자동화* 로 upgrade.

---

## 현재 상태 (2026-05-15)

- npm publish 미실시 (`0.0.1` 단계)
- `pnpm build:publish` 명령 깔림 (vite + tsc dts emit)
- CI 가 매 push/PR 에서 typecheck · lint · test · build 검증
- Release 절차 자체는 *문서화 미실시* (RELEASING.md 자리 비어있음)

---

## 자리 1 — RELEASING.md 한 자리 작성 (가까운 자리)

본인을 위한 *손 release checklist*. 첫 publish 직전 또는 직후에 작성.

기록할 항목 :

1. 모든 `[Unreleased]` 항목이 갱신되었는지 확인
2. 두 패키지 (`core` · `web`) 의 `package.json` version 동기 bump
3. `CHANGELOG.md` : `[Unreleased]` → `[X.Y.Z] - YYYY-MM-DD` 로 변환, 새 `[Unreleased]` 빈 자리 추가
4. `cd workspace && pnpm build:publish` — vite + dts emit
5. `pnpm --filter @studio-ui/core publish`
6. `pnpm --filter @studio-ui/web publish`
7. `git tag vX.Y.Z && git push --tags`

자리 = `docs/build/releasing.md` 또는 `RELEASING.md` (repo root).

---

## 자리 2 — Changesets 자동화 (조건부 자리)

`@changesets/cli` 도입. PR 마다 `.changeset/*.md` 한 파일 강제 + release 시 `pnpm changeset version` 으로 *bump + CHANGELOG 자동 생성*.

도입 조건 (다음 *한두 개 충족* 시 검토) :

- **외부 기여자가 들어옴** — PR 마다 *기여자가 직접 bump 결정* 시키는 자리가 필요해짐
- **Release 주기가 짧아짐** — 한 달에 여러 번 publish → 손 작업이 누적 비용
- **1.0 release 후** — SemVer 엄격 → 손 실수의 비용이 커짐

도입 시 추가될 자리 :
- `.changeset/config.json` — `baseBranch: "main"`, `linked: [["@studio-ui/core", "@studio-ui/web"]]`, `access: "public"`, `changelog: ["@changesets/changelog-github", { "repo": "bsiku3622/studio-ui" }]`
- `scripts` 에 `changeset` · `changeset:version` · `changeset:publish`
- `CONTRIBUTING.md` 의 *PR format* 7 번 항목 (changeset entry) 활성화
- (옵션) `changesets/bot` GitHub App — PR 에 changeset 누락 시 경고
- (옵션) `changesets/action` — main merge 시 *Release PR* 자동 생성

도입 비용 ≈ 한 turn. *언제든* 가능하므로 *그 자리에 도달할 때* 까지 미룸.

---

## publish 자리와의 관계

이 자리는 `1.0.0` cut 의 조건이 아님. *publish 가능* 은 이미 (이 글 작성 시점 기준) 모든 기술 자리가 채워져 있음 (subpath exports · sideEffects · dts emit · CI). 손 release 로 시작 → 조건 충족 시 자동화로 *upgrade* 의 두 단계 진화.
