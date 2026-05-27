---
title: Tour Guide
section: Overview
status: draft
---

# Tour Guide

이 docs 가 어떻게 구성되는지, 어떤 순서로 읽으면 되는지, 그리고 본체 밖의 두 별도 앱으로 어떻게 들어가는지를 안내한다.

## Sections

| Section | 내용 | 대상 |
|---|---|---|
| **Overview** | What is Studio UI · Theory · Philosophy · Contributing · Tour Guide | 시스템을 이해하려는 사람 |
| **Get Started** | Install · Provider Setup · Your First Screen | 바로 사용하려는 사람 |
| **Systems** | Color · Shape · Motion · Interaction · Layout | 결정의 근거를 보는 사람 |
| **Tokens** | 모든 값의 정본 카탈로그 (값 · 근거 · 사용법) | 값을 확인하는 사람 |
| **Guides** | Editorial Identity · Layout & AppShell · Do/Don't · Responsive · Theming · Accessibility | 잘 사용하려는 사람 |
| **Library** | Overview · Layers · Playground · Primitives · Atoms · Molecules · Components · Templates | 컴포넌트를 찾는 사람 |

## Two reading paths

- **사용하는 경로** — Get Started → Library → Guides. `npm i` 로 화면을 조립한다.
- **이해하는 경로** — Philosophy → Theory → Systems → Tokens. 결정의 배경과 모델을 읽는다.

사용하다가 결정의 이유가 궁금해지면 이해하는 경로로 자연스럽게 이어진다.

## Archive

IA 를 개편할 때마다 그 직전의 docs 트리 전체를 `<날짜-시간>` 버전 폴더로 통째 보관하는 곳이다. 시점 기록이 아니라 버전 박제이므로 이후 수정하지 않는다. 옛 구조에서 무엇이 어떻게 바뀌었는지 추적할 때 본다. → `/archive` (GNB 에 노출하지 않고 이 문서의 링크로만 진입)

## Developer Docs

시스템을 고치는 사람을 위한 자리다. 아키텍처 · 빌드 · 내부 API · 전체 기여 절차가 여기 있다.

- **대상** — `@studio-ui` 를 사용하는 사람은 일반 Docs. 여기는 고치는 사람.
- GNB 에 노출하지 않고 Contributing 과 이 문서의 링크로만 진입한다 (Archive 와 같은 방식). → `studioui.dev/developer-docs`

## Next

- [Philosophy](./philosophy.md)
- [Theory](./theory.md)
- [Get Started](../get-started/install.md)
