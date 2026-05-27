---
title: Tour Guide
section: Overview
status: draft
---

# Tour Guide

이 Docs 의 구성, 권장 읽기 순서, 본체 밖의 별도 앱으로 들어가는 방법을 안내한다. 어디서 무엇을 찾을지 한 번에 잡히게 만드는 것이 이 페이지의 일이다.

## Sections

문서는 다섯 section 으로 갈라진다.

| Section | 내용 | 대상 |
|---|---|---|
| **Overview** | Philosophy · Theory · Contributing · Tour Guide | 시스템을 이해하려는 사람 |
| **Get Started** | Install · Provider Setup · Your First Screen · Use AppShell · Do/Don't | 바로 사용하려는 사람 |
| **Foundations** | Color · Shape · Motion · Interaction · Layout · Responsive · Theming · Accessibility · Editorial Identity | 결정의 근거를 보는 사람 |
| **Tokens** | 모든 값의 정본 카탈로그 | 수치를 확인하는 사람 |
| **Component Library** | Primitives · Atoms · Molecules · Components · Templates · Playground | 컴포넌트를 찾는 사람 |

각 section 의 첫 페이지가 진입점이다. README 의 quick links 에서 바로 갈 수 있다.

## Two reading paths

같은 문서를 두 갈래로 읽을 수 있다.

- **쓰는 경로** — Get Started → Component Library → Foundations. `npm i` 로 시작해 첫 화면을 띄우고, 컴포넌트를 조립하다 결정의 근거가 궁금해지면 Foundations 로 넘어간다.
- **이해하는 경로** — Philosophy → Theory → Foundations → Tokens. 정체성에서 시작해 모델 · 시스템 · 수치 정본 순서로 내려간다.

쓰는 경로와 이해하는 경로는 일방통행이 아니다. 한 쪽에서 다른 쪽으로 자연스럽게 건너간다.

## Archive

IA 를 개편할 때마다 그 직전의 docs 트리 전체를 `<날짜-시간>` 폴더로 보관한다. 이후 수정하지 않는 버전 스냅샷이며, 옛 구조에서 무엇이 어떻게 바뀌었는지 추적할 때 쓴다. GNB 에는 노출하지 않고 이 문서의 링크로만 진입한다.

→ [`/archive`](/archive)

## Developer Docs

시스템을 *고치는 사람* 을 위한 별도 앱이다. 아키텍처 · 빌드 · resolver · emit pass · 내부 API · 전체 기여 절차를 여기서 다룬다. `@studio-ui` 를 *쓰는 사람* 은 일반 Docs 로 충분하다. GNB 에 노출하지 않고 [Contributing](./contributing.md) 과 이 문서의 링크로만 진입한다. Archive 와 같은 방식이다.

→ [`/developer-docs`](/developer-docs)

## Reports

날짜별 작업 기록물 (`reports/YYYY-MM-DD-*`) 은 docs 밖의 별개 앱이다. *시점 기록* 으로만 두고 정리 대상에서 제외한다. 향후 자리를 추적하는 plan 도 같은 자리에 산다.

→ [`/reports`](/reports)

## Next

- [Philosophy](./philosophy.md)
- [Theory](./theory.md)
- [Get Started / Install](../get-started/install.md)
