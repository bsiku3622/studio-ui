---
title: Installation
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/start/install.md
tag: eng-only
---

# Installation (Contributors)

시스템을 고치는 사람의 셋업이다. `@studio-ui` 를 사용하는 사람의 `npm i` 경로는 [Get Started / Install](../docs/get-started/install.md) 에 있다.

## License and repo

repo 를 clone 한다. license 와 기여 동의는 repo 의 LICENSE 와 CONTRIBUTING 을 따른다.

```bash
git clone <repo>
cd studio-ui
```

## Monorepo layout

```
studio-ui/
├── docs/                # 일반 Docs (이 문서가 아닌 사용자 문서)
├── developer-docs/      # Developer Docs (이 문서)
├── archive/             # 버전 박제된 구 docs 스냅샷
├── reports/             # 날짜별 작업 기록 + plans/
└── workspace/           # pnpm workspace 루트
    ├── packages/studio-ui/  # studio-ui — 단일 npm 패키지
    │   └── src/
    │       ├── core/        # medium-agnostic (color · motion · system · font · helpers · resolvers)
    │       └── web/         # medium-specific = screen (shape · text · layout · 전 UI 레이어)
    └── app/                 # @studio-ui/app — 사이트 (home · demo · docs · reports · archive · playground · lab)
```

`docs/` · `developer-docs/` · `archive/` · `reports/` 는 repo 루트에 산다 (workspace 밖). 사이트 앱이 이들을 raw glob 으로 읽어 각각 `/docs` · `/developer-docs` · `/archive` · `/reports` 라우트로 렌더한다.

미래에 *진짜* 두 번째 medium (PPT · projector · native) 이 추가될 때 `src/core/` 와 `src/web/` 를 별개 패키지로 분리. 현재는 medium=screen 만 존재하므로 단일 패키지.

## pnpm workspace

pnpm 명령은 `workspace/` 에서 실행한다.

```bash
cd workspace
pnpm install
pnpm dev          # @studio-ui/app dev server (사이트)
pnpm typecheck    # 전 패키지 strict TS
pnpm lint         # ESLint (palette 격리 포함)
pnpm test         # vitest (snapshot + property)
pnpm build        # studio-ui 라이브러리 빌드
```

도구 결정의 근거는 [Build System](./build-system.md).

## Next

- [Architecture](./architecture.md)
