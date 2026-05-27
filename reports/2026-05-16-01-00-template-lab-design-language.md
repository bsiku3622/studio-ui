# /demo/template-lab 의 디자인 언어

`/demo/template-lab` 은 신규 App 템플릿(`AppFrame`, 작명 임시) 을 검증하기 위한
proof-of-concept 데모다. 컨텐츠는 `/demo/dashboard` 의 그것을 그대로 가져왔고
(같은 Hero · StatsRow · EngagementCard · CustomersCard · InviteCard ·
VariantLadder), 셸만 `AppShell` 이 아니라 `AppFrame` 으로 교체됐다. 이 문서는
그 페이지가 어떤 시각 어휘 위에 서 있는지, 그리고 *왜* 그 어휘를 골랐는지 정리한다.

문서는 시각(눈에 보이는 것) 만이 아니라, 그 시각을 만든 *결정* 도 함께 적는다.
디자인 언어는 결국 결정의 누적이다.

---

## 1. 한 줄로

> SaaS dashboard 의 chrome 어휘를 cream/editorial 토큰 위에 얹은 것 — Linear ·
> Notion 같은 prod app 의 골격에 Studio UI 의 따뜻한 surface · OKLCH accent ·
> 절제된 위계가 깔린 형태.

---

## 2. Chrome — 골격이 만드는 시각

### 2.1 전체 폭 헤더 + 헤더 아래 사이드바

`AppShell` 의 전통적인 어휘 — 헤더가 가로 끝까지 깔리고, 그 아래에 사이드바와
본문이 좌·우로 자리. Claude.ai 같은 *brand-in-sidebar* 어휘도 고려했지만
(`2026-05-15-23-16-template-redesign.md` 참고), 마지막에 *brand-in-header* 로 롤백했다.
이유 — 사용자가 이미 익숙한 SaaS chrome 어휘를 굳이 깰 필요가 없고, dock/drawer
패턴과의 일관성(모든 패턴에서 brand 가 헤더의 좌측) 도 챙긴다.

### 2.2 viewport 고정 (locked) — 본문만 스크롤

`100dvh` grid + `overflow: hidden`. 본문 영역만 `overflow-y: auto`. 헤더와
사이드바는 viewport 에 못 박혀 있다. 데스크톱 SaaS 의 표준 어휘 —
*"창" 비유* (창틀은 고정, 콘텐츠 패널만 스크롤).

> 모바일에선 이 모델이 깨진다. 그래서 `AppFrame` 의 `navPattern` 이
> `ResponsiveValue` 로 정의되어 있고, mobile breakpoint 에선 자동으로 dock 으로
> 전환된다 (`{ mobile: "dock", tablet: "sidebar", desktop: "sidebar" }`). 같은
> nav IA 한 벌이 양쪽 모드 모두를 렌더한다.

### 2.3 본문 패딩은 `padding.lg`

`/demo/dashboard` 의 `AppShell.appShellMain` 과 같은 어휘
(`padding: lg, gap: lg, flex column, overflowY auto`). 한 번 더 키워서 `xl` 도
시도했지만, dashboard 와의 시각 매칭을 위해 다시 `lg` 로. *"editorial 답게
충분히 넉넉하되, dashboard chrome 의 호흡과 일치"* 가 기준이었다.

---

## 3. Header — 좌측 brand · 우측 액션 클러스터

### 3.1 좌측 brand

- primary solid `1.75rem` 사각 + 안에 frame 아이콘
- `gap="sm"` 으로 텍스트 (`Heading variant="h3" level={1}`) 와 연결
- 텍스트 사이즈를 `Text variant="body"` → `Heading variant="h3"` 으로 키운 건
  레퍼런스(같은 디자인 언어를 쓰는 다른 SaaS) 의 brand 자리와 비교한 결과 —
  body 사이즈는 chrome text 자리 어휘에 가까워 *brand* 의 무게를 못 받음.

### 3.2 우측 액션 클러스터 (`gap="md"`)

- **SearchTrigger** — `Box as="button"` `color="elevated"` `paddingX="md"`
  `paddingY="xs"` `radius="md"` 의 trigger 버튼. 안에 검색 아이콘 + "Search · run
  command" placeholder + `Kbd ⌘ K`. 폭 20rem. `IntegratedAppPage` 와 같은 어휘
  (Command Palette 호출 자리).
- **알림** — stone ghost `IconButton`, bell 아이콘
- **도움말** — stone ghost `IconButton`, question circle 아이콘
- **Divider** `orientation="vertical"`
- **Avatar** size `md`, `SB`

이전 단계에서 시도한 *데모 사이트의 Header 컴포넌트* (Studio UI · Docs · Demo
링크) 는 제거됐다 — *앱 chrome 안에 데모 사이트 메타 nav 가 들어오는 컨텍스트
미스매치* 가 문제였다. 그 자리에 가상 SaaS 의 actions 가 들어왔다.

### 3.3 헤더의 gap 어휘

`gap.lg` 가 헤더 전체의 flex gap, `gap.md` 가 액션 클러스터 내부. 그리고 nav
항목들 사이는 `gap.xl` — *멀수록 더 큰 호흡*. 좌측 brand 와 액션 클러스터 사이는
`Spacer` 가 끝까지 밀어주는 자리.

---

## 4. Sidebar — Workspace · Team + Pro plan

### 4.1 Sidebar 컴포넌트 그대로 사용

`AppShell + AppSidebar` 의 시각을 그대로 — `Sidebar` 컴포넌트 자체에 `surface.subtle`
bg, 우측 1px border, paddingY md, paddingX sm 어휘가 있다. `AppFrame` 의 sidebar
pattern 은 이 컴포넌트를 *그대로* 사용한다 (자체 css 새로 짜지 않음). nav data
IA 를 `Sidebar.Section` + `NavItem` 으로 기계적 렌더.

### 4.2 IA — data, 두 그룹

```ts
{ id, label, group?, icon?, trailing? }
```

- **Workspace**: Overview · Customers (`trailing="12.4k"`) · Orders · Analytics · Settings
- **Team**: Members · Billing · Integrations

`group` 이 자동으로 `Sidebar.Section.title` 의 stone overline 어휘로 렌더된다.
`trailing` 은 string 으로 좁힌 고정 어휘 — sidebar/drawer 에서 stone tonal Badge,
rail/dock 에서 무시. 임의 ReactNode escape hatch 없음 (2A 결정).

### 4.3 Sidebar.Bottom — Pro plan card

`Card elevation="sm"` 안에 `Pro plan` overline + HelperText(`3,420 / 5,000 events`) +
`ProgressBar value={68}` + 풀 폭 `outline` Upgrade 버튼. AppSidebar 와 토씨 하나
틀리지 않게 매칭. `AppFrameProps.navBottom?: ReactNode` 슬롯이 이 자리.

---

## 5. Collapsed — Rail 모드의 시각

### 5.1 토글 방식 — active-click

`foldable` prop 없음 (sidebar 는 항상 접을 수 있음). 별도 toggle 버튼 없음.

> **이미 active 인 NavItem 을 한 번 더 클릭하면 collapsed 토글.** 다른 NavItem
> 클릭은 active 변경 + 강제 expand.

이 어휘는 토글이 *별도 chrome* 이 아니라 *사용자의 자연스러운 동작* 안에 녹아
있다는 점에서 brilliant — 토글 버튼 자리 자체가 사라져 chrome 이 더 깔끔하다.

### 5.2 Rail 의 시각

- grid template column 의 첫 열이 `sidebarWidth (15rem) → RAIL_WIDTH (4rem)` 으로
  motion `state` (160ms standard) transition.
- NavItem 대신 **IconButton stack** (`Stack gap="xs" align="center"`).
- active 항목: `color="primary" variant="tonal"` — 정사각형 tonal bg.
- non-active: `color="stone" variant="ghost"`.
- size `md` (`height.md = 2rem`) — 다른 NavItem 의 height 와 일관.
- `aria-label` 로 라벨 보존 (visual 은 icon 만).

### 5.3 Rail 에서 *안 보이는 것*

- Sidebar.Section 의 group title (Workspace · Team) — visual 숨김
- NavItem 의 visible label / trailing badge — 숨김
- `Sidebar.Bottom` (Pro plan card) — `navBottom` 안 렌더

`navBottom` 의 자리는 *수평 폭에 의존* 하기 때문에 (HelperText · ProgressBar ·
full-width Button), 4rem 안에 들어갈 수 없다. 사용자가 별도 collapsed 어휘를
만들고 싶다면 그건 별도 prop 으로 (현재 미구현).

---

## 6. 데이터 IA 의 형태 결정 — `icon` 은 *raw SVG primitives*

`AppFrame` 의 가장 큰 결정 중 하나 — nav data 의 `icon` 어휘를 어디서 wrap 할 것인가.

- 사용자가 `<Icon size="md">` 로 wrap 한 ReactNode 를 넘기면 NavItem 호출 시엔
  정상이지만, rail 모드의 IconButton 은 자체 `<svg>` 안에 children 을 받아 SVG
  primitives 를 기대한다 → 이중 SVG 가 되어 시각 깨짐.
- 해결: data 의 `icon` 은 *raw SVG primitives* (path/line/rect 등의 fragment).
  AppFrame 이 렌더 시 NavItem 경로면 `<Icon size="md">{icon}</Icon>`, IconButton/Dock
  경로면 그대로 전달.

```tsx
// 사용자 입장:
const NAV = [
  {
    id: "overview",
    label: "Overview",
    group: "Workspace",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        ...
      </>
    ),
  },
];
```

이 결정의 *이유* — AppFrame 이 모든 nav 렌더 (NavItem · IconButton · Dock) 의
size wrap 을 *자기가 책임* 진다. 사용자는 *모양만* 정하고 *크기는 시스템* 이
결정. 같은 IA 가 모든 pattern 으로 기계적 렌더되는 D3 의 원칙에 부합.

---

## 7. 본문 — 컨텐츠는 어디로 갔나

`/demo/dashboard` 의 본문 컨텐츠를 그대로 가져왔다. `AppShell` 과 `AppFrame` 이
같은 본문 어휘(`padding.lg`, `gap.lg`, `flex column`) 라 sections (DemoNav · Hero
· AlertBanner · StatsRow · ...) 가 *바꿀 필요 없이* 그대로 작동한다.

특이점 — DemoNav (Foundation · Components · Stress · Dashboard · ... 칩 줄) 가
본문 첫 자리에 있다. 데모 사이트 전체 nav 인데 *앱 chrome* 안에 있어서
컨텍스트 미스매치로 보일 수 있다. dashboard 와 동일 컨텐츠 유지를 위해 일단
그대로 두지만, 진짜 SaaS 페이지였다면 빠질 자리다.

---

## 8. 결정의 누적으로 본 디자인 언어

이 페이지에서 *유의미한 결정* 만 따로 빼면:

| 결정 | 선택 | 대안 | 이유 |
|---|---|---|---|
| Chrome 모델 | 전체 폭 헤더 + 하단 sidebar | brand-in-sidebar (Claude) | SaaS 익숙함 · 패턴 간 일관성 |
| 본문 패딩 | `lg` | `xl` | dashboard 매칭 |
| Brand 시각 | 사각 + Heading h3 | 텍스트만 / body | "brand 무게" 확보 |
| 검색 자리 | button-style trigger | 인라인 SearchInput | Command Palette 호출 어휘 |
| Collapse 토글 | active-click | 별도 panel-left 버튼 | chrome 단순화 |
| Rail 항목 | IconButton stack | NavItem icon-only | 정사각형 시각 |
| `navBottom` rail | 안 보임 | 압축 표현 | 수평 폭 의존 컨텐츠 |
| `icon` data 형태 | raw SVG primitives | `<Icon>` wrap | 모든 pattern 기계적 렌더 |

이 결정들이 함께 만드는 *느낌* — *익숙한 dashboard chrome 인데 어딘가 따뜻하고
절제된*. cream surface + OKLCH accent + 5 단 shape ladder 위에서 어휘는
넘치지 않게 절제됐고, motion (160ms standard) 으로 변화는 부드럽다.

---

## 9. 미해결

- DemoNav 의 자리 — 사이트 메타 nav vs 앱 chrome 의 충돌
- rail 모드의 `navBottom` 자리 (현재 안 보임)
- 작명 — `AppFrame` · `AppFrameNavItem` · `AppFrameNavPattern` 모두 임시
- Page · Focus 아키타입의 디자인 언어 (이 문서는 App 만 다룸)
