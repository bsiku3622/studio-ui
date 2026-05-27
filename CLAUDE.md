# CLAUDE.md

## 이 레포지토리

Studio UI 는 Studio Baeks 의 첫 번째 디자인 시스템이다. Modern Editorial & Quiet Cream 정체성 (warm cream light + neutral dark + warm cream 글자) 으로 통일된 시각 언어.

**모노레포 구조** (pnpm workspace):

```
studio-ui/
├── docs/                          # 시스템 문서 (overview 대문 · foundations · library · tokens · get-started)
├── reports/                       # 날짜별 작업 기록물 + plans/ (docs 밖 · 별개 /reports 앱)
└── workspace/                     # pnpm workspace 루트 (node_modules · lockfile 거주)
    ├── packages/studio-ui/        # studio-ui — 단일 npm 패키지 (전체 디자인 시스템)
    │   └── src/
    │       ├── core/              # medium-agnostic 자리 (Color · Motion · System · Font · helpers · resolvers)
    │       └── web/               # medium-specific = screen (Shape · Text · Layout · Provider · 전 UI 레이어)
    └── app/                       # @studio-ui/app — 사이트 (라우트 그룹: home · demo · docs · explorer · lab · archive · developer-docs · reports)
```

pnpm 명령은 `workspace/` 에서 실행 (`cd workspace && pnpm dev` 등). 루트는 docs · 메타파일 자리.

미래에 *진짜* 두 번째 medium (PPT · projector · native) 이 추가될 때 `src/core/` 와 `src/web/` 를 별개 패키지로 분리. 현재는 *하나의 medium=screen 만* 존재하므로 단일 패키지.

### docs 진입점

- `docs/README.md` — 전체 지도. 두 갈래 (쓰는 사람 / 이해하려는 사람) 진입로.
- `docs/overview/{philosophy,theory,contributing,tour-guide}.md` — 두 대문 + 메타. philosophy = 왜 이런 약속을 했나, theory = source of truth (5 시스템 quint · 6 레이어 · 절대 규칙 5 · 토큰 아키텍처), contributing = 기여 절차, tour-guide = 코드 투어.
- `docs/foundations/{color,shape,motion,interaction,layout}.md` — 시스템별 deep dive. shape = typography 포함. + `docs/foundations/{responsive,theming,accessibility,editorial-identity}.md` = 가로축 주제.
- `docs/tokens/{README,color,motion,shape}.md` — 모든 수치 정본 (rem ladder, OKLCH, atom intrinsic, layout chrome · ladder · zIndex tier). 구 reference/values.md 의 도메인별 분해본.
- `docs/library/{overview,layers,primitives,atoms,molecules,components,templates,playground}.md` — 컴포넌트 카탈로그 · 레이어 가이드 · 라이브 prop 탐색.
- `docs/get-started/{install,provider-setup,your-first-screen,use-appshell,do-and-dont}.md` — 쓰는 사람 진입로.
- 구현 청사진 (모듈 구조 · path-to-var helper · emit pass · resolver · Provider · import 격리) 은 `docs/` 가 아니라 `/developer-docs` 앱에 거주.
- `reports/` (repo 루트, docs/ 밖, 별개 `/reports` 앱) — 날짜별 작업 기록물 (시점 기록, 정리 대상 아님). `reports/plans/*.md` = 향후 자리 추적 (*Future Plans* 그룹).
- `app/` 의 `/demo/dashboard` (시각 anchor) · `/explorer` (storybook — 컴포넌트·토큰 전수)

---

## 폴더 분담 (패키지 내부)

`packages/studio-ui/src/` 안에서:

| sub-system | 거주 | 이유 |
|---|---|---|
| Color · Motion · System · Font | `src/core/` | medium-agnostic. OKLCH 가 perceptual + brand 정체성, motion 시간은 medium 영향 적음 |
| Shape · Text · Layout | `src/web/` | medium-specific. screen 30cm 시야 / viewport 에 튜닝됨. PPT/projector 는 자기 shape · layout |
| Provider · Primitives · Atoms · Molecules · Components · Templates | `src/web/` | React UI 의 자리 |

의존 방향: `web → core` 만 (eslint + 폴더 경계로 보존). layer (Tokens → Primitives → ... → Templates) 와 폴더 경계는 *직교*. 미래에 medium 이 추가될 때 패키지로 분리하기 위한 자리 보존.

---

## 레이어 아키텍처

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

각 레이어는 자신보다 아래 레이어만 사용할 수 있다.

- **Tokens** — TS 상수. CSS var · 정적 CSS 로 compile. 모든 색·크기·모션 값의 유일한 정의 위치. `tokens` 객체 (`studio-ui` 가 export) 로만 참조 — raw `var(...)` 작성 금지.
- **Primitives** (`studio-ui`, 5 종) — raw HTML 을 렌더하는 유일한 레이어. `Box · Stack · Inline · Grid · Text`. 5 개 고정 (`Heading` 은 `Text` 로 흡수 — 시각 위계는 `variant`, 의미 태그는 `as`).
- **Atoms** (`studio-ui`, 32 종) — 단일 인터랙션 / 표시 단위. interactive (`Button · IconButton · Field · Chip · NavItem · Link`) + form (`Checkbox · Radio · Switch · Slider · Textarea · Rating · Label · HelperText`) + marker (`Avatar · IconBox · Badge · Tag · Icon · Spinner · ProgressBar · ProgressRing · Dot · DotButton · Divider · Kbd · Code · StatusIcon · Skeleton`) + utility (`Spacer`) + brand (`StudioBaeksLogo · StudioUILogo`). root tag 1 회 raw 허용. `Textarea` = `Field` 의 multiline 자매(`autoResize`), `Rating` = 별점, `IconBox` = 아이콘 감싼 정사각 마커(`Avatar` 사각 자매 · height.interaction ladder 재사용), `DotButton` = 선택형 원형 색 스와치(`Dot` 인터랙티브 짝 · selected→solid/tonal · 링 하드코딩 금지의 시스템 답). brand atom 2 종 = Studio Baeks · Studio UI 워드마크 — `variant` 는 Text 와 같은 어휘(크기), `StudioUILogo type` = `default · npm · npm-inline`. 마크 스펙(Bricolage · weight 450/800 · terracotta 정원 마침표)은 고정, 토큰 재사용(값 추가 0).
- **Molecules** (`studio-ui`, 22 종) — Primitive + Atom 합성. container/통계 (`Card · StatCard · AlertBanner · EmptyState · Toast`) + form (`TextField · RadioGroup · CheckboxGroup · SearchInput · FileUpload`) + navigation (`Tabs · Breadcrumb · Pagination · Accordion`) + overlay (`Popover · Tooltip · Menu · Dropdown · Select · MultiSelect`) + date (`Calendar · DatePicker`). raw HTML 직접 렌더 금지. `TextField multiline` → `Textarea` 렌더, `FileUpload` = controlled dropzone(파일 상태 소비자 소유), `CheckboxGroup` = `RadioGroup` 의 multi 짝, `StatCard` = `padding` prop 노출(Card 미러, 밀도 조절).
- **Components** (`studio-ui`, 19 종) — overlay (`Modal · Drawer · CommandPalette · NotificationCenter`) + layout chrome (`Sidebar · Navbar · Dock · TableOfContents`) + data (`Table · DataTable · FilterPanel`) + form/code (`Form · CodeBlock · LoadingOverlay`) + charts (`LineChart · AreaChart · BarChart · DonutChart · Plot`). 복잡한 상태 소유 가능. `DataTable density="compact"` = 행 padding md→xs (기존 ladder, 새 토큰 0). charts = zero-dep SVG · tokens.color.accent · height.layout ladder. `Plot` = Cartesian 좌표 그래프(수학·물리: y=f(x)·series·points).
- **Templates** (`studio-ui`, 4 종) — *Frame 3 아키타입 (`AppFrame · PageFrame · FocusFrame`) + `Section` 컨텐츠 단위. 레이아웃 전용. 컨텐츠 직접 소유 금지. *Frame 아키타입은 *nav chrome 의 종류* 로 가른다 — `AppFrame` (지속 nav chrome. **navigation 을 목적지로 3 분류** — `local` (앱 내부 IA) · `global` (사이트 안 앱들 사이) · `account` (유저 자리, 위치 고정). 각 nav category 는 `{ items, active?, onChange? }` data (account 는 `{ trigger, menu? }`). chrome 5 축 (`desktopSidebar`·`desktopHeaderNav`·`brandNav`·`mobileDrawer`·`mobileDock`) 은 `boolean | "local" | "global"` — *어느 category 를 어디에 그릴지* 토글. `true` 면 recommended kind (sidebar/drawer/dock→local, headerNav/brandNav→global). `brand`·`header`·`account` 3 앵커 + `aside`·`navBottom`), `PageFrame` (marketing topbar + 문서 스크롤. `<Section>` 시퀀스의 부모 — 본문 padding 0), `FocusFrame` (nav 없는 단일 작업 — auth·404·paywall). nav 는 *data IA* (`FrameNavItem[]`) — 같은 배열이 chrome 별로 기계적 렌더. `desktopHeaderNav` 와 PageFrame topbar 는 `Navbar` 컴포넌트의 `items` data API (renderNavbarItems) 를 공유. `Section` 은 PageFrame 의 컨텐츠 단위 = Marketing/Landing 의 한 호흡 자리 (64px section padding — `tokens.layout.section` 만 직접 호출, ShapeSizes ladder 와 직교).
- **Provider** (`studio-ui`, 2 종) — `StudioUIProvider` (앱 단위 isDark · primaryColor · statusColors) + `ToastProvider` (queue + dispatch). 두 Provider 는 독립.

---

## 행동 원칙

**이론 우선** — 구현이 불가능해 보이면 API 가 불완전한 것이다. 로컬 해결책보다 theory.md 확장을 먼저 제안한다.

**추측 금지** — 개념이 불명확하면 theory.md 를 먼저 확인한다. 정의가 없으면 질문한다. 임의로 채우지 않는다.

**최소 선택 원칙** — 모든 API 결정은 "개발자가 선택해야 하는 것이 줄었는가" 로 평가한다. 선택지를 늘리는 방향은 시스템 목표에 역행한다.

**레이어 소유권** — 각 레이어는 자기 책임 범위만 안다. Color resolve 는 Box 가, shape 계산은 resolveShapeClass 가 담당한다. 상위 레이어가 하위 레이어의 내부를 직접 다루면 경계가 깨진다.

**이론 동기화** — API · naming · 레이어 소유권이 바뀌면 같은 작업에서 theory.md (+ 영향 받는 시스템 문서) 를 업데이트한다. 코드와 이론이 따로 놀면 이론이 죽는다.

---

## 컴포넌트 결정 단위

```
App       = isDark × primaryColor × statusColors                 (Provider, 1 회)
Component = Color(color × variant × status)                      (컴포넌트마다)
          × Shape(size + 개별 padding/paddingX/paddingY/radius/gap + Box 의 shadow)
          × Motion(role)
          × Interaction(disabled/loading + .is-interactive opt-in)
          × Layout(width/height · position/inset/zIndex · tilt · grow/shrink/selfAlign/colSpan · clip/scroll · srOnly)
```

Provider 는 `StudioUIProvider` (앱 단위 isDark · primaryColor · statusColors. DOM wrapper 없음 — `documentElement.style.setProperty` 로 side-effect. App root 의 layout 영향 0) + `ToastProvider` (queue + portal 만 — `useToast()` 로 `show / dismiss / dismissAll` dispatch). 두 Provider 는 독립. Toast 가 필요한 앱만 `<ToastProvider>` 마운트.

**ShapeSizes ladder = 컴포넌트 위계 vocabulary** — 5 단 (xs/sm/md/lg/xl) 은 *App 단위 size toggle 아님*. 각 컴포넌트가 *자기 자연스러운 자리* 에 default 로 앉음 (Button=md, Chip=sm, Badge=xs). 사용자는 `size` prop 으로 *다른 단계 선택* 가능. Modern Editorial & Quiet Cream 의 *한 호흡* 미적 정체성은 *각 단계의 절대값* 으로 한 번 굳어짐. **App-level scale toggle 없음 — `appScale` Provider prop 폐기.**

**Color props**
- `color` — SurfaceColors (`canvas · subtle · elevated · overlay`) 또는 AccentColors (8 색: `terracotta · rust · mustard · sage · mauve · teal · sky · stone`) 또는 `"primary"` alias
- `variant` — `solid · tonal · plain · outline · ghost` (강도 ladder 5 단). `plain` 은 `tonal` 과 같은 면색이되 border 없음 (tonal = outline 있는 버전)
- `status` — `default · error · warning · success · info`

**Shape props**
- `size` — 컴포넌트별 ladder 자리. default 는 컴포넌트마다 다름. text variant 가 있는 컴포넌트 (Text) 는 size 대신 variant 로 위계 선택 (text variant 와 ShapeSizes ladder 직교).
- 개별 override — **`padding · paddingX · paddingY · radius · gap · measure` 6 종** prop 노출 (height · icon · shadow 는 시스템 내부 — 컴포넌트가 자기 size 로 결정). `measure` = prose 줄길이(max-width) — width ladder 와 직교
- `shadow?: 'sm' | 'md' | 'lg'` (Box) — shadow ladder 한 단계 선택 (3 levels, scale 무관)
- `texture?: 'dots' | 'grid' | 'lines'` (Box) — surface 배경 패턴 (Shape standalone facet · shadow 와 같은 자리). ink=semantic.border, period=`textureCell` 상수. 데코 표면용 (Plot 등 기능 grid 와 겹치지 말 것)

**Layout props** — Box 가 forward (Templates 제외 모든 컴포넌트가 받음)
- 자기 크기 — `width · height · minWidth · maxWidth · minHeight` : intent (`full · auto · fit · min · max · screen`) 또는 ladder (`xs..xl`, width/height 각자 절대값)
- 자기 자리 — `position` (`relative · absolute · fixed · sticky`), `inset` + 4 단변 (`insetTop · ...`) : ShapeSizes ladder 재사용, `zIndex` : tier (`base · raised · sticky · overlay · modal · toast`)
- 자기 기울기 — `tilt` : 회전 transform. 3 단 magnitude × 부호 (`xs · sm · md · -xs · -sm · -md` = 1·2·3deg ±). position/inset 가족 (Shape facet 아님 — 모든 컴포넌트 forward). 데코 배치용 (editorial 도판 등)
- 자기 흐름 — `grow · shrink` (boolean), `selfAlign` (`start · center · end · stretch · baseline`), `colSpan` (number 1..12 — 부모 Grid 에서 차지할 column 수, grid 자식 한정)
- 자기 container — `clip` (boolean), `scroll` (`none · y · x · both`)
- 자기 출현 — `srOnly` (boolean) : sr-only 자리 (시각 0 점유 + a11y tree 존속). `display:none` 은 React `{cond && ...}`, `aria-hidden` 은 HTMLAttributes 로 free.
- **Responsive** — 모든 Box-level prop 이 `ResponsiveValue<T>` 받음. 단일 값 `width="lg"` (모든 viewport) 또는 객체 `width={{ mobile: "full", tablet: "lg" }}` (viewport 별). Breakpoint 3 단 — `mobile` (< 768px, base) · `tablet` (768~1279px) · `desktop` (≥ 1280px). cascading min-width 메커니즘이지만 시스템 정체성은 *viewport parity* — mobile 이 base 라고 *시스템이 말하지 않음*.
- display-mode prop (Stack/Inline 의 `align · justify · wrap`, Grid 의 `columns · rows · rowGap · columnGap`) 은 *해당 Primitive 의 자기 정체성* — forward 안 됨. 모두 `ResponsiveValue<T>` 받음 (Box-level layout 과 같은 viewport parity).
- `<Spacer />` atom — *빈 공간 채우기* (margin 부재의 짝).

**rem 단위** — 모든 size 토큰은 rem (base 16px = 1rem). 사용자가 browser/OS 폰트 크기 키우면 비례 확대 (접근성 기본 작동).

---

## 절대 규칙 5

1. **TS 토큰만** — raw hex · CSS var literal · inline style 의 색·크기·시간 직접 주입 금지. TS 상수가 *유일한* 정의 위치. 컴포넌트는 `tokens.color.X.Y` · `tokens.shapes.height.md` 같은 참조 객체로만 접근.
2. **CSS 클래스만** — 런타임 컴포넌트는 `resolveXxxClass()` 결과 className 만 적용. inline style 로 토큰 값 주입 금지.
3. **Primitive 이상 raw HTML 금지** — Molecule 부터는 `div · span · p · button · input` 직접 렌더 금지. Primitive 또는 Atom 으로 합성. Atom 은 자기 root 에 한해 raw 1 회.
4. **확장, 우회 금지** — 요구사항이 시스템으로 표현 안 되면 *layer / 토큰을 확장*. 로컬 스타일로 해결 안 함.
5. **Palette 격리** — `tokens/palette.ts · tokens/accent-slots.ts` 의 *값* 은 codegen 한 모듈만 import. resolver / provider / 컴포넌트 import 시 빌드 fail (eslint `no-restricted-imports` + 패키지 인터페이스 차단).

---

## 작업 완료 전 체크

- [ ] theory.md 와 충돌하는 개념이 없는가
- [ ] TS 토큰만 참조했는가 — raw hex · `var(...)` literal · inline style 없음. `tokens` 객체로만 접근.
- [ ] 레이어 경계를 지켰는가 — raw HTML 이 Molecule 이상에 없음
- [ ] 패키지 경계를 지켰는가 — `web → core` 만, 역방향 없음
- [ ] API · naming · 레이어 소유권이 바뀌었다면 theory.md (+ 영향 받는 시스템 문서) 를 업데이트했는가
- [ ] 수치를 바꿨다면 정본은 `docs/tokens/` (구 values.md 의 도메인별 분해본) 한 곳만 갱신. Systems 문서는 *개념을 지탱하는 anchor 상수만* 인라인하고 "정본 Tokens" 각주를 단다 — 표·ladder 전수는 Tokens 에만 두고 시스템 문서에 망라 중복 금지 (#2-A)
- [ ] 컴포넌트 카탈로그 (현재 보유 / 향후 계획) 가 바뀌었다면 components/README.md 갱신했는가
