# Demo Plans

Studio UI 디자인 시스템을 *성숙시키고 검증* 하기 위한 데모 앱 카탈로그.
[`docs-site.md`](./docs-site.md) 와 짝 자리. 각 카테고리에 *최소 1 개 sub-demo* 가 있는 상태를 1 차 목표로 한다.

체크 규칙:
- `[x]` — 데모로 시연 가능 (페이지 존재 + 라우팅 연결 + 제품 수준)
- `[~]` — 부분 커버 (다른 데모에 묻혀 있음, 독립 페이지 없음)
- `[ ]` — 미구현 (default = post-1.0 backlog)
- `[ ]` ❌ — 시스템 결정으로 *만들지 않음*. 이유 inline 명시

기존 데모 라우트:
- `/demo/foundation` · `/demo/components` · `/demo/dashboard` · `/demo/admin` · `/demo/docs` · `/docs/*`

신규 데모는 `/demo/{slug}` 패턴 유지.

---

## Scope & priorities

**1 차 목표 (각 카테고리 최소 1 sub-demo) — 완료 2026-05-12.** 15 개 카테고리 모두 헤드라인 데모를 보유.

**v1.0 publish 의 데모 의존 — 없음.** 시스템 자체 (`@studio-ui/core` · `@studio-ui/web`) 가 publish 의 본체. 데모는 *시스템 검증* + *학습 자료* 자리지 API surface 가 아님. 남은 `[ ]` 자리는 *전부 post-1.0 backlog 가 default*.

### 🟡 v1.0 candidates — 시스템 *검증 가치* 가 높은 자리

publish 전 *시간이 남으면* 채울 만한 자리. 시스템 결정의 *시각 증명* 이 되는 자리들 :

- **Grid System Preview** (#1 Foundation) — 방금 도입한 Grid 의 ResponsiveValue (`columns={{ mobile: 1, desktop: 4 }}`) 시각 검증
- **Radio (atom)** (#2 Component Gallery) — atom 카탈로그의 단일 빈 자리 (RadioGroup molecule 은 [x])
- **Responsive Typography Demo** (#10 Responsive) — body 의 mobile 14px / tablet+ 13px override 의 시각 증명
- **Reduced Motion Mode** (#9 A11y) — Motion 시스템의 a11y baseline. `prefers-reduced-motion` 매핑이 시스템 자리로 갈지 결정 동반
- **Disabled State Test** (#3 Stress Test) — Interaction 시스템의 disabled 통합 자리 (현재 Button · NavItem · Field 분산)

### ❌ 시스템 결정으로 만들지 않는 자리

inline 으로 `❌` 마킹된 자리. 이유는 옆에 명시. 다른 모든 `[ ]` 는 *post-1.0 backlog* 자리로 자연스럽게 흘러감.

---

## 0. Core Infrastructure — *스킵*

이미 packages/core, packages/web 에 구현된 시스템. 데모 카탈로그 대상 아님.

- Token Engine · Theme Engine · CSS Variable System · Typography System · Icon System · Motion System · Dark Mode System · Responsive Breakpoint System

---

## 1. Foundation Demo — `/demo/foundation`

기존 FoundationPage 가 대부분 커버. **1차 목표 충족.**

- [x] Typography Lab — text variants 섹션
- [x] Color Semantic Preview — semantic + status 섹션
- [x] Palette Viewer — accent palette 섹션
- [x] Spacing Scale Viewer — shape ladder (gap·padding) 섹션
- [x] Radius Scale Viewer — shape ladder (radius) 섹션
- [x] Shadow/Elevation Viewer — shadow ladder 섹션
- [ ] Grid System Preview
- [x] Motion Timing Preview — motion roles 섹션
- [x] Z-index Layer Preview — z-tier 섹션
- [~] Dark Mode Toggle — DevPanel 상단 토글로 존재 (페이지 내 토글은 없음)
- [ ] ❌ Density Toggle — App-level scale (`appScale`) 폐기로 시스템에 자리 없음 (CLAUDE.md). *컴포넌트별 `size` prop 으로 대체 — 별도 demo 불필요*
- [ ] Accessibility Contrast Preview

## 2. Component Gallery — `/demo/components`

기존 ComponentsPage 가 대부분 커버. **1차 목표 충족.**

### Inputs
- [x] Button · [x] Icon Button · [x] Input (Field) · [x] Textarea (Field as="textarea")
- [x] Select · [x] Multi Select · [x] Checkbox · [ ] Radio · [x] Switch
- [x] Slider · [x] Date Picker · [ ] File Upload

### Data Display
- [x] Card · [x] Badge · [x] Avatar · [x] Tooltip · [x] Popover · [x] Table · [x] Tabs
- [x] Accordion · [ ] Timeline · [x] Progress · [x] Skeleton · [x] Empty State

### Navigation
- [x] Navbar · [x] Sidebar · [x] Breadcrumb · [x] Pagination · [x] Command Palette
- [x] Menu · [ ] Context Menu

### Feedback
- [x] Toast · [x] Alert (AlertBanner) · [x] Modal · [x] Drawer · [x] Loading Overlay

### Layout
- [x] Stack · [x] Grid · [~] Container (Box 로 합성) · [~] Section (Box 로 합성)
- [ ] Split Pane · [ ] Resizable Panel

## 3. Component Stress Test — `/demo/stress-test` ✅

극단 조건에서 컴포넌트가 무너지지 않는지 검증.

**1차 목표 pick: Long Text Test** — 모든 atom/molecule 에 비정상적으로 긴 문자열을 주입하고 overflow·wrap·ellipsis 처리를 한 페이지에 모음.

- [x] Long Text Test ← *1차 완료 + 시스템 빈 자리 5 개 발견 · 채움 (아래 기록)*
- [x] Multi-language Test (영·아랍·태국·히브리·러시아·한국·일본·이모지 한 줄)
- [x] Overflow Test (Card · Table · Tooltip · Modal · Menu · NavItem)
- [~] Empty State Test (EmptyState atom 한 자리만 — 명시적 empty data 자리 미정)
- [~] Error State Test (AlertBanner error · Field error 자리)
- [ ] Extreme Number Test (별도 자리)
- [ ] Loading State Test (Spinner / ProgressBar 별도)
- [ ] Disabled State Test (Button · NavItem · Field 분산)
- [ ] Mobile Keyboard Test
- [ ] Tiny Screen Test (320px)
- [ ] Ultrawide Screen Test (3840px)
- [ ] High Zoom Test (200%)
- [ ] ❌ Slow Network Simulation — 디자인 시스템 자리 아님 (앱 단위 성능 시뮬레이션, 별도 도구 자리)
- [ ] Large Dataset Table Test (10k rows)
- [ ] Dense Dashboard Test

### 스트레스 테스트가 채운 시스템 빈 자리 (2026-05-13)

stress test 가 *발견한 자리* 가 *시스템 결정* 으로 채워졌다. 데모 페이지는 *시스템 압력* 의 자리 (1 차 목적 달성).

| # | 자리 | 결정 단위 | 결정 |
|---|---|---|---|
| 1 | AlertBanner error 본문 색 | 시스템 | body 는 `fg-muted` (가독성 우선), title 만 status tonal 색 강조 |
| 2 | Tag · NavItem · Chip · Badge long text | 시스템 | Marker atom 공통 `max-width: 100% + overflow: hidden + ellipsis` · NavItem 의 flex item `min-width: 0` 함정 해제 |
| 3 | DataTable column width 어휘 | 시스템 확장 | `column.width: LayoutLadderSize \| "fill"` · colgroup 으로 번역 · `table-layout: fixed` 자동. Layout 시스템과 격리. `Table.ColGroup` · `Table.Col` sub-component 신설. `tableCell` 에 `overflow-wrap: anywhere` 안전망 |
| 4 | StressTest Link 색 자리 | demo | Link 가 자기 Row 로 분리, default 색 (rust 빨강이 *경고문* 으로 잘못 신호) |
| 5 | Avatar fallback grapheme 자르기 | 시스템 | `Intl.Segmenter` 로 *시각 단위* 첫 2 grapheme. ZWJ emoji (🧑🏿‍🚀, 👨‍👩‍👧‍👦) · 한글 · 영문 이니셜 모두 안전. 사용자 prop 노출 안 함 |

이론 동기화: `docs/build/systems/shape.md` (Marker atom 정책 · Avatar 자르기 정책), `docs/build/systems/layout.md` (비-flex/grid 컨테이너 자기 어휘 § 4.7), `packages/web/src/molecules/AlertBanner.tsx` (body 색 결정 코멘트).

## 4. Dashboard Product Demo — `/demo/dashboard` & `/demo/admin`

기존 DashboardPage + AdminPage 가 대부분 커버. **1차 목표 충족.**

- [x] Analytics Dashboard — `/demo/dashboard`
- [ ] Realtime Monitoring Dashboard
- [x] Admin Dashboard — `/demo/admin`
- [x] Data Table Dashboard — `/demo/admin` (DataTable + FilterPanel)
- [x] Metrics Card System — StatsRow
- [x] Filter Panel
- [~] Activity Feed
- [x] Notification Center
- [ ] Chart System
- [~] Command Bar (CommandPalette atom 존재)

## 5. Documentation Site Demo — `/docs`

기존 DocsApp + DocsPage 가 대부분 커버. **1차 목표 충족.**

- [x] Documentation Homepage
- [x] Sidebar Navigation
- [x] MDX Article Page (markdown loader)
- [~] API Reference Page (component pages)
- [x] Code Block System (CodeBlock)
- [ ] Search UI
- [x] Table of Contents
- [ ] Version Switcher
- [x] Copy Code Button (CodeBlock 내장)
- [ ] Interactive Example Preview

## 6. Marketing Website Demo — `/demo/marketing` ✅

기존 LandingPage 는 Hero 만 있음 — 완성된 marketing 페이지로 확장.

**1차 목표 pick: Pricing Section** — 가장 컴포넌트 합성 밀도가 높고 cream/editorial 정체성이 잘 드러나는 자리. 풀 marketing 페이지 (Hero + Features + Pricing + CTA + FAQ + Footer) 로 구현해 다른 sub-item 도 함께 채움.

- [x] Hero Section
- [x] Feature Section (6 features grid)
- [x] Pricing Section ← *1차 메인 · monthly/annual toggle*
- [x] CTA Section
- [x] Testimonial Section
- [x] FAQ Section (Accordion)
- [x] Footer System (4 column + bottom row)
- [ ] Animated Scroll Sections
- [ ] Responsive Mobile Landing
- [ ] Blog Preview

## 7. Mobile App Demo — `/demo/mobile` ✅

**1차 목표 pick: Bottom Navigation 기반 모바일 셸** — 5 탭 bottom nav + Feed/Chat/Profile/Settings 화면.

- [x] Bottom Navigation ← *1차 · 375×812 device frame*
- [~] Chat UI (Inbox 로 대체)
- [x] Settings UI (Profile screen 안)
- [x] Feed UI
- [x] Profile UI
- [ ] Notification UI
- [ ] Mobile Modal
- [x] Mobile Form (Compose screen)
- [ ] Swipe Interaction
- [~] Responsive Compact Layout (375 frame 안)

## 8. Theme Laboratory — `/demo/theme-lab` ✅

**1차 목표 pick: Live Theme Editor** — isDark·primaryColor·statusColor 를 라이브로 토글하고 모든 컴포넌트가 즉시 반응하는 실험실.

- [x] Live Theme Editor ← *1차 · ThemeContext 로 App-level state 공유*
- [ ] Token Override Editor
- [ ] Theme Preset Switcher
- [~] Semantic Token Inspector (DevPage 가 커버)
- [~] Light/Dark Comparison (isDark toggle)
- [ ] ❌ Glassmorphism Theme — cream/editorial 정체성 위반 (Studio UI 는 *한 가지* 시각 정체성을 깊게 표현하는 자리)
- [ ] ❌ Minimal Theme — 동상
- [ ] ❌ Enterprise Theme — 동상
- [ ] ❌ Neon Theme — 동상
- [ ] ❌ Apple-like Theme — 동상

## 9. Accessibility Demo — `/demo/a11y` ✅

**1차 목표 pick: Keyboard Navigation Viewer** — Tab·Enter·Esc·화살표 이동을 시각화. 포커스 ring 가시성을 함께 보임.

- [x] Keyboard Navigation Viewer ← *1차 · live key/focus monitor*
- [x] Focus Ring Inspector ← *variant×color 그리드*
- [ ] Contrast Checker
- [x] Screen Reader Landmark Preview (landmark sandbox)
- [ ] Reduced Motion Mode
- [ ] Font Scaling Preview
- [ ] Color Blindness Simulation
- [ ] ARIA State Inspector

## 10. Responsive Demo — `/demo/responsive` ✅

**1차 목표 pick: Adaptive Navigation Demo** — Navbar 가 viewport 폭에 따라 sidebar → bottom-nav → drawer 로 적응.

- [x] Mobile Preview (360px stage)
- [x] Tablet Preview (768px stage)
- [x] Desktop Preview (1100·1440px stage)
- [~] Ultrawide Preview
- [x] Adaptive Navigation Demo ← *1차 · sidebar/tabs/bottom 패턴 전환*
- [ ] Responsive Typography Demo
- [ ] Density Adaptation Demo
- [~] Sidebar Collapse Demo (sidebar → tabs 자동 변형)

## 11. Motion System Demo — `/demo/motion` ✅

**1차 목표 pick: Transition Timing Preview** — 모든 motion role (hover·press·enter·exit·spring) 을 나란히 재생.

- [x] Transition Timing Preview ← *1차 · 6 role replay*
- [x] Hover Motion Gallery (6 카드 grid)
- [~] Modal Animation (Enter/Exit 자리에 Drawer 예시)
- [ ] Page Transition
- [x] Loading Animation (Spinner · ProgressBar · conic ring)
- [ ] Gesture Interaction
- [~] Reduced Motion Comparison (안내 자리)

## 12. Design-to-Code Demo — `/demo/dev` ✅

**1차 목표 pick: Token Inspector** — 모든 token (color·shape·motion·layout) 을 트리로 탐색, 값·CSS var 이름·rem→px 환산까지 보여줌.

- [x] Token Inspector ← *1차 · 검색·복사·color swatch·rem→px*
- [ ] Component Inspector
- [ ] ❌ Figma Token Mapping — 별도 Figma plugin 작업 자리 (디자인 시스템 데모의 자리 아님). 향후 별도 task 로 분리 가능
- [x] CSS Variable Viewer (path → var → computed 3 column)
- [ ] React Props Playground
- [ ] Generated Code Preview
- [x] Copy Component Code (per-row copy)
- [ ] Live Component Editor

## 13. AI Generation Playground — `/demo/ai` ✅

**1차 목표 pick: AI Card Generator** — 프롬프트 입력 → tokens 안에서 카드 합성. 모의 (스크립트된 결과) 로 시작.

- [~] Prompt → UI Generator (Card 단위로 한정)
- [ ] Semantic Layout Generator
- [x] AI Card Generator ← *1차 · 5 kind 결정론적 mock + history*
- [ ] AI Dashboard Generator
- [x] Token-aware Generation Demo (안내 자리 + 결과 검증)
- [ ] AI Theme Generation
- [ ] Auto Layout Composition

## 14. Brand Consistency Demo — `/demo/brand` ✅

**1차 목표 pick: Visual Grammar Showcase** — cream/editorial 의 색·간격·shape 어휘가 dashboard·marketing·docs·mobile 4 medium 에서 같은 호흡으로 살아있음을 한 페이지에서 비교.

- [x] Cross-product UI Comparison (4 medium mini)
- [ ] Interaction Consistency Demo
- [~] Typography Rhythm Comparison (Grammar 행 안)
- [x] Component Consistency Matrix (5 컴포넌트 × 4 medium 표)
- [x] Visual Grammar Showcase ← *1차 · Accent/Shape/Text 3 grammar*

## 15. Final Integrated Demo — `/demo/app` ✅

**1차 목표 pick: 통합 앱 자체** — Dashboard + Docs + Settings + Auth + Billing + Search + Command Palette + Notifications + Mobile + Dark Mode + Theme Switch 를 한 라우터 안에서.

가장 무거움. 다른 카테고리가 끝난 뒤 마지막에.

- [x] Studio Press (Dashboard · Writers · Calendar · Docs · Billing · Settings · Auth · Command Palette ⌘K · Notifications · Dark Mode · primary color picker)
- [~] Mobile responsive — 별도 `/demo/responsive` 와 `/demo/mobile` 이 커버
- [~] Search — Command Palette 의 search 가 그 자리

---

## 진행 순서 (1차) — *완료 2026-05-12*

1. `/demo/stress-test` — Long Text Test ✅
2. `/demo/marketing` — Pricing 메인의 full marketing page ✅
3. `/demo/mobile` — Bottom Nav 모바일 셸 ✅
4. `/demo/theme-lab` — Live Theme Editor ✅
5. `/demo/a11y` — Keyboard Navigation Viewer ✅
6. `/demo/responsive` — Adaptive Navigation ✅
7. `/demo/motion` — Timing Preview ✅
8. `/demo/dev` — Token Inspector ✅
9. `/demo/ai` — AI Card Generator ✅
10. `/demo/brand` — Visual Grammar Showcase ✅
11. `/demo/app` — 통합 앱 ✅

**Wiring 완료:**
- `App.tsx` 라우트 11 자리 추가, `ThemeContext` provider 신설
- `DemoNav` — 16 자리 Chip wrap layout 으로 재구성
- `DemoIndexPage` — 카드 16 자리 (Grid 3 column)
- 타입체크 (tsc --noEmit) + vite build 통과

**다음 단계 — 두 갈래로 분리 (2026-05-14 정리)** :

*v1.0 candidates (publish 전 시간 남으면)* — 파일 상단 *Scope & priorities* 의 🟡 자리 5 개. 시스템 결정의 시각 증명 가치 높음.

*Backlog (post-1.0)* — 그 외 모든 `[ ]` 자리는 default backlog. 대표 자리들 :
- 각 카테고리의 sub-demo 마저 채우기 (Chart System · Timeline · Context Menu 등)
- Stress test 의 미커버 자리 (Tiny/Ultrawide screen · High Zoom · Large Dataset · Dense Dashboard)
- A11y 의 Contrast Checker · Color Blindness Simulation
- AI 의 Dashboard Generator · Semantic Layout Generator · Auto Layout Composition
- Brand 의 Interaction Consistency Demo
- 모바일 medium 의 추가 자리 (Swipe · Notification UI · Mobile Modal)
- Theme Lab 의 Token Override Editor

❌ 마킹된 자리 (Density Toggle · 5 alternative theme preset · Slow Network Simulation · Figma Token Mapping) 는 *제외*.

**Stress test 가 만든 후속 자리:**
- Marketing 페이지가 `height: screen` 으로 *잡지 표지* 호흡 도입 — *Hero · CTA* 의 minHeight screen 패턴이 다른 페이지에도 일관되게 적용될지 결정 자리 (Landing · DocsApp 의 hero)
- DataTable column width 어휘가 도입된 후 — admin 페이지의 DataTable 자리에 적용해 *기존 column 비율* 재검증

각 데모마다:
- 페이지 컴포넌트 작성 (`apps/demo/src/pages/{Slug}Page.tsx`)
- `App.tsx` 라우트 등록
- `DemoIndexPage.tsx` 카드 추가
- 이 파일 체크박스 갱신
