---
title: Library — Molecules
section: Component Library
status: stable
---

# Library — Molecules

Primitive 와 Atom 의 합성이다. 22 종을 제공한다. Molecule 부터는 raw HTML 을 직접 렌더하지 않는다. 모든 시각적 요소는 Primitive 또는 Atom 을 거친다.

Molecule 의 자기 정체성은 *여러 단위 부품의 합* 이다. 라벨 + 입력 + 헬퍼 텍스트가 한 단위로 묶이거나 (`TextField`), 트리거 + 패널이 묶이거나 (`Popover`), 옵션 배열이 한 묶음의 라디오로 펼쳐진다 (`RadioGroup`). 단일 단위로는 Atom 이고, 합쳐진 단위는 Molecule 이다.

> prop 시그니처 정본은 [Playground](./playground.md). overlay 의 위치 계산 · portal · 2-pass measure 같은 내부 메커니즘은 [Developer Docs](/developer-docs) 에서 다룬다.

## Categories

22 개 Molecule 은 책임으로 5 분류된다.

- **Container · 통계 (5)** — 컨텐츠를 담거나 수치를 표시.
- **Form 합성 (5)** — 폼 Atom 의 라벨 + 헬퍼 묶음.
- **Navigation (4)** — 같은 평면 내의 길찾기.
- **Overlay (6)** — 떠 있는 면.
- **Date (2)** — 날짜 선택.

## Container · 통계

| Component | One-liner |
|---|---|
| [`Card`](./molecules/card.md) | 면 컨테이너 — `Box` 를 감싼 얇은 wrapper (elevated · md padding · md radius · sm shadow · clip) |
| [`StatCard`](./molecules/stat-card.md) | 수치 표시 카드 — `label · value · delta · subtext` 4 부품 |
| [`AlertBanner`](./molecules/alert-banner.md) | 페이지에 박혀있는 알림 배너 (status tonal 면 + `StatusIcon` + title/body/action) |
| [`EmptyState`](./molecules/empty-state.md) | 빈 화면 placeholder (icon · title · description · action 4 부품) |
| [`Toast`](./molecules/toast.md) | 떠 있는 일시적 알림 (status icon + title/description + close, `duration` 자동 dismiss) |

## Form 합성

폼 Atom 을 라벨 · 헬퍼 · 그룹과 묶는 5 종이다. 폼 페이지에서 실제로 합성해 쓰는 단위는 대부분 이 5 종이다.

| Component | One-liner |
|---|---|
| [`TextField`](./molecules/text-field.md) | 라벨 + 입력 + 헬퍼 텍스트 묶음 (`multiline=true` 면 내부에 `Textarea`) |
| [`RadioGroup`](./molecules/radio-group.md) | `Radio` atom 들을 묶는 단일 선택 그룹 (context 전파) |
| [`CheckboxGroup`](./molecules/checkbox-group.md) | `Checkbox` atom 의 다중 선택 그룹 (options 데이터 기반) |
| [`SearchInput`](./molecules/search-input.md) | 검색 전용 입력 (좌측 search icon + 입력 + 우측 clear 버튼) |
| [`FileUpload`](./molecules/file-upload.md) | Controlled dropzone (파일 상태는 소비자가 소유) |

## Navigation

같은 평면 내에서의 길찾기 컴포넌트다. 다른 평면 (앱 chrome) 으로의 길찾기는 Components 레이어의 `Sidebar` · `Navbar` · `Dock` 가 맡는다.

| Component | One-liner |
|---|---|
| [`Tabs`](./molecules/tabs.md) | 같은 평면 안에서 나란한 섹션 토글 (WAI-ARIA Tabs 패턴) |
| [`Breadcrumb`](./molecules/breadcrumb.md) | 계층 경로를 한 줄로 펼쳐 현재 위치 표시 |
| [`Pagination`](./molecules/pagination.md) | 페이지 번호 + prev/next 컨트롤 (1-based index) |
| [`Accordion`](./molecules/accordion.md) | 수직으로 쌓인 접고 펴는 섹션 목록 (`multiple` 옵션) |

## Overlay

떠 있는 면을 만드는 6 종이다. 모두 `Popover` 의 위치 계산 backing 을 공유한다. scroll-context 인지 · auto-flip · 2-pass measure 가 한 곳에 모여 있고, 6 종은 *Popover 와 그 위의 5 표현* 이다.

| Component | One-liner |
|---|---|
| [`Popover`](./molecules/popover.md) | 떠 있는 면의 base — portal + 좌표 측정 + auto-flip 메커니즘 |
| [`Tooltip`](./molecules/tooltip.md) | hover/focus 로 떠오르는 짧은 텍스트 hint |
| [`Menu`](./molecules/menu.md) | 수직으로 쌓이는 액션 리스트 (WAI-ARIA Menu 패턴) |
| [`Dropdown`](./molecules/dropdown.md) | Field 모양 trigger + Popover 의 generic 합성 |
| [`Select`](./molecules/select.md) | 폼 값 단일 선택 콤보박스 (ARIA 1.2 combobox + listbox) |
| [`MultiSelect`](./molecules/multi-select.md) | 폼 값 다중 선택 콤보박스 (선택값은 trigger 안에 `Tag` 로 표시) |

## Date

| Component | One-liner |
|---|---|
| [`Calendar`](./molecules/calendar.md) | 월 단위 날짜 그리드 (정적 컴포넌트 · prev/next 항해) |
| [`DatePicker`](./molecules/date-picker.md) | Field trigger + Popover + `Calendar` 합성 (Dropdown 의 date 버전) |

## Next

- [Components](./components.md) — 19 종 상태 보유 컴포넌트
- [Foundations / Interaction](../foundations/interaction.md) — focus · keyboard · overlay 동작
- [Playground](./playground.md) — 라이브 prop 탐색
