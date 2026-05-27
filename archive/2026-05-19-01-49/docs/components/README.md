# Components

Studio UI 는 82 개의 컴포넌트를 6 레이어에 나누어 제공한다 — Provider 2 + Primitive 5 + Atom 30 + Molecule 22 + Component 19 + Template 4. 각 컴포넌트는 자기 위치가 분명히 정해져 있으며, 그 위치에 맞는 책임만 갖는다.

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

각 레이어는 자기보다 아래 레이어만 사용한다. 레이어의 의미는 [Philosophy](../philosophy.md) · 결정의 근거는 [Theory § 4](../theory.md) 에 있다.

> **현재 상태** — 아래 카탈로그는 시스템이 *보유한* 82 컴포넌트의 전수다. 상세 문서는 **[Primitives](./primitives.md) 한 페이지 (5 개)** 만 작성돼 있고, 나머지는 [§ 개별 페이지 (계획)](#개별-페이지-계획) 에 표시한 향후 자리다. 지금 props 를 확인하려면 타입 정의 또는 `/explorer` (사이트의 storybook) 를 참조한다.

---

## Provider (2)

| 이름 | 책임 |
|---|---|
| `StudioUIProvider` | 앱 단위 설정 (`isDark`·`primaryColor`·`statusColors`). DOM wrapper 없음 — [Start → Provider](../start/provider.md) |
| `ToastProvider` | Toast queue + portal. `useToast()` 가 `show / dismiss / dismissAll` dispatch. 독립 Provider — Toast 필요한 앱만 마운트 |

## Primitives (5)

raw HTML 을 렌더하는 유일한 레이어. 5 개로 고정된다 (`Heading` 은 `Text` 로 흡수 — 시각 위계는 `variant`, 의미 태그는 `as` 로 분리). 5 개 전부 한 페이지에 — **[Primitives](./primitives.md)**.

| 이름 | 책임 |
|---|---|
| `Box` | polymorphic base. layout · shape · color forward |
| `Stack` | vertical flex container |
| `Inline` | horizontal flex container |
| `Grid` | CSS Grid wrapper |
| `Text` | inline / block text — `variant` (위계) ⟂ `as` (태그) |

## Atoms (30)

단일 인터랙션 또는 표시 단위. 자기 root 태그에 한해 raw HTML 1 회 허용.

**Interactive (6)** — `Button` · `IconButton` · `Field` · `Chip` · `NavItem` · `Link`
**Form (8)** — `Checkbox` · `Radio` · `Switch` · `Slider` · `Textarea` · `Rating` · `Label` · `HelperText`
**Marker (15)** — `Avatar` · `IconBox` · `Badge` · `Tag` · `Icon` · `Spinner` · `ProgressBar` · `ProgressRing` · `Dot` · `DotButton` · `Divider` · `Kbd` · `Code` · `StatusIcon` · `Skeleton`
**Utility (1)** — `Spacer` (flex 컨테이너의 빈 공간)

특기 사항 (추가):
- `Textarea` — Surface 색을 받는 multiline 입력. `Field` 의 자매 (color/variant/status/size 동일 축). `autoResize` 로 내용 높이 자동. `TextField multiline` 이 이걸 감싼다.
- `Rating` — 별점. controlled/uncontrolled · `readOnly` 표시 전용. 별 크기는 dot ladder 재사용.
- `IconBox` — 아이콘/글리프를 감싸는 *정사각* 마커 (`Avatar` 의 사각 자매). color/variant/size/radius. 자기 ladder 없이 `height.interaction` 5 단 재사용 — "색 있는 둥근 정사각 안 Icon 1 개" 보일러플레이트 흡수.
- `DotButton` — 선택 가능한 원형 색 스와치 (`Dot` 의 인터랙티브 짝). `selected` → `solid` · 아니면 `tonal` (링/그림자 하드코딩 없이 색 시스템 variant 가 선택 표현). color picker · theme/primary swatch 의 단일 자리.

특기 사항:
- `Chip` — filter/선택형 pill. default `canvas`·`outline`, `active` 시 `primary tonal`. 색은 resolver 소유.
- `NavItem` — `variant="sidebar"` (pill bg active) / `variant="inline"` (텍스트 색만 active, Navbar 가로 배치).
- `Avatar`·`Dot` — 자기 토큰 ladder 없이 기존 축 재사용 ([Shape § 3.7](../systems/shape.md)).

## Molecules (22)

Primitive 와 Atom 의 조합. raw HTML 직접 렌더 금지.

**Container & 통계 (5)** — `Card` · `StatCard` · `AlertBanner` · `EmptyState` · `Toast`
**Form 합성 (5)** — `TextField` · `RadioGroup` · `CheckboxGroup` · `SearchInput` · `FileUpload`
**Navigation (4)** — `Tabs` · `Breadcrumb` · `Pagination` · `Accordion`
**Overlay (6)** — `Popover` · `Tooltip` · `Menu` · `Dropdown` · `Select` · `MultiSelect`
**Date (2)** — `Calendar` · `DatePicker`

> Overlay 6 종은 `Popover` backing 을 공유한다 — scroll-context portal · auto-flip · 2-pass measure. 동작과 한계는 [Reference → Overlay Positioning](../reference/overlay-positioning.md).

특기 사항 (추가):
- `CheckboxGroup` — `Checkbox` 들의 다중선택 그룹. options 데이터 기반 (`Select` 와 같은 정당 — 그룹은 데이터, 개별은 atom). `RadioGroup` 의 multi 짝.
- `FileUpload` — **controlled** dropzone. 파일 *상태* 는 소비자 소유 (`files` / `onFilesChange`) — 업로드·진행률은 도메인 책임이라 `renderTrailing` 슬롯으로 위임. 숨김 input 은 `Box as="input"` (Primitive 경유 — raw HTML 직접 렌더 아님).
- `StatCard` — `padding` prop 추가 (`Card` 와 동일 `ShapeSizes | "none"`, 기본 = Card md). 밀도 높은 stat 그리드에서 `padding="sm"` 으로 조밀화.

## Components (19)

복잡한 상태를 소유할 수 있는 레이어.

**Overlay (4)** — `Modal` · `Drawer` · `CommandPalette` · `NotificationCenter`
**Layout chrome (4)** — `Sidebar` · `Navbar` · `Dock` · `TableOfContents`
**Data (3)** — `Table` · `DataTable` · `FilterPanel`

> `DataTable` `density="compact"` — 행 vertical padding 을 한 단계 조여(md→xs) 행이 많은 데이터 표를 조밀하게. 기본 `comfortable`. 새 수치 토큰 없이 기존 padding ladder 재사용 (`Table.css` 의 `tableCompact` 가 cell padding override).
**Form & Code (3)** — `Form` · `CodeBlock` · `LoadingOverlay`
**Charts & graph (5)** — `LineChart` · `AreaChart` · `BarChart` · `DonutChart` · `Plot`

> Charts 5 종은 **zero-dep SVG** (외부 차트 라이브러리 없음), 색은 `tokens.color.accent` 만, 크기는 `height.layout` ladder(`size` xs–xl). Line/Area/Bar 는 `series: ChartSeries[]` + `categories` 데이터 API. `DonutChart` = `segments`. `Plot` = **Cartesian 좌표 그래프**(수학·물리) — `functions: y=f(x)` · `series` · `points`, 원점 축 + 양방향 grid + nice 눈금. 공용 축/스케일은 `internal/chart.ts` + `chartShared.tsx`(CartesianFrame).

## Templates (4)

레이아웃 전용. 컨텐츠 직접 소유 금지. *Frame 3 아키타입은 *nav chrome 의 종류* 로 가른다 — 같은 nav IA (`FrameNavItem[]`) 가 chrome 축별로 기계적 렌더.

| 이름 | 책임 |
|---|---|
| `AppFrame` | 지속 nav chrome. nav 3 category (`local` 앱 내부 · `global` 앱 사이 · `account` 유저). chrome 5 축 (`desktopSidebar`·`desktopHeaderNav`·`brandNav`·`mobileDrawer`·`mobileDock`) 은 `boolean \| "local" \| "global"` — 어느 category 를 어디에 그릴지. `brand`·`header`·`account` 3 앵커 + `aside`·`navBottom` 슬롯 |
| `PageFrame` | marketing topbar + 문서 스크롤. `<Section>` 시퀀스의 부모 (본문 padding 0) |
| `FocusFrame` | nav 없는 단일 작업 한 칸 (auth·404·paywall). `width` ladder |
| `Section` | PageFrame 의 컨텐츠 단위 — 한 호흡 자리 (96px section padding, full-bleed bg + container) |

---

## 개별 페이지 (계획)

각 컴포넌트의 상세 페이지는 다음 7 섹션 표준을 따른다 ([Primitives](./primitives.md) 페이지가 reference):

1. **Overview** — 한 줄 요약, 어떤 상황에 쓰는가
2. **Usage** — 가장 단순한 예제
3. **Anatomy** — 시각적 구조도 (복합 컴포넌트만)
4. **Props** — 전체 prop 표 + 타입 + 기본값
5. **Examples** — 다양한 사용 예시
6. **Accessibility** — 키보드 · ARIA · 화면 리더 동작
7. **Next** — 관련 페이지

Atom·Molecule·Component·Template 의 개별 페이지 (66 자리) 는 아직 작성 전이다. 작성 전까지 그 자리는 *향후 채워질 자리* 이며, 미작성이 publish 를 막지 않는다 (시스템 본체는 `@studio-ui/core`·`@studio-ui/web`). 진척 추적은 `/reports` 앱 *Future Plans* 의 `demos` · `tests` (repo 루트 `reports/plans/`).

## Phase 3 (미구현 컴포넌트)

코드 자체가 미구현인 약 17 자리 — *향후 계획*. (`Textarea`·`Rating`·`IconBox`·`DotButton`·`FileUpload`·`CheckboxGroup`·`StatCard padding`·`DataTable density`·`LineChart`·`AreaChart`·`BarChart`·`DonutChart`·`Plot` 은 구현 완료 → 위 카탈로그로 이동)

| 카테고리 | 추가 예정 |
|---|---|
| Atom | — |
| Molecule | Steps · Timeline · CommandItem · NotificationItem · AvatarGroup · ContextMenu · ListItem |
| Component | BottomSheet · BottomNavigation · ChatList · ChatMessage · ResizablePanel · SplitPane · ThemePresetSwitcher · TokenInspector · ComponentInspector |
| Template | HeroSection · FeatureSection · PricingSection · CTASection · FAQSection · TestimonialSection · Footer |

---

## Next

- 색·모양·움직임의 결정 → [Systems](../systems/color.md)
- 처음 화면 만들기 → [Start → First Screen](../start/first-screen.md)
- 컴포넌트를 추가하는 절차 → [Contributing](../contributing.md)
