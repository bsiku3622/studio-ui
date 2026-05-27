---
title: Library — Atoms
section: Component Library
status: draft
---

# Library — Atoms

단일 인터랙션 또는 표시 단위 30 종. 자기 root 태그에 한해 raw HTML 1 회 허용.

## Categories

**Interactive (6)** — `Button · IconButton · Field · Chip · NavItem · Link`
**Form (8)** — `Checkbox · Radio · Switch · Slider · Textarea · Rating · Label · HelperText`
**Marker (15)** — `Avatar · IconBox · Badge · Tag · Icon · Spinner · ProgressBar · ProgressRing · Dot · DotButton · Divider · Kbd · Code · StatusIcon · Skeleton`
**Utility (1)** — `Spacer` (flex 컨테이너의 빈 공간)

## Notable

- `Textarea` — Surface 색을 받는 multiline 입력. `Field` 의 자매(color/variant/status/size 동일 축). `autoResize` 로 내용 높이 자동. `TextField multiline` 이 이걸 감싼다.
- `Rating` — 별점. controlled/uncontrolled · `readOnly` 표시 전용. 별 크기는 dot ladder 재사용.
- `IconBox` — 아이콘/글리프를 감싸는 정사각 마커 (`Avatar` 의 사각 자매). 자기 ladder 없이 `height.interaction` 5 단 재사용.
- `DotButton` — 선택 가능한 원형 색 스와치 (`Dot` 의 인터랙티브 짝). `selected`→`solid` · 아니면 `tonal` (링/그림자 하드코딩 없이 색 시스템 variant 가 선택을 표현).
- `Chip` — filter/선택형 pill. default `canvas`·`outline`, `active` 시 `primary tonal`. 색은 resolver 소유.
- `NavItem` — `variant="sidebar"`(pill bg active) / `variant="inline"`(텍스트 색만 active).
- `Avatar`·`Dot` — 자기 토큰 ladder 없이 기존 축 재사용 ([Foundations / Shape](../foundations/shape.md)).

prop · variant · size 는 [Playground](./playground.md) 에서 확인한다.

## Next

- [Molecules](./molecules.md) · [Foundations / Shape](../foundations/shape.md)
