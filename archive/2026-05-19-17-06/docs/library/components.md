---
title: Library — Components
section: Component Library
status: draft
---

# Library — Components 레이어

> 제목에 "레이어" 를 명시한다 — 이 문서는 6 레이어 중 **4 번째 레이어**(① 의미)이지 Component Library 섹션 전체(② 의미)가 아니다. 두 의미 구분은 [Library Overview info block](./overview.md).

복잡한 상태를 가질 수 있는 레이어 19 종.

## Categories

**Overlay (4)** — `Modal · Drawer · CommandPalette · NotificationCenter`
**Layout chrome (4)** — `Sidebar · Navbar · Dock · TableOfContents`
**Data (3)** — `Table · DataTable · FilterPanel`
**Form & Code (3)** — `Form · CodeBlock · LoadingOverlay`
**Charts & graph (5)** — `LineChart · AreaChart · BarChart · DonutChart · Plot`

## Notable

- `DataTable density="compact"` — 행 vertical padding 을 한 단계(md→xs) 조여 행 많은 표를 조밀하게. 기본 `comfortable`. 새 토큰 0 — 기존 padding ladder 재사용.
- **Charts 5 종 = zero-dep SVG** (외부 차트 라이브러리 없음). 색은 `tokens.color.accent` 만, 크기는 `height.layout` ladder(`size` xs–xl). Line/Area/Bar 는 `series: ChartSeries[]` + `categories`, `DonutChart` = `segments`.
- `Plot` = **Cartesian 좌표 그래프**(수학·물리) — `functions: y=f(x)` · `series` · `points`, 원점 축 + 양방향 grid + nice 눈금. 공용 축/스케일은 `internal/chart.ts`.

prop 은 [Playground](./playground.md) 에서 확인한다.

## Next

- [Templates](./templates.md)
