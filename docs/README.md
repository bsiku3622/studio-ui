---
title: What is Studio UI
section: Overview
status: draft
---

# What is Studio UI

Studio UI 는 Studio Baeks 의 첫 번째 디자인 시스템이다. Modern Editorial & Quiet Cream 이라는 시각 정체성과 Beautiful DX 라는 경험 정체성 위에서, Studio Baeks 가 만드는 도구 · 문서 · 대시보드형 웹앱을 한 시각 언어로 묶는다. 컴포넌트와 그 컴포넌트가 따르는 규칙, 색 · 크기 · 모션 토큰이 한 묶음으로 들어 있다.

정체성은 두 갈래로 나뉘어 있고, 둘은 같은 생각에서 출발한다. 흔들 수 있는 자리를 시스템 안에서 굳히고, 매번 새로 결정해야 하는 일을 줄인다.

- **시각 정체성 — Modern Editorial & Quiet Cream**
  - **Modern Editorial** — 한 권의 잡지처럼 강조는 드물고 분명하게. 장식 대신 위계.
  - **Quiet Cream** — 차가운 순백 대신 종이결의 따뜻함, 무거운 검정 대신 온기 있는 짙은 회색.
- **경험 정체성 — Beautiful DX**
  - **Token-first** — 색 · 간격 · 모서리 · 글자 크기 · 그림자 · 시간이 한 곳에 정의된다. 컴포넌트가 값을 새로 만들지 않는다.
  - **Minimize choice** — 한 컴포넌트에서 고르는 것은 `color · variant · status · size` 같은 의미 prop 뿐이다. padding · radius · fontSize 같은 형태 값은 시스템이 `size` 하나로 함께 결정한다.

## Sections

문서는 다섯 개의 section 으로 갈라진다. 각 section 의 첫 페이지가 시작점이다.

- **[Overview](./overview/philosophy.md)** — Philosophy · Theory · Contributing · Tour Guide. 시스템이 *무엇이고 왜 그렇게 설계됐는지* 의 자리.
- **[Get Started](./get-started/install.md)** — Install · Provider Setup · Your First Screen · Use AppShell · Do/Don't. 첫 화면을 띄우는 자리.
- **[Foundations](./foundations/color.md)** — Color · Shape · Motion · Interaction · Layout 5 시스템과 Responsive · Theming · Accessibility · Editorial Identity. 결정의 근거가 사는 자리.
- **[Tokens](./tokens/README.md)** — 모든 수치의 정본 카탈로그.
- **[Component Library](./library/overview.md)** — Primitives · Atoms · Molecules · Components · Templates. 컴포넌트를 찾는 자리.

## Additional Informations

- **[Archive](/archive)** — IA 개편 직전 docs 트리의 스냅샷.
- **[Developer Docs](/developer-docs)** — 시스템을 고치는 사람을 위한 별도 앱. 빌드 · resolver · emit pass · 전체 기여 절차의 자리.
