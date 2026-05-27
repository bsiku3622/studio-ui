---
title: Introduction
section: Developer Docs
status: draft
absorbs:
  - "—"
tag: eng-only
---

# Developer Docs — Introduction

> **여기는 시스템을 고치는 사람 자리다.** `@studio-ui` 를 *쓰는* 사람은 [일반 Docs](../docs/README.md) 로 간다.

Developer Docs 는 Studio UI 의 구현 정본이다. 일반 Docs 가 "무엇이 시스템인가"(모델)와 "어떻게 쓰나"(사용)를 다룬다면, 여기는 "그 약속을 어떤 코드로 지키는가"를 다룬다. 별도 앱(`studioui.dev/engineering`)으로, GNB 에 노출하지 않고 [Contributing](../docs/overview/contributing.md) 과 [Tour Guide](../docs/overview/docs-structure.md) 의 링크로만 진입한다 (Archive 와 같은 방식).

## Who this is for

시스템을 고치는 사람 — 토큰 값을 조정하거나, 새 컴포넌트를 추가하거나, codegen·resolver·Provider 를 손대는 사람이다. `npm i` 로 가져다 쓰는 사람은 여기를 볼 필요가 없다.

## Weak SSOT

일반 Docs 와 Developer Docs 가 어긋나면 **Developer Docs 가 최종 기준**이다. 중복은 허용하되 권위는 한 곳이다. 이 약속의 메커니즘(경계 규칙·recap rule·수치 규칙)은 [Docs Guide](./docs-guide.md) 가 정본이다.

## Map

| 문서 | 무엇 |
|---|---|
| [Installation](./installation.md) | clone · license · 모노레포 셋업 |
| [Architecture](./architecture.md) | 빌드/런타임 분리, codegen, resolver |
| [Tokens](./tokens.md) | L0~L3 codegen · palette 격리 · emit |
| [Styling](./styling.md) | `.css.ts` = 구조만, recipe 경계 |
| [Theming](./theming.md) | Provider var alias 메커니즘 |
| [Runtime](./runtime.md) | mount · resolve · 번들 |
| [Build System](./build-system.md) | vanilla-extract + Vite 결정 |
| [Framework Integration](./framework-integration.md) | Next · Vite · Webpack 내부 |
| [Performance](./performance.md) | 빌드타임 값 확정의 성능 함의 |
| [Accessibility](./accessibility.md) | 구현·테스트 기준 |
| [Testing](./testing.md) | 테스트 전략 |
| [Migration](./migration.md) | 버전 이주 |
| [Contributing](./contributing.md) | 전체 기여 절차 |
| [Internal APIs](./internal-apis.md) | 모듈·helper·resolver·overlay backing |
| [Docs Guide](./docs-guide.md) | 문서 규약 정본 |

## Next

- [Installation](./installation.md)
