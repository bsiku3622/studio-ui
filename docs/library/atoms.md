---
title: Library — Atoms
section: Component Library
status: stable
---

# Library — Atoms

단일 인터랙션 또는 표시 단위다. 32 종을 제공한다. 자기 root 태그에 한해 raw HTML 1 회를 허용한다. Atom 보다 위 레이어는 raw HTML 을 직접 렌더하지 않는다.

각 Atom 은 Primitive 의 합성에 raw root 한 번을 더한 모양이다. Color · Shape · Layout prop 은 Box 와 같은 어휘를 forward 받는다. Atom 의 자기 정체성은 *어떤 인터랙션 또는 표시* 인가에 있다.

> prop 시그니처의 라이브 정본은 [Playground](./playground.md). 시스템 차원의 색 · 모양 · a11y 어휘는 Foundations 가 정본이다.

## Categories

32 개 Atom 은 책임으로 5 분류된다.

- **Interactive (6)** — 사용자가 누르거나 입력하는 단일 단위.
- **Form (8)** — 폼 입력의 단위 부품.
- **Marker (15)** — 상태 · 정체 · 진행을 표시하는 단위.
- **Utility (1)** — 다른 분류에 속하지 않는 도구.
- **Brand (2)** — Studio Baeks · Studio UI 워드마크.

## Interactive

사용자 입력을 받는 단일 컨트롤이다. 모두 키보드 접근과 focus 링을 시스템 기본으로 가진다.

| Component | One-liner |
|---|---|
| [`Button`](./atoms/button.md) | 주요 인터랙티브 atom — 사용자가 액션을 트리거하는 기본 단위 |
| [`IconButton`](./atoms/icon-button.md) | 아이콘만 있는 정사각 버튼 (`height.interaction` ladder) |
| [`Field`](./atoms/field.md) | 한 줄 텍스트 입력 — surface 색을 받는 유일한 interactive atom |
| [`Chip`](./atoms/chip.md) | 토글 가능한 pill 형 액션 (`active` 시 `primary plain` 으로 전환) |
| [`NavItem`](./atoms/nav-item.md) | 단일 네비게이션 행 (sidebar block · inline 두 variant) |
| [`Link`](./atoms/link.md) | 시맨틱 anchor — text variant 는 부모 `Text` 컨텍스트가 결정 |

## Form

폼 입력 단위 부품이다. 자체로도 쓰지만 대부분 Molecule (`TextField` · `RadioGroup` · `CheckboxGroup` 등) 에 합성되어 라벨 · 헬퍼와 함께 등장한다.

| Component | One-liner |
|---|---|
| [`Checkbox`](./atoms/checkbox.md) | 다중 선택 폼 입력 (16px atom intrinsic — `size` prop 없음) |
| [`Radio`](./atoms/radio.md) | 여러 옵션 중 하나만 선택하는 폼 입력 |
| [`Switch`](./atoms/switch.md) | 단일 boolean 토글 (32×18 atom intrinsic) |
| [`Slider`](./atoms/slider.md) | range 입력 (track 6px · thumb 16px) |
| [`Textarea`](./atoms/textarea.md) | 여러 줄 텍스트 입력 — `Field` 의 multiline 자매 (`autoResize`) |
| [`Rating`](./atoms/rating.md) | 별점 입력 (각 별이 `<button role="radio">`) |
| [`Label`](./atoms/label.md) | 폼 라벨 (`required` 시 terracotta `*` 표식) |
| [`HelperText`](./atoms/helper-text.md) | 폼 입력 아래 보조 텍스트 (`status` 색 · `aria-describedby` 연결용 `id`) |

## Marker

상태 · 정체 · 진행을 시각적으로 표시한다. 인터랙션이 없는 경우 (`Badge` · `Tag` · `Dot` 등) 와 인터랙션 짝이 있는 경우 (`Dot` ↔ `DotButton`) 가 섞여 있다.

| Component | One-liner |
|---|---|
| [`Avatar`](./atoms/avatar.md) | 사람·엔티티 정체를 표시하는 둥근 사각 마커 |
| [`IconBox`](./atoms/icon-box.md) | 아이콘을 감싸는 정사각 마커 (Avatar 의 사각 자매) |
| [`Badge`](./atoms/badge.md) | 작은 메타데이터 표식 (카운트 · 플래그 · 상태 라벨) |
| [`Tag`](./atoms/tag.md) | 분류 라벨 (카테고리 · 태그 · 필터 결과) |
| [`Icon`](./atoms/icon.md) | SVG 아이콘 atom (`viewBox="0 0 24 24"` 내부 geometry) |
| [`Spinner`](./atoms/spinner.md) | 회전하는 indeterminate 진행 표시 |
| [`ProgressBar`](./atoms/progress-bar.md) | 가로 진행 막대 (`value / max` 비율 · 6px atom intrinsic) |
| [`ProgressRing`](./atoms/progress-ring.md) | 원형 진행 링 (Icon · Spinner 와 같은 5단 ladder) |
| [`Dot`](./atoms/dot.md) | 작은 원형 표식 (presence · activity · 읽지 않음 점) |
| [`DotButton`](./atoms/dot-button.md) | 선택 가능한 원형 색 swatch (`Dot` 의 인터랙티브 짝) |
| [`Divider`](./atoms/divider.md) | 구분선 (`semantic.border` 색의 1px 라인) |
| [`Kbd`](./atoms/kbd.md) | 키보드 키 표기 (네이티브 `<kbd>`, 18px 고정 height) |
| [`Code`](./atoms/code.md) | 인라인 코드 — 네이티브 `<code>` · monospace · border 없음 |
| [`StatusIcon`](./atoms/status-icon.md) | status 별 표준 아이콘 geometry (error · warning · success · info) |
| [`Skeleton`](./atoms/skeleton.md) | 로딩 placeholder (`surface.subtle` + opacity pulse) |

## Utility

| Component | One-liner |
|---|---|
| [`Spacer`](./atoms/spacer.md) | flex 컨테이너의 빈 공간을 차지하는 atom (내부 `grow=true` 빈 Box) |

`Spacer` 는 `<Inline>` 또는 `<Stack>` 안의 자식 사이에 끼워 비대칭 push 를 표현한다. `Inline` 의 좌우 분리에 가장 자주 쓰인다.

## Brand

Studio Baeks · Studio UI 의 워드마크다. 일반 `Text` 처럼 쓰되 마크 디자인(Bricolage display · weight 450/800 대비 · terracotta 정원 마침표)은 항상 고정이다. `variant` 는 `Text` 와 *같은 어휘* (display~overline) 로 크기만 결정한다.

| Component | One-liner |
|---|---|
| [`StudioBaeksLogo`](./atoms/studio-baeks-logo.md) | Studio Baeks 부모 브랜드 워드마크 (단일 형태 · weight 800 · terracotta 정원 마침표) |
| [`StudioUILogo`](./atoms/studio-ui-logo.md) | Studio UI 디자인 시스템 워드마크 (3 type — default · npm · npm-inline) |

브랜드 자산의 *왜* 와 정책(SB 1:1 favicon · README 배너 · OG card 등) 은 [Foundations / Editorial Identity / Brand marks](../foundations/editorial-identity.md#brand-marks--브랜드-자산의-자리) 에서 다룬다.

## Next

- [Molecules](./molecules.md) — Atom 합성 22 종
- [Foundations / Shape](../foundations/shape.md) — size · ladder 정본
- [Playground](./playground.md) — 라이브 prop 탐색
