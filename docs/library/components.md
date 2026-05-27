---
title: Library — Components
section: Component Library
status: stable
---

# Library — Components 레이어

이 문서는 6 레이어 중 네 번째 레이어 (Components) 의 카탈로그다. 섹션 전체 (Component Library) 와 헷갈리지 않도록 제목에 *레이어* 를 명시한다. 두 의미의 구분은 [Library — Overview](./overview.md) 참조.

Components 레이어는 복잡한 상태를 소유할 수 있다. open/close · focus trap · keyboard nav · portal · scroll spy 같은 상태가 여기 거주한다. 19 종을 제공한다. Molecule 과 Atom 의 합성이며 raw HTML 을 직접 렌더하지 않는다.

> prop 시그니처 정본은 [Playground](./playground.md). overlay 의 위치 계산이나 portal 같은 내부 메커니즘은 [Developer Docs](/developer-docs).

## Categories

19 개 Component 는 책임으로 5 분류된다.

- **Overlay (4)** — 화면 위에 뜨는 면.
- **Layout chrome (4)** — 앱 골격의 nav 면.
- **Data (3)** — 표와 필터.
- **Form · Code (3)** — 폼 컨테이너와 코드 표시.
- **Charts (5)** — 데이터 시각화.

## Overlay

`Modal` · `Drawer` · `CommandPalette` · `NotificationCenter` 모두 portal 로 렌더된다. focus trap 과 ESC dismiss 가 시스템 기본이다.

| Component | One-liner |
|---|---|
| [`Modal`](./components/modal.md) | 중앙 정렬 dialog — 흐름 차단 + 한 가지 작업 집중 (portal · focus trap · ESC) |
| [`Drawer`](./components/drawer.md) | 가장자리에서 슬라이드되는 dialog (Modal 의 측면 변형) |
| [`CommandPalette`](./components/command-palette.md) | ⌘K 키보드 런처 dialog (검색 입력으로 액션 좁히기) |
| [`NotificationCenter`](./components/notification-center.md) | 알림 큐를 보여주는 측면 패널 (Drawer 합성 + 알림 데이터 모델) |

## Layout chrome

앱 골격의 nav 면을 그리는 4 종이다. *Frame 템플릿이 이 4 종을 chrome 5 축에 배치한다.

| Component | One-liner |
|---|---|
| [`Sidebar`](./components/sidebar.md) | 세로 nav 패널 (시맨틱 `<aside>` · `Section` · `Bottom` 컴파운드) |
| [`Navbar`](./components/navbar.md) | 가로 nav 바 (`brand · nav · actions` 슬롯 · slot/data 모드) |
| [`Dock`](./components/dock.md) | floating 하단 navigation (모바일 bottom nav + 데스크탑 dock 공용) |
| [`TableOfContents`](./components/table-of-contents.md) | sticky TOC (`IntersectionObserver` scroll spy) |

`Navbar` 는 동반 export 인 `HeaderNavBar` 와 `renderNavbarItems` 를 함께 제공한다. `AppFrame` · `PageFrame` 의 desktop header 가 이 두 헬퍼로 nav 한 줄을 공유한다. 카탈로그 19 종에는 `Navbar` 한 항목만 계산한다.

## Data

| Component | One-liner |
|---|---|
| [`Table`](./components/table.md) | 폴리모픽 컴파운드 표 (`Head · Body · Row · HeaderCell · Cell · ColGroup · Col` 7 종) |
| [`DataTable`](./components/data-table.md) | 정렬 · 페이지 · 선택 · toolbar · 밀도 토글까지 갖춘 데이터 그리드 |
| [`FilterPanel`](./components/filter-panel.md) | 표 · 리스트 · 검색 결과 옆의 필터 컨테이너 (Reset / Apply 슬롯) |

## Form · Code

| Component | One-liner |
|---|---|
| [`Form`](./components/form.md) | native `<form>` wrapper + 자동 `FormValues` 수집 + `Form.Field` 컴파운드 |
| [`CodeBlock`](./components/code-block.md) | 다중 행 코드 표시 (헤더 + 줄 번호 + 복사 버튼) |
| [`LoadingOverlay`](./components/loading-overlay.md) | 전체 또는 컨테이너 로딩 오버레이 (`scope: page \| parent`) |

## Charts

5 종 모두 zero-dep SVG 로 그린다. 외부 차트 라이브러리에 의존하지 않는다. 색은 `tokens.color.accent` 만, 크기는 `height.layout` ladder (`size` `xs`~`xl`) 만 받는다. 공용 축 · 스케일 로직은 `chartShared.tsx` 한 곳에 있다.

| Component | One-liner |
|---|---|
| [`LineChart`](./components/line-chart.md) | 카테고리 축 위의 다중 시리즈 꺾은선 (시간/순서 추세) |
| [`AreaChart`](./components/area-chart.md) | `LineChart` + 면을 채운 변형 (값의 부피감 강조) |
| [`BarChart`](./components/bar-chart.md) | 카테고리별 막대 (다중 시리즈는 grouped 로 나란히) |
| [`DonutChart`](./components/donut-chart.md) | 전체 대비 부분 비율 도넛 (가운데 슬롯) |
| [`Plot`](./components/plot.md) | Cartesian 좌표 그래프 — `y = f(x)` 함수 · series · points |

## Next

- [Templates](./templates.md) — 페이지 골격 4 종
- [Foundations / Layout](../foundations/layout.md) — chrome · z-tier · sticky
- [Playground](./playground.md) — 라이브 prop 탐색
