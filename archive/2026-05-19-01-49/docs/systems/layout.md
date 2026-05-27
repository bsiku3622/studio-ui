# Layout System

이 문서는 5 시스템 (Color, Shape, Motion, Interaction, **Layout**) 중 Layout의 결정 을 다룬다. 수치는 [Values § Layout](../reference/values.md), 구현 청사진은 [Spec](../reference/spec.md), 왜 의 전체 합의는 [Theory § 3](../theory.md) 에 있다.

---

## 1. 답하는 질문

> 이 컴포넌트가 공간 안에서 어디에, 얼마나, 어떻게 자리하는가.

Shape가 내 모양 을 정의한다면 Layout은 내 위치 를 정의한다. 두 시스템은 값 어휘는 공유할 수 있어도 (Shape ladder → Layout inset) prop responsibility 는 별개다.

| 시스템 | 질문 | 예 |
|---|---|---|
| Shape | 내 모양은? | `padding="md"`, `radius="md"`, `gap="md"` |
| Layout | 내 위치는? | `width="md"`, `position="fixed"`, `inset="md"`, `grow`, `clip` |

prop 이름이 같은 단어를 쓰더라도 (`padding="md"` vs `inset="md"`) 의미하는 책임 시스템 이 다르다.

---

## 2. 권한 인벤토리

Layout 시스템이 정의하는 권한은 8 영역이다.

| 영역 | 권한 | 어디서 발현 |
|---|---|---|
| **자기 크기** | `width`, `height`, `minWidth`, `maxWidth`, `minHeight` | 모든 컴포넌트 (Templates 제외) — Box-level forward |
| **자기 위치** | `position`, `inset`, `insetTop`, `insetRight`, `insetBottom`, `insetLeft`, `zIndex` | 모든 컴포넌트 |
| **자기 기울기** | `tilt` | 모든 컴포넌트 — 회전 transform (데코 배치) |
| **자기 흐름** | `grow`, `shrink`, `selfAlign`, `colSpan` | 모든 컴포넌트 — 부모가 flex/grid일 때만 발현 (`colSpan` 은 부모 Grid 한정) |
| **자기 container 권한** | `clip`, `scroll` | 모든 컴포넌트 — 자식 overflow 처리 |
| **자기 출현** | `srOnly` | 모든 컴포넌트 — sr-only (시각 0 점유 + a11y tree 존속) |
| **Responsive 적응** | 모든 Box-level prop 이 `ResponsiveValue<T>` 받음 — `mobile · tablet · desktop` 3 단 | 모든 컴포넌트 — viewport parity |
| **자식 배치 모드** | `align`, `justify`, `wrap` (Stack/Inline), `columns`, `rows`, `rowGap`, `columnGap` (Grid) | Stack, Inline, Grid의 자기 정체성. forward되지 않는다 |
| **layout chrome** | `appShellHeaderHeight`, `sidebarWidth`, `modalMaxWidth` | 해당 컴포넌트 내부 전용. prop 노출 X |
| **layout section** | `padding`, `gap` (96px Marketing 호흡) | Section template 전용. prop 노출 X |

권한 #1 ~ #5는 **Box-level layout prop** 이다. `LayoutableProps` 타입에 모이며, Templates 제외 모든 컴포넌트가 forward한다.

권한 #6 (Responsive 적응) 은 cross-cutting. #1~#5 의 모든 prop 이 단일 값 또는 viewport 객체 값을 받는다. 자세히는 § 4.5.

권한 #7 은 **display-mode 권한** 이다. Primitive의 자기 정체성 이다. `<Avatar columns={3}>` 같은 호출은 의미가 없으므로 forward하지 않는다.

권한 #8 (layout chrome) · #9 (layout section) 은 **template 내부 전용** 이다. 컴포넌트가 자기 .css.ts 에서 import 하는 사적 상수 다. 사용자에게는 prop 으로 노출되지 않는다.

---

## 3. Forward 정책

> Templates 제외 모든 컴포넌트가 Box-level layout prop을 forward한다.

각 컴포넌트의 root가 `Box` 또는 `Box` 상속 Primitive이며, `LayoutableProps` 를 spread하여 적용한다. 사용자는 어디서든 동일한 어휘로 layout을 결정한다.

| 레이어 | forward | 이유 |
|---|---|---|
| Primitives (Box, Stack, Inline, Grid, Text, Heading) | ✓ | Box의 prop 합집합이다. Text/Heading도 root를 Box화한다. |
| Atoms (Button, Chip, Avatar, ...) | ✓ | demo가 `<Chip flex:1>` 등으로 직접 증언한다. wrapping 없이 Atom이 layout을 결정한다. |
| Molecules (Card, StatCard, ...) | ✓ + 자기 default | Card는 `clip` default `true` 다 (radius 있는 컨테이너의 기본 보호). 사용자가 override할 수 있다. |
| Components (Modal, Sidebar, Table) | ✓ + 자기 default | Modal은 `position="fixed"` 자기 default를 가지며, override할 수 있다. |
| Templates (*Frame) | ✗ | 자기가 최상위 layout 주인이다. 부모 흐름 안에 들어갈 일이 없다. |

### display-mode prop의 소속

`align`, `justify`, `wrap` 은 **Stack/Inline의 자기 정체성** 이고, `columns`, `rows`, `rowGap`, `columnGap` 은 **Grid의 자기 정체성** 이다. 이 prop들은 Box의 합집합에 포함되지 않으며 해당 Primitive에서만 등장한다.

Stack과 Inline의 `wrap` 은 대칭으로 둘 다 보유한다. Inline만 `align` 에 `baseline` 을 추가한다 (text vertical alignment).

---

## 4. 어휘 (Vocabulary)

### 4.1 자기 크기 — `width`, `height`, `minWidth`, `maxWidth`, `minHeight`

두 어휘 종류의 합집합이다. width와 height가 대칭이다.

**intent** (scale-free 동작 키워드, width/height 공통)

| key | CSS |
|---|---|
| `full` | `100%` |
| `auto` | `auto` |
| `fit` | `fit-content` |
| `min` | `min-content` |
| `max` | `max-content` |
| `screen` | `100vw` (width), `100vh` (height) |

**ladder** (절대값 5 단, width/height 각자)

`xs`, `sm`, `md`, `lg`, `xl` — 값은 width와 height가 서로 다르다. 자세히는 [Values § Layout](../reference/values.md) 에 있다.

> **flex 컬럼 min-width 는 이 ladder 가 답** — squish 방지용 임의 `minWidth: "13rem"` 류는 안 쓴다. 가장 가까운 ladder 단(`minWidth="lg"` 등)으로 snap 한다. 임의 px 컬럼 폭은 시스템 위반이며, *새 토큰을 만드는 게 아니라 ladder 로 흡수* 하는 것이 모델의 의도다 (한 호흡 절대값). ladder 사이에 끼는 값은 디자인을 ladder 쪽으로 당긴다.

### 4.2 자기 위치 — `position`, `inset`, `zIndex`

`position`: `relative`, `absolute`, `fixed`, `sticky` (static은 default — prop을 안 주는 것과 동치).

`inset` + 4 단변 (`insetTop`, `insetRight`, `insetBottom`, `insetLeft`) — 값 어휘는 `ShapeSizes | "0"` 이다. Shape ladder를 재사용한다 (시스템 간 값 차용).

`zIndex`: tier token 6 단이다. literal number는 노출하지 않는다.

| tier | 용도 |
|---|---|
| `base` | 흐름 안 default |
| `raised` | hover, subtle elevation |
| `sticky` | sticky header, navigation |
| `overlay` | dropdown, tooltip, user floating panel |
| `modal` | Modal, Dialog |
| `toast` | Toast, 최상위 알림 |

### 4.2b 자기 기울기 — `tilt`

요소가 공간에 *앉는 각도*. `position`/`inset`/`zIndex`와 같은 "자기 위치" 가족 — 모양(Shape)이 아니라 배치(Layout)다. editorial 도판·데코 카드처럼 *손으로 놓은 듯한* 배치에 쓴다 (기능 회전 아님).

3 단 magnitude × 부호로 방향: `xs`(1°), `sm`(2°), `md`(3°), 그리고 반시계는 `-xs`, `-sm`, `-md`. `position` keyword처럼 CSS var 인디렉션 없이 degree literal을 직접 emit하며, 단일 출처는 `LAYOUT_TILT_DEGREES` 상수다 (수치는 reference/values.md §7.5b).

```tsx
<Box tilt="-md">…</Box>   // 반시계 3°
<Card tilt="sm">…</Card>  // 시계 2° (모든 컴포넌트가 forward)
```

### 4.3 자기 흐름 — `grow`, `shrink`, `selfAlign`, `colSpan`

`grow`: `boolean`. true → `flex: 1` 효과 (남은 공간 차지). 비율 grow는 미지원이다 (필요시 Grid `columns="1fr 2fr"` 으로 표현).

`shrink`: `boolean`. default는 `true` 다 (CSS 기본). `false` 가 줄어들지 마라 명령이다.

`selfAlign`: `start`, `center`, `end`, `stretch`, `baseline` — Stack/Inline의 ALIGN_INLINE 어휘를 재사용한다. 부모 align을 override한다.

`colSpan`: `number` (1..12). 부모 `Grid` 에서 차지할 column 수 — grid 자식 자리. `grid-column: span N` 을 emit (`studio-ui-layout-col-span-{n}`). ResponsiveValue 지원 (`colSpan={{ mobile: 12, desktop: 7 }}`). 부모가 Grid 가 아니면 무효 (grid item 한정). 비대칭 split(8/4, 7/5)·sidebar+main 같은 grid 분할의 시스템 답 — inline `style={{ gridColumn }}` 폐기.

### 4.4 자기 container 권한 — `clip`, `scroll`

`clip`: `boolean` — true → `overflow: hidden`. radius가 있는 컨테이너의 자식 clipping이다. Card는 default `true` 다.

`scroll`: `none`, `y`, `x`, `both` — default는 `none` 이다. scroll이 켜진 경우 clip은 무의미하다 (scroll 우선).

scroll이 켜진 축은 `overscroll-behavior: contain`을 항상 동봉한다 — 끝에 닿았을 때 부모로 스크롤 체이닝(바운스 중첩)이 전파되지 않는 것이 모든 scroll container의 기본값이다. opt-out 없음 — 시스템이 한 번 정한다.

### 4.5 Responsive — ResponsiveValue (viewport parity)

모든 Layoutable prop 은 `T | Partial<Record<Breakpoint, T>>` 받음. Breakpoint 어휘는 `mobile · tablet · desktop`.

```ts
type ResponsiveValue<T> = T | Partial<Record<"mobile" | "tablet" | "desktop", T>>;
```

| breakpoint | 범위 | CSS 진입 |
|---|---|---|
| `mobile` | < 768px | base (no `@media`) |
| `tablet` | 768~1279px | `@media screen and (min-width: 768px)` |
| `desktop` | ≥ 1280px | `@media screen and (min-width: 1280px)` |

**cascading 메커니즘.** `mobile` 은 base — 작은 viewport 가 default. `tablet`/`desktop` 은 큰 viewport override. 단일 값은 모든 viewport (base 클래스 만 emit, @media 없음).

**class 명명.** `studio-ui-layout-{?bpPrefix-}{root}` — bp 가 root 앞.

| 입력 | emit |
|---|---|
| `width="lg"` | `.studio-ui-layout-width-lg` (base, no @media) |
| `width={{ mobile: "full" }}` | `.studio-ui-layout-width-full` (base — mobile 키도 base) |
| `width={{ tablet: "lg" }}` | `.studio-ui-layout-tablet-width-lg` (@media 768+) |
| `width={{ mobile: "full", desktop: "lg" }}` | base + `.studio-ui-layout-desktop-width-lg` |

**시스템 정체성.** viewport parity — 어느 viewport 도 시스템의 default 가 아니다. CSS 메커니즘이 cascading 일 뿐, 사용자는 어디서 시작해도 자기 값을 선언 가능. "mobile 이 base" 라고 시스템이 말하지 않음.

### 4.6 자기 출현 — `srOnly`

`srOnly`: `boolean` — true → 시각 0 점유, a11y tree 엔 존속 (sr-only). icon-only 버튼의 label, live region, landmark 명명 같은 스크린리더 전용 텍스트 용도.

시스템 어휘는 sr-only 한 가지만 다룬다.
- 완전 부재 (`display: none`) 는 React 의 `{cond && <X />}` 가 자연 어휘.
- 시각만 보임 (`aria-hidden="true"`) 은 HTML attribute — Box 가 HTMLAttributes 를 forward 하므로 그대로 적힘.
- 공간 유지 + 숨김 (`visibility: hidden`) 의 실수요는 `Skeleton` atom 이 답함.

CSS recipe 는 position+clip+size 의 공간 0-점유 singularity. position/size 가 Layout 어휘이므로 책임 시스템이 Layout 이다.

### 4.7 자식 배치 모드 — Stack/Inline/Grid의 자기 정체성

| Primitive | display | 고유 prop |
|---|---|---|
| Stack | `flex; flex-direction: column` | `align (start/center/end/stretch)`, `justify (start/center/end/between/around/evenly)`, `wrap` |
| Inline | `flex; flex-direction: row` | `align (+ baseline)`, `justify`, `wrap` |
| Grid | `grid` | `columns`, `rows`, `rowGap`, `columnGap` |

`align` 과 `justify` 모두 `evenly` 를 보유한다 (CSS `space-evenly`). `between` 과 `around` 와 대칭이 완성된다.

**ResponsiveValue 어휘.** 이 prop 들도 모두 `ResponsiveValue<T>` — `align={{ mobile: "start", desktop: "center" }}` · `columns={{ mobile: 1, tablet: 2, desktop: 4 }}` 같은 viewport 별 선언 가능. forward 는 여전히 안 됨 (자기 정체성).

**emit 채널 두 종류.**

| prop 종류 | 메커니즘 | 클래스 명명 |
|---|---|---|
| `align · justify · wrap` (enum) | pure className | `studio-ui-flex-{?bp-}{root}` (Pass 6) |
| `rowGap · columnGap` (ShapeSizes enum) | pure className | `studio-ui-grid-{?bp-}{root}` (Pass 7) |
| `columns · rows` (`number \| string` — 사용자 자유) | CSS custom property + `.studio-ui-grid` 의 `@media` fallback chain | base 클래스 1 개 + inline style 의 `--studio-ui-grid-template-{cols/rows}-{bp}` |

columns/rows 가 inline style 을 쓰는 이유 — 값이 enum 아닌 자유 입력이라 className 으로 enum 불가. 그러나 *값 = 사용자 입력* 이고 *적용 = `@media` 안의 클래스* 이므로 절대 규칙 2 ("토큰 값 inline 주입 금지") 와 충돌하지 않는다 — 토큰이 아니라 사용자 데이터.

### 4.8 Layout chrome — 컴포넌트 내부 전용

| 키 | 값 | 용도 |
|---|---|---|
| `appShellHeaderHeight` | 3.5rem, 56px | *Frame top header (키 이름은 호환 유지) |
| `sidebarWidth` | 15rem, 240px | Sidebar 가로 |
| `modalMaxWidth` | 37.5rem, 600px | Modal 최대 너비 |

이 값들은 `tokens.layout.chrome.X` 로 참조한다. 해당 컴포넌트 .css.ts만 접근할 수 있다. width prop의 값 어휘로는 노출되지 않는다. "sidebar width와 modal max width 중 어느 게 큰가" 같은 컴포넌트 카탈로그 의존 명명 을 prop 어휘에서 제거하기 위함이다.

### 4.9 Layout section — Marketing 호흡 (Section template 전용)

| 키 | 값 | 용도 |
|---|---|---|
| `padding` | 6rem, 96px | section block padding (잡지 표지 호흡) |
| `gap` | 6rem, 96px | section 안 묶음 사이 |

이 값들은 `tokens.layout.section.X` 로 참조한다. **Section template 만** 직접 호출. Box prop 어휘 (ShapeSizes 5단) 에 노출되지 않음 — Marketing 의 압도적 한 호흡 이 일반 컴포넌트 padding ladder 와 섞이면 5단 ladder 의 정체성이 깨진다. 두 축은 직교.

### 4.10 비-flex/grid 컨테이너의 자기 어휘 — 시스템 어휘 격리

Layout 의 `width` · `grow` 어휘는 flex item 의 어휘다. `display: table-cell` 같은 flex 가 아닌 컨테이너 에서는 동작 메커니즘이 다르므로, 같은 prop 이름을 빌려쓰면 겉만 같고 속은 다른 거짓말이 된다.

해법: 비-flex/grid 컨테이너 는 자기 어휘를 정의한다. Layout 시스템과 닫혀있다.

| 컴포넌트 | 어휘 | 비고 |
|---|---|---|
| DataTable | `column.width: LayoutLadderSize \| "fill"` | colgroup 의 `<col>` 으로 번역. ladder = 절대 폭, `"fill"` = 남는 공간 균등 분배. 한 column 이라도 명시되면 `table-layout: fixed` 로 전환 |

값 어휘 (`xs..xl`, `LayoutLadderSize`) 는 Layout 의 ladder 를 재사용 하되, 의미는 DataTable 안에서 닫혀 있다 — 같은 `width="md"` 가 Box 에서는 flex item 의 절대 폭, DataTable column 에서는 colgroup `<col>` 의 절대 폭. 값 어휘는 일관, 구현 메커니즘은 별개.

비율 grow (`fill 1 : fill 2`) 는 미지원. 필요해지면 DataTable 자기 어휘 로 확장 (`width: { fill: 2 }` 같은). Layout 의 `grow` 어휘는 boolean 으로 유지.

### 4.11 비-시스템 · 페이지 크롭 합성 (의도적 제외)

specimen 을 프레임보다 크게 보여주는 *크롭/포스터* (고정창 + `overflow:hidden` + `transform: scale()` + radial-gradient mask) 는 **토큰 facet 으로 만들지 않는다**. 이유:

- 크롭은 *art direction* 이지 컴포넌트의 형태/배치 결정이 아니다 — `tilt`(이산 ladder) · `colSpan`(정수) 처럼 깔끔한 단일 축이 아니라 창크기·scale·mask origin·fade 등 여러 knob 의 묶음이다. facet 화하면 **최소 선택 원칙**(API 결정은 "개발자가 고를 게 줄었는가")에 정면으로 역행한다.
- 사용처가 희소하고 (현재 ExplorerIndex Tile · HomePage cover) 각자 art 가 다르다. 공통 추상은 거짓 일반화다.

대신 규율: 크롭 치수·scale·mask 는 **호출 모듈 한 곳의 의도-명명 상수**로만 둔다 (`TILE_STAGE_H`, `COVER_CROP` 처럼) — 매직넘버 산재 금지. position/inset/clip 등 *시스템으로 표현 가능한 부분*은 반드시 Layout prop 사용. 이것이 "확장, 우회 금지" 의 올바른 적용 — 표현 가능한 건 시스템으로, 표현하면 시스템이 망가지는 art 는 명명 상수로 격리.

---

## 5. 네이밍 규약

[Naming](../reference/naming.md) 의 시스템 전체 규약 안에 들어간다. Layout 시스템 특유의 규칙은 다음과 같다.

| 구분 | 규칙 | 예시 |
|---|---|---|
| VALUES const | UPPER_SNAKE + `~~_VALUES` | `LAYOUT_WIDTH_LADDER`, `LAYOUT_HEIGHT_LADDER`, `LAYOUT_SIZE_INTENTS`, `LAYOUT_Z_TIERS`, `LAYOUT_POSITIONS`, `LAYOUT_CHROME`, `LAYOUT_SECTION` |
| 상수 배열 | UPPER_SNAKE | `LAYOUT_SIZE_INTENT_KEYS`, `LAYOUT_Z_TIER_KEYS`, `LAYOUT_POSITION_KEYS`, `LAYOUT_LADDER_SIZES` |
| 타입 | PascalCase | `LayoutWidthLadder`, `LayoutHeightLadder`, `LayoutSizeIntent`, `LayoutWidth`, `LayoutHeight`, `LayoutZIndex`, `LayoutPosition`, `LayoutInsetSize`, `LayoutScrollAxis`, `LayoutableProps` |
| Resolver | camelCase + `resolveXxxClass()` | `resolveLayoutClass(layoutProps)` |
| CSS class | kebab + `studio-ui-layout-` prefix | `.studio-ui-layout-width-full`, `.studio-ui-layout-z-overlay`, `.studio-ui-layout-position-fixed`, `.studio-ui-layout-clip`, `.studio-ui-layout-grow` |
| CSS var | kebab + `--studio-ui-layout-` prefix | `--studio-ui-layout-width-md`, `--studio-ui-layout-z-modal`, `--studio-ui-layout-sidebar-width` |

---

## 6. 빌드 타임 → CSS 출력

`web/styles/theme.css.ts` 의 Layout pass다 (자세히는 [Spec](../reference/spec.md) 에 있다).

```css
/* :root — Layout var emit */
:root {
  /* width / height intent */
  --studio-ui-layout-width-full:    100%;
  --studio-ui-layout-width-screen:  100vw;
  --studio-ui-layout-height-screen: 100vh;
  /* ... */

  /* width / height ladder */
  --studio-ui-layout-width-md:  10rem;
  --studio-ui-layout-height-md: 12rem;
  /* ... × 5 sizes × 2 axes */

  /* zIndex tier */
  --studio-ui-layout-z-base:    0;
  --studio-ui-layout-z-raised:  10;
  --studio-ui-layout-z-sticky:  20;
  --studio-ui-layout-z-overlay: 30;
  --studio-ui-layout-z-modal:   40;
  --studio-ui-layout-z-toast:   50;

  /* chrome */
  --studio-ui-layout-app-shell-header-height: 3.5rem;
  --studio-ui-layout-sidebar-width:           15rem;
  --studio-ui-layout-modal-max-width:         37.5rem;
}

/* width / height intent classes */
.studio-ui-layout-width-full   { width: var(--studio-ui-layout-width-full); }
.studio-ui-layout-height-screen { height: var(--studio-ui-layout-height-screen); }

/* width / height ladder classes */
.studio-ui-layout-width-md   { width: var(--studio-ui-layout-width-md); }
.studio-ui-layout-height-md  { height: var(--studio-ui-layout-height-md); }
/* ... × 5 sizes × min/max variants */

/* position classes */
.studio-ui-layout-position-relative { position: relative; }
.studio-ui-layout-position-fixed    { position: fixed; }
/* ... */

/* inset classes (using shape padding tokens for values) */
.studio-ui-layout-inset-md       { top: var(--studio-ui-shape-padding-md); right: ...; }
.studio-ui-layout-inset-top-md   { top: var(--studio-ui-shape-padding-md); }
/* ... × 4 variants × 5 sizes + "0" */

/* zIndex classes */
.studio-ui-layout-z-overlay { z-index: var(--studio-ui-layout-z-overlay); }
/* ... × 6 tiers */

/* grow / shrink / selfAlign */
.studio-ui-layout-grow      { flex: 1; }
.studio-ui-layout-no-shrink { flex-shrink: 0; }
.studio-ui-layout-self-align-center { align-self: center; }
/* ... × 5 selfAlign values */

/* clip / scroll */
.studio-ui-layout-clip       { overflow: hidden; }
.studio-ui-layout-scroll-y   { overflow-y: auto; overscroll-behavior-y: contain; }
.studio-ui-layout-scroll-x   { overflow-x: auto; overscroll-behavior-x: contain; }
.studio-ui-layout-scroll-both { overflow: auto; overscroll-behavior: contain; }

/* srOnly — 자기 출현 (sr-only) */
.studio-ui-layout-sr-only {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0, 0, 0, 0); clip-path: inset(50%);
  white-space: nowrap; border: 0;
}

/* responsive variants — 각 base 룰이 tablet/desktop 2 변이 더 emit */
@media screen and (min-width: 768px) {
  .studio-ui-layout-tablet-width-md  { width: var(--studio-ui-layout-width-md); }
  .studio-ui-layout-tablet-clip      { overflow: hidden; }
  /* ... 모든 base 클래스의 tablet- 변이 */
}
@media screen and (min-width: 1280px) {
  .studio-ui-layout-desktop-width-md { width: var(--studio-ui-layout-width-md); }
  /* ... 모든 base 클래스의 desktop- 변이 */
}
```

---

## 7. Runtime 사용 흐름

```ts
// Box / 모든 forward 대상 컴포넌트
<Box width="md" height="screen" position="fixed" inset="md" zIndex="overlay" grow clip />
  → className "studio-ui-layout-width-md studio-ui-layout-height-screen
                studio-ui-layout-position-fixed studio-ui-layout-inset-md
                studio-ui-layout-z-overlay studio-ui-layout-grow studio-ui-layout-clip"

// resolveLayoutClass
resolveLayoutClass({ width: "full", grow: true, position: "fixed", zIndex: "overlay" })
  → "studio-ui-layout-width-full studio-ui-layout-grow studio-ui-layout-position-fixed studio-ui-layout-z-overlay"
```

resolver는 순수 함수다. Layout prop 객체를 받아 className 문자열을 반환한다.

---

## 8. 다른 시스템과의 협업

### 값 차용 (read-only)

| Layout이 빌리는 어휘 | 출처 시스템 | 사용 부위 |
|---|---|---|
| `ShapeSizes` (`xs..xl`) | Shape | `inset`, `insetTop`, `insetRight`, `insetBottom`, `insetLeft` prop 값 |
| `SHAPE_VALUES.gap` | Shape | Stack/Inline/Grid의 `gap`, `rowGap`, `columnGap` prop 값 (값은 Shape, prop 책임은 Layout) |
| `ALIGN_INLINE` 어휘 | Shape (Stack/Inline 내부) | `selfAlign` prop 값 |

이 차용은 값 만이다. Shape가 Layout의 prop을 알 필요가 없고, 역방향도 없다. 시스템 간 의존 방향은 Layout → Shape 일방향 (read-only) 이다.

### Spacer atom — margin 부재의 짝

이 시스템은 margin prop 자체가 부재 다. 모든 간격은 부모의 `gap` 또는 자기 `padding` 으로 표현한다. "마지막 자식만 밀기" 같은 비대칭 push 는 **`Spacer`** atom이 표현한다. `grow` 한 빈 Box의 정직한 명명이다.

---

## 9. ladder 절대값

[Values § Layout](../reference/values.md) 에 정의된다. 시스템 anchor는 다음과 같다.

- Width `sm` = 6rem (label column, 작은 input)
- Height `md` = 12rem (보통 card, chart 작은 경우)

나머지 ladder 값은 anchor의 위·아래 등비 분포다. demo와 cream2.html의 실측에서 등장하는 값을 anchor로 박고, 그 사이와 바깥은 합리적 progression으로 채운다.
