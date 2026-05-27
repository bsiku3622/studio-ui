# Values

이 문서는 시스템의 **모든 수치** 를 한 곳에 모은다. [Theory](../theory.md) 가 왜, 5 system 문서가 논리·결정, [Spec](./spec.md) 이 어떻게 를 다룬다면, 이 문서는 얼마 를 답한다.

기준은 다음과 같다. `demo/cream2.html` 의 값들이 시스템의 정체성을 가장 잘 드러낸다고 판단하여 **md 값 = 시스템 anchor + light mode anchor** 로 못 박는다. dark mode의 면 (`bg`, `surface`) 은 light fg → dark bg 의 inversion 모델이다 (cream coffee가 아닌 neutral dark `#1a1a1a` 베이스). dark의 글자와 인터랙션 overlay는 warm cream tone을 유지한다. 정체성이 글자에 남는다.

시스템 문서들은 이 표를 참조만 한다. 같은 숫자가 두 곳에 적히지 않도록 유의한다.

**단위 약속** — 모든 shape · text size 토큰은 **rem 단위** 다 (base 16px). browser나 OS의 폰트 크기를 키우면 시스템 전체가 비례 확대된다 (접근성 자동). 본 문서는 가독성을 위해 px 환산을 병기한다.

---

## 1. 5 단 ShapeSizes — 컴포넌트 위계 vocabulary

5 단 ladder (`xs`, `sm`, `md`, `lg`, `xl`) 는 App 단위 size toggle이 아니다. 컴포넌트가 자기 자연스러운 단계 에 default로 앉는 **위계 vocabulary** 다 ([Theory § 7](../theory.md)).

| Size | 컴포넌트 예시 | 인격 |
|---|---|---|
| **xs** | Badge (height 26px) | 비-인터랙티브 라벨 |
| **sm** | Chip, btn-sm (height 28px) | 작은 인터랙티브 마커 |
| **md** | Button, Input, NavItem (height 32px) — 시스템 anchor | 일반 인터랙티브 |
| **lg** | prominent CTA (height 36px) | 강조 액션 |
| **xl** | 큰 CTA (height 40px) | 강조 액션 |

Marketing/잡지 표지의 압도적 한 호흡 (96px section padding 등) 은 ladder 가 아니라 **layout-level scale** (`tokens.layout.section` — § 6 참조). Section template 만 직접 호출.

사용자는 `<Button size="lg">` 처럼 다른 단계를 선택할 수 있다. App-level scale toggle은 없다. `appScale` Provider prop은 폐기됐다.

---

## 2. 곡선 원칙

> 시각 차이는 절대값 차이 가 아니라 비율 차이 로 인지된다.

xs의 +4px와 xl의 +4px는 같은 차이가 아니다. 따라서 단계 간격은 값이 커질수록 함께 커져야 한다 (convex / accelerating curve).

축마다 곡선 강도가 다르다. 정체성에 강하게 묶일수록 가파르다.

| 축 | 곡선 강도 | 이유 |
|---|---|---|
| `radius` | **강** | 정체성 시그니처 — xs의 거의 직각, xl의 둥근 곡 |
| `padding`, `gap` | **중강** | 화면의 여백 인격 — 극장 영역에서 크게 벌어져야 한다 |
| `height`, `paddingInline` | **중** | 인터랙티브 표준 크기 — 인체공학 한계가 양 끝 |
| Typography size (`h*`, `display`) | **강** | 위계 표현 — 큰 단계에서 폭발적으로 |

---

## 3. Color

### 3.1 Semantic — `semanticColorTokens` (light + dark)

literal hex다. palette에서 derive하지 않는다. 6 키 × 2 mode = 12 값이다. dark bg는 light fg (`#1a1a1a`) 그대로다 — inversion model이다.

| 키 | light | dark | 용도 |
|---|---|---|---|
| `bg` | `#faf9f7` | `#1a1a1a` | 페이지·body 배경 (warm cream / neutral dark) |
| `fg` | `#1a1a1a` | `#ede8e0` | 본문 텍스트 (dark에서도 warm cream — 글자에 정체성) |
| `fgMuted` | `#8a8580` | `#9b918a` | placeholder, helper, caption, overline |
| `fgDisabled` | `#bfbab3` | `#4a423c` | disabled 상태 텍스트 |
| `border` | `#e5e1da` | `#2c2c2c` | 일반 border |
| `borderStrong` | `#cfcabf` | `#3a3a3a` | 강조 border (hover, status) |

### 3.2 Surface — `surfaceColorSlots` (light + dark)

| Level | light | dark | 용도 |
|---|---|---|---|
| `canvas` | `#faf9f7` | `#1a1a1a` | 가장 바깥 |
| `subtle` | `#f2efea` | `#141414` | 한 단계 안쪽 — recessed (sidebar, table head) |
| `elevated` | `#fdfcfa` | `#242424` | 떠 있는 면 — raised (card, modal) |
| `overlay` | `rgba(40, 30, 20, 0.5)` | `rgba(0, 0, 0, 0.7)` | modal 위 반투명 |

### 3.3 Interaction overlay — `interactionColorTokens` (light + dark)

warm rgba다. 순흑 · 순백 alpha를 회피한다. light의 cream, dark의 글자/인터랙션 부분 의 warm cream 정체성을 보존하기 위함이다.

| 키 | light | dark | 발동 |
|---|---|---|---|
| `overlayHover` | `rgba(40, 30, 20, 0.04)` | `rgba(255, 245, 230, 0.04)` | Surface hover (`motion.hover` 80ms) |
| `overlayActive` | `rgba(40, 30, 20, 0.08)` | `rgba(255, 245, 230, 0.08)` | Surface active |
| `overlaySelected` | `rgba(40, 30, 20, 0.06)` | `rgba(255, 245, 230, 0.06)` | row, cell selected (DataTable) |
| `overlayDim` | `rgba(40, 30, 20, 0.4)` | `rgba(255, 245, 230, 0.4)` | placeholder, 정적 muted |

RGB triplet의 의도는 다음과 같다. light `(40, 30, 20)` 은 warm coffee undertone, dark `(255, 245, 230)` 은 warm cream undertone이다. alpha ladder (0.04 / 0.06 / 0.08 / 0.4) 는 hover < selected < active < dim 순이다.

### 3.4 System tokens

mode-independent다.

| 키 | 값 | 종류 | 용도 |
|---|---|---|---|
| `disabledOpacity` | `0.5` | literal | disabled, loading opacity |
| `borderFocus` | `→ accent.primary.500` | alias (path) | focus ring 색 |

`borderFocus` 는 `systemColorAliases` 에 path 배열 (`["accent", "primary", "500"]`) 로 정의된다. codegen이 `pathToCssVar` 로 `var(--studio-ui-accent-primary-500)` 으로 풀어낸다. CSS var literal을 값 파일에 두지 않는다 (절대 규칙 1).

### 3.5 Font tokens — `fontTokens`

mode-independent다. namespace는 `font-` 다.

| 키 | 값 |
|---|---|
| `sans` | `'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |
| `mono` | `'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace` |
| `display` | `'Bricolage Grotesque', 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |

`display` 는 editorial 정체성 face — **`display` variant 클래스 한 자리만** 적용 (web theme.css.ts Pass 4, `TEXT_DISPLAY_FONT_VARIANTS={display}`). h1↓·로고성 제목은 sans (Pretendard) — editorial face 를 페이지당 단 하나의 거대 순간으로 희소화. 영문은 Bricolage Grotesque, 한글은 글리프 부재로 Pretendard 자동 fallback (의도된 dual 인격). 웹폰트는 앱이 로드 (`app/index.html` `<link>` — sans=Pretendard 와 동일 모델).

### 3.6 Accent slot OKLCH — `tokens/accent-slots.ts`

8 색 × 7 slot × 2 mode = **112 값** 이다. cream-tuned다. `300` 은 `tonal.border` 전용으로 복원된 칸 — 색별 `200`↔`400` 국소 중점 (단일 generator 아님).

#### Hue (mode 공통)

| color | H |
|---|---:|
| terracotta | 30 |
| rust | 18 |
| mustard | 75 |
| sage | 130 |
| mauve | 340 |
| teal | 200 |
| sky | 235 |
| stone | 75 |

#### Light mode L · C — slot 100/200/300/400/500/600/700

300 = 색별 200↔400 중점 (L·C 평균, round 3). tonal.border 전용 — 디자이너 hand-tune 여지.

| color | 100 | 200 | 300 | 400 | 500 | 600 | 700 |
|---|---|---|---|---|---|---|---|
| terracotta | 0.95 0.022 | 0.90 0.045 | 0.81 0.082 | 0.72 0.118 | **0.56 0.165** | 0.46 0.158 | 0.36 0.130 |
| rust | 0.95 0.022 | 0.90 0.045 | 0.80 0.080 | 0.70 0.115 | **0.54 0.155** | 0.44 0.150 | 0.34 0.125 |
| mustard | 0.96 0.024 | 0.92 0.048 | 0.85 0.079 | 0.78 0.110 | **0.66 0.140** | 0.54 0.135 | 0.40 0.115 |
| sage | 0.95 0.020 | 0.91 0.040 | 0.825 0.063 | 0.74 0.085 | **0.60 0.110** | 0.48 0.105 | 0.36 0.085 |
| mauve | 0.95 0.022 | 0.91 0.045 | 0.825 0.068 | 0.74 0.090 | **0.62 0.115** | 0.50 0.110 | 0.38 0.090 |
| teal | 0.95 0.022 | 0.91 0.045 | 0.815 0.068 | 0.72 0.090 | **0.56 0.115** | 0.44 0.110 | 0.32 0.088 |
| sky | 0.95 0.018 | 0.91 0.035 | 0.825 0.048 | 0.74 0.060 | **0.60 0.080** | 0.48 0.078 | 0.36 0.063 |
| stone | 0.94 0.006 | 0.88 0.008 | 0.79 0.009 | 0.70 0.010 | **0.55 0.010** | 0.42 0.010 | 0.28 0.008 |

slot 500의 L이 색마다 다르다. yellow (mustard) 는 0.66, neutral (stone) 은 0.55다. 단일 generator로 균질화는 불가능 하다. perceptual lightness가 색마다 어긋나기 때문에 hand-tuned된다.

#### Dark mode L · C 도출 식

mode-공통 L (slot별 고정) 은 다음과 같다.

| slot | L |
|---|---:|
| 100 | 0.28 |
| 200 | 0.38 |
| 300 | 0.43 |
| 400 | 0.48 |
| 500 | 0.66 |
| 600 | 0.78 |
| 700 | 0.90 |

C는 light 대비 비율 (slot별) 이다.

| slot | dark / light 비율 |
|---|---:|
| 100 | × 1.82 |
| 200 | × 1.51 |
| 300 | × 1.305 |
| 400 | × 1.10 |
| 500 | × 0.96 |
| 600 | × 0.79 |
| 700 | × 0.46 |

slot 400~700은 cream blue의 dark 값에서 도출된다. slot 100과 200은 L만 micro-bump한다 (anchor 0.24/0.32 → 0.28/0.38). dark tonal bg(slot 100)가 canvas와 거의 구별되지 않던 문제를 보정한 것이다. chroma 비율은 anchor 그대로다. slot 300 의 L(0.43)·C-ratio(×1.305) 도 200↔400 의 중점이다. 같은 식을 8 색에 적용하여 112 값이 자동으로 일관성을 갖는다. 빌드 타임에 `buildDarkLC()` 가 light LC × ratio로 계산한 뒤 round to 3 decimals한다.

예 — terracotta dark slot 500: L = 0.66, C = 0.165 × 0.96 = 0.158 → `oklch(0.66 0.158 30)`.

### 3.7 Status mapping — `StatusColorMap`

| status | accent color | 의미 |
|---|---|---|
| `error` | `rust` | 더 진한 빨강 |
| `warning` | `mustard` | 황토 |
| `success` | `sage` | 흙냄새 나는 녹 |
| `info` | `sky` | 차가운 슬레이트 — primary와 의도적으로 분리 |

---

## 4. Shape

5 단 ladder가 컴포넌트 위계 vocabulary 다 (App 단위 toggle이 아니다). 코드 구조는 **axis가 root, intent split 있는 axis는 `axis.size.intent`** 형태다 (`SHAPE_VALUES.height.md.interaction` 처럼).

Marketing/잡지 표지의 압도적 한 호흡 (96px section padding 등) 은 ladder 가 아니라 **layout-level scale** (§ 6.4 `LAYOUT_SECTION`) — shape ladder 와 직교한 축. Section template 만 직접 호출.

### 4.1 Ladder per axis — `SHAPE_VALUES`

각 5 단 axis 는 *ratio bucket* 으로 곡선이 정해진다 (지 알아서 값 갖는 자리 최소화):

- **loose** — rung 당 ×1.5, xs→xl span ×5. 극단이 실제로 쓰이는 축.
- **tight** — rung 당 ×1.12, xs→xl span ×1.57. 5 단이 미세 위계인 축.

ratio 는 *intent 의 함수* — interaction intent → tight, layout intent → loose. anchor (md) 는 컴포넌트 default 이며 6 축 동결. layout-size 축 (`height`·`width` 의 layout) 은 컴포넌트 default 가 없어 endpoint-driven 으로 잡았다.

| axis · intent | bucket | xs | sm | md (anchor) | lg | xl | 용도 |
|---|---|---|---|---|---|---|---|
| `height` · interaction | tight | 1.625rem · 26px | 1.75rem · 28px | **2rem · 32px** | 2.25rem · 36px | 2.5rem · 40px | Button · Input · NavItem chrome · Avatar |
| `height` · layout | loose | 4rem · 64px | 6rem · 96px | **9rem · 144px** | 13.5rem · 216px | 20rem · 320px | Card · Modal · Drawer container |
| `width` · layout | loose | 4.5rem · 72px | 6.75rem · 108px | **10rem · 160px** | 15rem · 240px | 22.5rem · 360px | column · narrow container |
| `padding` · interaction | tight | 0.625rem · 10px | 0.6875rem · 11px | **0.75rem · 12px** | 0.8125rem · 13px | 0.9375rem · 15px | Button · Field · Chip 가로/세로 |
| `padding` · layout | loose | 0.5rem · 8px | 0.75rem · 12px | **1rem · 16px** | 1.5rem · 24px | 2.25rem · 36px | block container uniform padding |
| `gap` | loose | 0.5rem · 8px | 0.75rem · 12px | **1rem · 16px** | 1.5rem · 24px | 2.25rem · 36px | flex · grid 간격 |
| `fontSize` | tight | 0.6875rem · 11px | 0.75rem · 12px | **0.8125rem · 13px** | 0.9375rem · 15px | 1.0625rem · 17px | chrome text (Button / Field / Dropdown) |
| `dot` | tight | 0.8125rem · 13px | 0.875rem · 14px | **1rem · 16px** | 1.125rem · 18px | 1.25rem · 20px | Icon · Dot · Spinner · ProgressRing |
| `measure` | loose | 28rem · 448px | 32rem · 512px | **38rem · 608px** | 42rem · 672px | 46rem · 736px | prose 줄길이 (Box `measure` prop → max-width) |

#### 곡선 해설

- **height · interaction** `26 → 28 → 32 → 36 → 40` — tight. Button (md 32) anchor 에서 ±2 rung. 큰 CTA 도 40px — chrome 은 차분하게 변한다 (calm 인격).
- **height · layout** `64 → 96 → 144 → 216 → 320` — loose. 컴포넌트 default 가 없는 endpoint-driven (xs 64, xl 320). Card · Modal 의 명시적 컨테이너 높이.
- **width · layout** `72 → 108 → 160 → 240 → 360` — loose. endpoint-driven (xs 72, xl 360). interaction width 자리는 시스템에 없음 — Button 폭은 content-driven.
- **padding · interaction** `10 → 11 → 12 → 13 → 15` — tight. Button/Field 의 가로/세로 통합 (paddingX === paddingY). Box `paddingX` / `paddingY` prop 의 backing.
- **padding · layout** `8 → 12 → 16 → 24 → 36` — loose. block container uniform padding. Box `padding` prop 의 backing.
- **gap** `8 → 12 → 16 → 24 → 36` — loose. flex/grid 간격은 실제로 크게 변한다 (icon+label 8 ↔ navbar 36).
- **fontSize** `11 → 12 → 13 → 15 → 17` — tight. chrome text — *인터랙티브 글자* 라 text variant 처럼 극적으로 안 커진다 (11~17px 좁은 위계). md anchor 가 body tablet+ 와 같은 13px — 인터랙티브 텍스트가 본문 옆에서 튀지 않고 같은 호흡. body 의 viewport bump (14↔13) 은 읽기 본문 한정이라 chrome text 엔 적용 안 됨 (고정 13px).
- **dot** `13 → 14 → 16 → 18 → 20` — tight. 작은 시각 요소 (Icon · Dot · Spinner · ProgressRing) 공용 크기. 전시용 큰 아이콘 자리는 시스템에 없음. (이전 `icon` ladder + `dot` ladder 통합 — Dot atom 도 이 축을 쓴다.)
- **measure** `28 → 32 → 38 → 42 → 46 rem` — loose. prose 줄길이 (readable line-length). md anchor 38rem ≈ 70ch @16px (표준 본문). width ladder(컴포넌트 폭)·layout intent 와 직교한 별도 축 — Box `measure` prop 으로만 (max-width 만 emit, 폭은 부모가 정함). Marketing hero variant 가 단계를 변주해도 토큰 안에서.

#### Radius — interaction(단일) · layout(3 단), 비대칭 split

radius 는 size 비례가 *interaction 에선 안 보이고 layout 에선 보인다* — 그래서 비대칭으로 split. 5 단 ladder 곡선은 절대값이 작아 (4~18px) rung 이 반올림 충돌하므로 ratio bucket 을 안 탄다.

- **interaction — 단일 6px**. chrome radius 범위 (4~8px) 는 size 별 차이가 시각적으로 거의 안 보임. height 26~40 의 좁은 chrome 에 6px 면 다 자연스러움 → size ladder 제거 (최소 선택). Button · Field · Chip · NavItem · Kbd · Code · Checkbox · IconButton · Badge · Menu item · Calendar cell · CommandPalette input.
- **layout — 3 단**. 큰 surface 일수록 radius 가 커야 "한 호흡" 곡선 유지. Box `radius` prop 의 backing (Box 는 layout primitive).

| intent · key | 값 | 용도 |
|---|---|---|
| `interaction` | 0.375rem · 6px | 모든 interactive chrome (단일) |
| `layout.sm` | 0.625rem · 10px | 작은 surface (Tooltip · NotificationCenter) |
| `layout.md` | 0.875rem · 14px | Card · Modal · Popover · Toast · CodeBlock · FilterPanel ◀ anchor |
| `layout.lg` | 1.125rem · 18px | 큰 Marketing card · 압도적 곡 (CommandPalette panel) |

##### Button 만의 fontWeight ladder

`tokens.shapes.fontSize` 와 함께 size 별 weight 도 Button 에서 ladder 화 — 큰 chrome 일수록 무거운 글자 로 비례 회복. 버튼은 본질적으로 강조 요소 → 바닥값은 medium(500) 이 floor (xs/sm/md 동일, 위계는 size 가 짊). Field/Dropdown/SearchInput 은 input value 영역이라 weight 변동 없음 (default 400).

| size | xs | sm | md (anchor) | lg | xl |
|---|---|---|---|---|---|
| Button weight | **500** | **500** | **500** | 600 | 700 |

### 4.2 Shadow — 3 levels (전역 1D)

scale 무관이다. 컴포넌트 위계에 따라 한 단계를 선택한다.

| level | 값 | 용도 |
|---|---|---|
| `sm` | `0 2px 4px rgba(0, 0, 0, 0.06)` | StatCard 등 card-elev |
| `md` | `0 4px 8px rgba(0, 0, 0, 0.08)` | hover 떠오름 |
| `lg` | `0 8px 16px rgba(0, 0, 0, 0.10)` | Modal, Dropdown |

Box의 `shadow="sm"` prop으로 선택한다. CSS class `.studio-ui-shape-shadow-{level}` 가 `box-shadow` 를 적용한다. 이전 설계의 scale × level (5 × 3 = 15 값) 은 폐기됐다. level 만으로 충분하다.

### 4.3 Shape constants — `SHAPE_CONSTANTS`

scale·variant 모두 무관하다. `:root` 에 한 번 emit된다.

| 키 | 값 | 결정 이유 |
|---|---|---|
| `borderWidth` | `1px` | hairline 표준 |
| `focusRingWidth` | `2px` | borderWidth × 2 — 같은 위치에 그려지므로 두 배 차이가 있어야 ring으로 인지된다 |
| `focusRingOffset` | `2px` | outside-focus 컴포넌트 (Checkbox, Switch, Chip, NavItem) 의 outline-offset |
| `iconStrokeWidth` | `2px` | Lucide·Phosphor 표준. 아이콘이 글자보다 무겁게 보이면 안 되지만 1.5px은 cream body 13px 옆에서 너무 얇다 |
| `pillRadius` | `999px` | Chip 등 알약 모양 |
| `overlayBlur` | `2px` | overlay backdrop 의 `backdrop-filter` blur 반경 (Modal · Drawer · CommandPalette · LoadingOverlay 공통) |
| `textureCell` | `14px` | surface texture (`dots`·`grid`·`lines`) 반복 주기. ink = `semantic.border`, stroke = `borderWidth` |

### 4.4 Atom intrinsic — `ATOM_INTRINSIC`

5 단 ladder가 안 맞는 atom의 고정값 이다. ladder 사이의 단계거나 단일 고정값이다.

| 키 | 값 | 용도 |
|---|---|---|
| `checkbox` | `1rem · 16px` | Checkbox box |
| `radio` | `1rem · 16px` | Radio box |
| `toggleWidth` | `2rem · 32px` | Switch track 가로 |
| `toggleHeight` | `1.125rem · 18px` | Switch track 세로 |
| `toggleThumb` | `0.875rem · 14px` | Switch thumb |
| `kbdHeight` | `1.125rem · 18px` | Kbd 캡슐 높이 |
| `kbdPaddingX` | `0.3125rem · 5px` | Kbd 내부 X 여백 |
| `radioDot` | `0.5rem · 8px` | Radio 내부 채움 dot |
| `progressBarHeight` | `0.375rem · 6px` | ProgressBar 두께 |
| `badgePaddingX` | `0.5rem · 8px` | Badge paddingX (ladder 사이 값) |
| `spinnerBorderWidth` | `0.125rem · 2px` | Spinner 링 두께 (iconStrokeWidth와 같은 값, 의미는 별도) |

### 4.5 ShapeOverrideKeys — Box prop 노출

Box가 prop으로 노출하는 override 키는 **5 종** 이다.

```ts
type ShapeOverrideKeys = "padding" | "paddingX" | "paddingY" | "radius" | "gap";
```

`height`, `icon` 등은 시스템 내부용 이다. 컴포넌트가 자기 size로 결정한다 (Button height md = `tokens.shapes.height.md`).

---

## 5. Typography

### 5.1 Size · Weight · LineHeight · Tracking — `TEXT_VARIANT_BASE` (variant 1D)

9 variant × 4 속성이다. Heading variants (display~h4) 는 **clamp**, lead/body/caption/overline 은 **fixed**.

| variant | size (desktop max · mobile min) | weight | lineHeight | tracking | textTransform |
|---|---|---:|---:|---:|---|
| `display` | `clamp(3rem, 9vw, 7rem)` · 48-112px | 900 | 1.15 | -0.02em | — |
| `h1` | `clamp(1.75rem, 4vw, 2.75rem)` · 28-44px | 700 | 1.14 | -0.015em | — |
| `h2` | `clamp(1.25rem, 2.5vw, 1.5rem)` · 20-24px | 700 | 1.3 | -0.015em | — |
| `h3` | `clamp(1.125rem, 2vw, 1.25rem)` · 18-20px | 700 | 1.3 | -0.015em | — |
| `h4` | `clamp(1rem, 1.5vw, 1.125rem)` · 16-18px | 700 | 1.35 | -0.01em | — |
| `lead` | 1rem · 16px | 400 | 1.6 | 0 | — |
| `body` | 0.875rem · 14px ◀ default | 500 | 1.5 | 0 | — |
| `caption` | 0.8125rem · 13px | 500 | 1.5 | 0 | — |
| `overline` | 0.6875rem · 11px | 600 | 1.5 | 0.08em | `uppercase` |

**Heading clamp 의 결정 근거** — Studio UI 의 medium 정의 (theory § 3) 가 web mobile = same medium 의 viewport variant 이므로, desktop 의 큰 호흡 과 mobile 의 작은 호흡 이 한 시스템 안에서 자연 적응. 이전 fixed-size 정체성 결정의 핵심은 비율과 호흡, 절대값 자체가 아니다. clamp 안에서도 각 variant 의 자기 위계 (display > h1 > h2 > h3 > h4) 가 모든 viewport 에서 유지.

clamp 의 min = 한 단계 작은 variant 의 desktop max. mobile 에서 위계가 무너지지 않는 안전장치. preferred (vw) 는 variant 가 클수록 더 큰 vw 비율.

**`display` variant 한 자리만 editorial face (`font.display` = Bricolage 영문 + 한글 Pretendard fallback)** — h1↓ 는 전부 `font.sans` (Pretendard). editorial face 는 페이지당 단 하나의 거대 순간으로 희소화 (h1·로고성 제목이 거대 Bricolage 로 과해지는 문제 회피 + 최소 선택). text variant ⟂ font — variant 가 face 를 정하지 않는다. `display` 는 *의도적으로* "clamp min = 한 단계 작은 variant max" 연속 규칙도 깬다 — 잡지 표지급 압도적 anchor 라 연속 rung 이 아니다 (min 48px > h1 max 44px).

**lead / body / caption / overline 은 fixed** — viewport 와 무관. `lead` 16px (마케팅·랜딩 intro·Masthead 보조문·hero 보조문 — body 보다 한 단 큰 *읽기 paragraph*. h4 와 크기는 겹쳐도 역할이 다르다: lead = 가벼운 본문 weight 400, h4 = 작은 heading weight 700). `body` 14px = 기본 본문·밀집 읽기 (default). caption 13 · overline 11 은 cream2 원본 사다리.

각 fixed/clamp 사다리 (desktop max) 는 `overline 11 → caption 13 → body 14 → lead 16 → h4 18 → h3 20 → h2 24 → h1 44 → display 112`. h1·display 가 editorial 단으로 폭발한다 (한 페이지의 가장 큰 위계는 display).

weight는 위계와 함께 무거워진다 (display 900 으로 최대). lineHeight는 위계와 반대 다 (body 1.5 → display 1.15). 큰 글자에서 1.5 lh는 공허 하기 때문이다. display 1.15 는 editorial masthead 의 2 줄(영문/한글 bicolor) 이 112px 에서 겹치지 않는 하한. tracking도 같은 논리 — display -0.02em 으로 큰 글자의 단어 호흡을 좁힘. overline만 양수 tracking + uppercase다 — 라벨 정체성이다.

### 5.2 Default color per variant — `TEXT_DEFAULT_FG`

| variant | default fg |
|---|---|
| display, h1, h2, h3, h4, lead, body | `fg` (`#1a1a1a` light, `#ede8e0` dark) |
| caption, overline | `fgMuted` (`#8a8580` light, `#9b918a` dark) |

`.studio-ui-text-{variant}` 클래스가 자동으로 color도 적용한다. 사용자는 색을 명시할 필요가 없다. override 는 Text 의 `muted` (fg→fgMuted) 또는 `color?: AccentColors` (accent slot 500, `muted` 보다 우선) prop — 자세히는 [Shape § 4.2](../systems/shape.md).

### 5.3 Tracking 축 — `TEXT_TRACKING`

variant 내장 `tracking` (§ 5.1) 과 **직교** 한 별도 축이다. variant tracking 은 *컨텐츠 위계* 자리 (display -0.02em ~ overline 0.08em). 이 축은 *chrome 라벨* (Badge · Kbd · Table header 등 — overline size 를 쓰지만 overline 의 0.08em 보다 좁게 조이는 자리) 의 `letterSpacing` 자리다.

| 키 | 값 | 용도 |
|---|---|---|
| `tight` | `0.02em` | Badge · Kbd — 작은 inline 라벨 |
| `wide` | `0.06em` | Table header — uppercase 표 헤더 |

`tokens.text.tracking.{tight,wide}` 로 참조한다. chrome `fontSize` 축 (§ 4.1 `shape.fontSize`) 이 text variant size 와 직교했던 것과 같은 결 — 라벨 chrome 은 자기 letterSpacing 축을 갖는다.

---

## 6. Motion

### 6.1 Duration primitive — `motionDurationTokens`

| 이름 | 값 | 용도 |
|---|---|---|
| `instant` | 0ms | 시각적 동시 (피드백 즉시) |
| `fast` | 80ms | 짧은 micro (Surface hover overlay, press) |
| `base` | 160ms | 일반 state 전환 (Accent slot-shift, border, color) |
| `moderate` | 240ms | 진입 모션 (modal, drawer enter) |
| `slow` | 360ms | 큰 면적 변화 (page transition, large overlay) |

### 6.2 Easing primitive — `motionEasingTokens`

| 이름 | 값 | 의도 |
|---|---|---|
| `standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | symmetric — state 변화 |
| `decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | 끝 부드러움 — enter |
| `accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | 시작 부드러움 — exit |

### 6.3 Loop duration — `motionLoopDurationTokens`

무한 반복 애니메이션 (spinner 회전 · skeleton pulse) 의 1 주기다. transition duration (§ 6.1, instant~slow) 과 **별도 축** — transition 은 *상태 전이* 시간, loop 는 *반복 주기*. 두 축을 합치면 360ms 상한이 루프 주기를 막는다.

| 이름 | 값 | 용도 |
|---|---|---|
| `spin` | 900ms | Spinner 회전 1 바퀴 |
| `pulse` | 1400ms | Skeleton pulse 1 주기 |

`tokens.motion.loop.{spin,pulse}` 로 참조한다.

### 6.4 Semantic — `motionTokens`

6 role × `{duration, easing}` 이다. `enter` · `press` 는 transform 변위(`offset`) · 축소(`scale`) 도 함께 갖는다 — keyframe 이 직접 인라인한다.

| role | duration · easing | offset · scale | 컴포넌트 상황 |
|---|---|---|---|
| `motion.hover` | fast · standard (80ms) | — | Surface overlay 깔림 |
| `motion.focus` | fast · standard (80ms) | — | focus ring 등장 |
| `motion.press` | instant · standard (0ms) | offset `1px` | active transform |
| `motion.state` | base · standard (160ms) | — | Accent slot-shift, checked, selected, border / color 변화 |
| `motion.enter` | moderate · decelerate (240ms) | offset `0.5rem` · scale `0.98` | mount / 펼침 |
| `motion.exit` | moderate · accelerate (240ms) | — | unmount / 닫힘 |

`enter.offset` 은 등장 시작점의 translate 변위 크기다 — 방향(부호)은 keyframe 이 결정한다 (Toast 는 +Y, CommandPalette 는 -Y). `enter.scale` 은 등장 시작 scale (Modal · CommandPalette · Popover 공통). `press.offset` 은 `:active` 눌림 변위 (Button 등).

### 6.5 Atom motion role 컨벤션

cream-faithful 검증된 매핑이다.

| 컴포넌트 부위 | role |
|---|---|
| Button bg · color · border 변화 | `motion.state` (160ms) |
| Button transform / active translateY | `motion.press` (instant) |
| Button focus outline | `motion.focus` (80ms) |
| Field border, bg (focus 시) | `motion.state` (160ms) |
| Checkbox checked → bg, color | `motion.state` (160ms) |
| Surface hover overlay 깔림 | `motion.hover` (80ms) |
| Modal, Drawer 진입 | `motion.enter` (240ms) |
| Modal, Drawer 닫힘 | `motion.exit` (240ms) |

`motion.hover` (80ms — Surface alpha) 와 `motion.state` (160ms — Accent slot-shift) 가 시간이 다른 게 cream의 부드러움 정체성이다.

---

## 7. Layout

Layout 시스템의 모든 수치다. 자세한 왜 는 [Layout System](../systems/layout.md) 에 있다.

### 7.1 자기 크기 — intent (1D, scale 무관)

width와 height가 대칭 이다. 의미 자체가 결정한다. 디자인 결정 여지가 없다.

| key | width CSS | height CSS |
|---|---|---|
| `full` | `100%` | `100%` |
| `auto` | `auto` | `auto` |
| `fit` | `fit-content` | `fit-content` |
| `min` | `min-content` | `min-content` |
| `max` | `max-content` | `max-content` |
| `screen` | `100vw` | `100vh` |

### 7.2 자기 크기 — ladder (5 단 절대값)

`xs`, `sm`, `md`, `lg`, `xl`. width 와 height 가 각자 자기 ladder 다 (값이 다르다).

**값은 Shape 가 소유한다 — `SHAPE_VALUES.width.layout` · `SHAPE_VALUES.height.layout` ([§ 4.1](#41-ladder-per-axis--shape_values) `width·layout` · `height·layout` 행).** Layout 은 prop 책임만 가진다 (`width`/`height`/`minWidth`/`maxWidth`/`minHeight` 가 이 ladder 어휘를 빌린다). `inset`(§ 7.4)·`gap`(§ 7.8) 과 같은 결 — 값 중복을 피하기 위해 layout.ts 에 별도 ladder 상수를 두지 않는다 (구 `LAYOUT_WIDTH_LADDER`/`LAYOUT_HEIGHT_LADDER` 폐기).

요약 (단조 증가 검증용, 정본은 § 4.1):

| Size | width·layout | height·layout |
|---|---|---|
| `xs` | 4.5rem · 72px | 4rem · 64px |
| `sm` | 6.75rem · 108px | 6rem · 96px |
| `md` | 10rem · 160px | 9rem · 144px |
| `lg` | 15rem · 240px | 13.5rem · 216px |
| `xl` | 22.5rem · 360px | 20rem · 320px |

`min`/`max` prefix도 같은 어휘를 재사용한다 — `minWidth`, `maxWidth`, `minHeight` (maxHeight는 미적용이며, 등장하면 추가한다).

### 7.3 자기 위치 — `position`

| key | CSS |
|---|---|
| `relative` | `position: relative` |
| `absolute` | `position: absolute` |
| `fixed` | `position: fixed` |
| `sticky` | `position: sticky` |

`static` 은 default다 (prop을 안 주면 static이다).

### 7.4 자기 위치 — `inset` 값

`inset` + 4 단변 (`insetTop`, `insetRight`, `insetBottom`, `insetLeft`) 의 값 어휘는 `ShapeSizes | "0"` 이다. 즉 Shape ladder의 `xs`, `sm`, `md`, `lg`, `xl` 값을 그대로 빌린다 (위 § 4.1 padding 표) + `"0"` (모서리에 정확히 붙음).

| key | 값 |
|---|---|
| `0` | `0` |
| `xs` | `0.375rem · 6px` (Shape padding xs) |
| `sm` | `0.625rem · 10px` (Shape padding sm) |
| `md` | `1rem · 16px` (Shape padding md) |
| `lg` | `1.5rem · 24px` (Shape padding lg) |
| `xl` | `2rem · 32px` (Shape padding xl) |

값 정의는 Shape padding 토큰 이다. Layout은 값을 빌리고, prop responsibility만 별도다.

### 7.5 자기 위치 — `zIndex` tier

literal number는 노출하지 않는다. 6 tier로 구성된다. 사용 의도가 컴포넌트별 충돌 방지 까지 시스템이 보장한다.

| tier | 값 | 용도 |
|---|---:|---|
| `base` | 0 | 흐름 안 default |
| `raised` | 10 | hover, subtle elevation |
| `sticky` | 20 | sticky header, navigation |
| `overlay` | 30 | dropdown, tooltip, user floating panel (DevPanel 등) |
| `modal` | 40 | Modal, Dialog (Modal 컴포넌트 default) |
| `toast` | 50 | Toast, 최상위 알림 |

tier 간 10 간격이다. 컴포넌트가 같은 tier 안에서 ±1~2 미세조정 여지가 있다.

### 7.5b 자기 기울기 — `tilt` (회전 deg)

`LAYOUT_TILT_DEGREES` 단일 출처. 3 단 magnitude × 부호(방향). degree literal을 CSS 룰에 직접 emit (`position` keyword와 동일 — var 인디렉션 없음).

| key | 값 | 방향 |
|---|---:|---|
| `xs` | 1deg | 시계 (+) |
| `sm` | 2deg | 시계 (+) |
| `md` | 3deg | 시계 (+) |
| `-xs` | −1deg | 반시계 (−) |
| `-sm` | −2deg | 반시계 (−) |
| `-md` | −3deg | 반시계 (−) |

### 7.6 자기 흐름 — `grow`, `shrink`, `selfAlign`

| prop | 어휘 | default | CSS |
|---|---|---|---|
| `grow` | `boolean` | `false` | true → `flex: 1` |
| `shrink` | `boolean` | `true` (CSS 기본) | false → `flex-shrink: 0` |
| `selfAlign` | `start`, `center`, `end`, `stretch`, `baseline` | undef | `align-self` |

### 7.7 자기 container 권한 — `clip`, `scroll`

| prop | 어휘 | default | CSS |
|---|---|---|---|
| `clip` | `boolean` | `false` (Card만 `true` default) | true → `overflow: hidden` |
| `scroll` | `none`, `y`, `x`, `both` | `none` | y/x/both 시 `overflow-(axis): auto` |

scroll이 켜진 경우 clip은 무의미하다 (scroll 우선).

### 7.8 자식 배치 모드 — Stack/Inline/Grid 정체성 prop

| Primitive | display | 고유 prop | 어휘 |
|---|---|---|---|
| Stack | `flex; column` | `align` | `start`, `center`, `end`, `stretch` |
| Stack/Inline | (둘 다) | `justify` | `start`, `center`, `end`, `between`, `around`, `evenly` |
| Stack/Inline | (둘 다) | `wrap` | `boolean` |
| Inline | `flex; row` | `align` | `start`, `center`, `end`, `stretch`, `baseline` |
| Grid | `grid` | `columns`, `rows` | `number \| string` (number면 `repeat(n, minmax(0, 1fr))`) |
| Grid | (Grid) | `rowGap`, `columnGap` | `ShapeSizes` (Shape gap ladder 재사용) |

`gap` (Stack/Inline/Grid 공통, Box에서 forward됨) 의 어휘는 `ShapeSizes` 다. 값은 Shape, prop 책임은 Layout 이다.

### 7.9 Layout chrome — 컴포넌트 내부 전용

*Frame 등 layout 컴포넌트의 사적 상수. `tokens.layout.chrome.X` 로 해당 컴포넌트만 import한다. width prop 의 값 어휘로는 노출되지 않는다 (chrome 전용).

| 키 | 값 | 용도 |
|---|---|---|
| `appShellHeaderHeight` | `4rem · 64px` | *Frame top header (키 이름은 호환 유지) |
| `sidebarWidth` | `15rem · 240px` | Sidebar 가로 |
| `modalMaxWidth` | `37.5rem · 600px` | Modal 최대 너비 |
| `docsContentMaxWidth` | `42rem · 672px` | docs 본문 최대 너비 (1줄 ~70 자 readability anchor) |
| `sectionContainerMaxWidth` | `72rem · 1152px` | Marketing Section container 폭 (docs 본문보다 넓은 잡지 호흡) |
| `tooltipMaxWidth` | `20rem · 320px` | Tooltip 내용 최대 폭 |

### 7.10 Layout section — Marketing 호흡 (Section template 전용)

`tokens.layout.section.X` — Section template 만 직접 호출. Box prop 어휘로 노출되지 않음 (5단 ladder 일관성 유지). 잡지 표지 어휘 — 컨텐츠 폭은 좁고 여백은 크다.

| 키 | 값 | 용도 |
|---|---|---|
| `padding` | `6rem · 96px` | section block padding (잡지 표지 호흡) |
| `gap` | `6rem · 96px` | section 안 묶음 사이 |

### 7.11 Breakpoint — viewport parity (3 단)

| breakpoint | 범위 | 의미 |
|---|---|---|
| `mobile` | < 768px | 스마트폰 (base — `@media` 없음, cascading 의 default) |
| `tablet` | 768~1279px | iPad 등 (`@media screen and (min-width: 768px)`) |
| `desktop` | ≥ 1280px | 노트북·데스크탑 (`@media screen and (min-width: 1280px)`) |

학생 앱 + SaaS dashboard 의 실용 범위:
- iPad mini portrait (768) = tablet 시작점.
- iPad Pro 11 landscape (1366) = 큰 tablet 영역.
- 노트북 (1280~1440+) = desktop 본격 (3-column dashboard 영역).

cascading 메커니즘 — `mobile` 은 base (no @media). `tablet` · `desktop` 만 `min-width` 진입점 보유. 단일 값 prop 은 모든 viewport 에 동시 적용, 객체 값 prop 은 지정한 breakpoint 만 override.

---

## 8. 검증 체크

이 표가 흔들릴 때마다 다음 질문에 답한 뒤 바꾼다.

- [ ] 5 단 ladder가 단조 증가하는가 — 어떤 key도 lg가 md보다 작거나, sm이 xs보다 작아서는 안 된다
- [ ] md가 cream2 값과 일치하는가 — md는 시스템의 anchor 다
- [ ] `paddingInline` 한 ladder 로 통합되어 있는가 (이전 `paddingX` + `paddingY` 두 별 ladder 는 5 단 모두 값이 같아 통합 폐기. Box prop `paddingX="md"` / `paddingY="md"` 은 그대로 유지)
- [ ] `radius` 가 `.layout` (3/4/6/10/14) + `.interaction` (3/4/6/7/8) 두 intent nested 인가 — 같은 radius 값이 넓은 card 와 좁은 button 에서 비례 의미가 달라야 한다
- [ ] height·interaction xs 26px ~ xl 40px (26/28/32/36/40) 인가 — 인체공학 양 끝, calm chrome (큰 CTA 도 40px)
- [ ] body 14px (default), lead 16px (마케팅 intro), 최소 텍스트 overline 11px 인가 — 가독성 하한. display 상한은 112px (editorial 정체성으로 구 96px 한계를 의도적으로 상향 — 잡지 표지급 한 호흡. 화면 적합성 양 끝의 상한 재정의)
- [ ] light bg가 warm cream (`#faf9f7`), dark bg가 neutral dark (`#1a1a1a` = light fg의 inversion) 인가 — 검정·순백·차가운 회색을 회피한다
- [ ] dark mode에서도 fg, fgMuted, interaction overlay는 warm cream tone을 유지하는가 — 글자·인터랙션에 정체성이 남는다
- [ ] accent slot 500 L이 색마다 다른가 (yellow > red > blue 등 perceptual)
- [ ] motion.hover (80ms) 와 motion.state (160ms) 가 다른가 — Surface alpha와 Accent slot-shift의 시간 차이가 부드러움 정체성이다
- [ ] 모든 size 토큰이 rem 단위인가 — base 16px. 가독성을 위해 px 환산을 병기하는 것은 OK다. 코드 값은 rem이다.
- [ ] Layout 자기크기 ladder 가 § 4.1 `SHAPE_VALUES.width.layout`·`.height.layout` 과 일치하는가 — § 7.2 는 정본 아님 (값은 Shape 소유, height·layout md = 9rem anchor)
- [ ] Layout zIndex tier가 단조 증가하는가 (base < raised < sticky < overlay < modal < toast), 10 간격을 유지하는가
- [ ] Layout chrome (sidebarWidth, modalMaxWidth 등) 이 width prop 값 어휘로 노출되지 않는가 — 컴포넌트 내부 전용
- [ ] 시스템 문서 (color, shape, motion, interaction, layout) 에 이 수치가 중복 적혀 있지 않은가 — 한 곳에서만 관리한다
