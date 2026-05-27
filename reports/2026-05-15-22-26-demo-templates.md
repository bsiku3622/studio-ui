# Demo 앱 템플릿 구조 — 어떤 페이지가 어떤 골격 위에 서 있는가

`apps/demo` 에는 페이지가 19 개 있다. 같은 디자인 시스템을 쓰는데도 어떤 페이지는
"앱"처럼 보이고 (사이드바 고정, 본문만 스크롤), 어떤 페이지는 "웹사이트"처럼 보인다
(창 전체가 위아래로 스크롤). 이 차이는 우연이 아니라 **각 페이지가 어떤 *템플릿* 위에
앉아 있는가** 로 결정된다.

이 문서는 그 골격을 풀어 설명한다. 먼저 "템플릿"이 무엇인지, 그 다음 5 개 템플릿이
각각 어떤 자리인지, 마지막으로 19 개 페이지를 하나하나 어떤 골격 위에 있는지 짚는다.

---

## 1. 템플릿이란 무엇인가

Studio UI 의 레이어는 아래에서 위로 이렇게 쌓인다.

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

`Templates` 는 맨 위 레이어다. 컴포넌트가 *내용물* (버튼 · 카드 · 표) 이라면, 템플릿은
그 내용물을 담는 *방의 구조* 다. 벽이 어디 있고, 천장이 얼마나 높고, 문이 어느 쪽에
달려 있는지를 정한다.

중요한 규칙 하나 — **템플릿은 컨텐츠를 직접 소유하지 않는다.** 템플릿은 "헤더 자리",
"사이드바 자리", "본문 자리" 같은 *빈 슬롯* 만 제공하고, 그 안에 무엇을 넣을지는
페이지가 결정한다. 그래서 같은 `AppShell` 템플릿을 쓰는 페이지 6 개가 서로 전혀 다르게
보일 수 있다 — 골격은 같고 내용물만 다르기 때문이다.

템플릿은 모두 `@studio-ui/web` 의 `templates/` 폴더에 살고, 총 5 개다.

---

## 2. 가장 중요한 갈림길 — 두 가지 페이지 전략

구조가 헷갈리는 진짜 이유는 여기에 있다. 데모의 페이지들은 **서로 양립할 수 없는 두
부류** 로 갈린다. 이 갈림길을 먼저 이해하면 나머지는 쉽다.

### 갈래 A — "앱 골격" 계열 (`AppShell` 안에 들어감)

`AppShell` 은 화면을 **viewport 에 못 박는다.** 전체 높이를 `100vh` 로 고정하고,
헤더 · 사이드바 · 본문을 grid 로 배치한다. 이때 **스크롤되는 것은 본문(main) 영역
하나뿐** 이다. 헤더와 사이드바는 화면에 붙박이로 남는다.

비유하자면 *데스크톱 애플리케이션의 창* 이다. 창틀(헤더 · 사이드바)은 고정이고,
내용 패널만 스크롤바를 가진다.

### 갈래 B — "페이지 스크롤" 계열 (`Section` 으로 쌓음)

`Section` 기반 페이지는 정반대다. viewport 에 못 박지 않는다. 위에서 아래로 블록을
쌓아 올린 *일반 문서* 이고, **창 전체가 통째로 스크롤** 된다. 헤더도 붙박이 chrome 이
아니라 페이지가 맨 위에 손수 깐 띠(strip)일 뿐이다.

비유하자면 *마케팅 웹사이트나 블로그 글* 이다. 끝까지 읽으려면 페이지 전체를 내린다.

> 한 페이지는 둘 중 하나다. `AppShell` 에 들어간 페이지는 절대 `Section` 으로 본문을
> 쌓지 않고, `Section` 페이지는 절대 `AppShell` 안에 들어가지 않는다. 데모 페이지를
> 볼 때 "이건 A 인가 B 인가?" 를 먼저 물으면 구조가 단숨에 정리된다.

---

## 3. 5 개 템플릿 사전

### AppShell — 앱 골격의 뿌리

갈래 A 의 토대. `100vh` grid 로 헤더(상단 row) · 사이드바(좌측 col) · 본문(나머지)을
배치한다. 본문만 `overflow-y: auto` 라서 본문만 스크롤한다.

- **슬롯**: `header` (필수), `sidebar` (선택)
- **본문 패딩**: `appShellMain` 클래스가 `padding.lg` 로 소유 — 그 위에 올라타는
  다른 템플릿(DocsLayout · DashboardLayout)은 패딩을 다시 주지 않는다.
- 사이드바를 안 넘기면 헤더 + 본문만 있는 단순 grid 가 된다.

### DashboardLayout — AppShell + 대시보드 슬롯

`AppShell` 을 그대로 감싸고, 본문 위에 **toolbar** (필터 칩 · 검색 · 액션 줄), 본문
오른쪽에 sticky **filter** 패널 슬롯을 추가한다. `filter` 를 넘기면 본문이 `1fr` +
필터폭 2-column grid 가 되고, 안 넘기면 그냥 본문만 나온다.

- **슬롯**: `header`, `sidebar`, `toolbar`, `filter` — AppShell 슬롯의 상위 집합

### DocsLayout — AppShell + 목차

역시 `AppShell` 을 감싸고, 본문을 **본문 article + 우측 sticky 목차(aside)** 2-column
으로 나눈다. 문서 사이트 전용.

- **슬롯**: `header`, `sidebar`, `toc`
- 본문 패딩은 `appShellMain` 이 이미 소유하므로 `DocsLayout` 은 패딩을 다시 주지 않는다.

### Section — 페이지 스크롤 계열의 한 호흡

갈래 B 의 토대. 한 개의 `Section` 은 *세로로 쌓이는 블록 하나* 다. full-bleed 배경 +
가운데 정렬 컨테이너(최대 72rem) + 위아래 패딩으로 이루어진다.

- `tall` 을 켜면 최소 높이 `100vh` + 자식 수직 중앙정렬 — Hero · CTA 의 "한 화면 한 호흡".
- `tall` 을 끄면 자기 내용만큼의 높이 — 일반 섹션.
- `color` 로 배경(canvas · subtle · elevated)을 골라 섹션끼리 띠를 구분한다.

페이지 하나는 보통 `Section` 여러 개를 위에서 아래로 이어 붙여 만든다.

### AuthLayout — 가운데 카드 (로그인 자리)

화면 정중앙에 카드 하나를 띄우는 골격. 로그인 · 회원가입 · 비밀번호 찾기 자리.

- **슬롯**: `header` (카드 위 로고), `footer` (카드 아래 약관 링크), 본문은 `Card` 로 감쌈
- **주의**: 데모 19 개 페이지 중 이 템플릿을 쓰는 페이지는 **하나도 없다.** (4 절 참고)

---

## 4. 페이지 19 개 — 하나씩

라우팅은 `App.tsx` 가 정의한다. 아래는 라우트 순서대로, 각 페이지가 어느 갈래 ·
어느 템플릿에 앉아 있는지다.

### 갈래 A — AppShell 계열 (6 페이지)

**`/demo` · DemoIndexPage** — `AppShell` (헤더만, 사이드바 없음). 데모 16 종을 카드
grid 로 나열하는 인덱스. 가장 단순한 AppShell 사용례 — 헤더 한 줄 + 스크롤되는 카드 본문.

**`/demo/foundation` · FoundationPage** — `AppShell` (헤더만). 5 시스템(Color · Shape ·
Motion · Text · Layout)의 토큰 실제 값을 swatch · box 로 시각화. 본문은 `Card` 를
세로로 쌓은 토큰 카탈로그.

**`/demo/components` · ComponentsPage** — `AppShell` (헤더만). Atom · Molecule ·
Component 거의 전부를 한 페이지에 진열하는 갤러리. 페이지 안에 `Section` 이라는 *로컬
헬퍼 컴포넌트* 를 직접 정의해 쓰는데, 이건 템플릿 `Section` 과 **이름만 같고 무관하다** —
그냥 "제목 + Card" 묶음용 작은 헬퍼다.

**`/demo/dashboard` · DashboardPage** — `AppShell` + **사이드바**. `cream2.html` 디자인
앵커를 복원한 페이지. Hero · 통계 줄 · Engagement · Customers 등 섹션 컴포넌트를 본문에
쌓는다. AppShell 에 사이드바를 끼운 첫 사례.

**`/demo/stress-test` · StressTestPage** — `AppShell` (헤더만). 모든 컴포넌트에 비정상적으로
긴 문자열 · 다국어 · 이모지를 넣어 overflow 처리를 검증. ComponentsPage 처럼 로컬
`Section` 헬퍼를 쓴다 (템플릿 아님).

**`/demo/app` · IntegratedAppPage** — `AppShell` + **사이드바**. "Studio Press" 라는 가상
제품을 통째로 시뮬레이션. Dashboard · Docs · Settings · Billing · Auth 등을 *자체 view
state* 로 분기한다 (URL 안 바뀜). AppShell 위에 DemoNav 띠를 하나 더 얹은 점이 특이.
참고로 이 페이지의 로그인 화면(`AuthView`)은 `AuthLayout` 템플릿이 아니라 `Card` 로
손수 만든 것이다.

### 갈래 A 변형 — DashboardLayout (1 페이지)

**`/demo/admin` · AdminPage** — `DashboardLayout`. 고객 관리 제품 시뮬레이션. `header` ·
`sidebar` · `toolbar` (브레드크럼 + Export/Save 버튼) · `filter` (Plan · Status 셀렉트)
**4 개 슬롯을 모두 사용** 하는 유일한 페이지 — DashboardLayout 의 기능을 가장 충실히
보여준다. DataTable · NotificationCenter · Toast 를 함께 통합.

### 갈래 A 변형 — DocsLayout (2 페이지)

**`/docs/*` · DocsApp** — `DocsLayout`. 레포의 `docs/**/*.md` 를 실제로 읽어 렌더하는
진짜 문서 사이트. `sidebar` 는 `DOCS_GROUPS` 자동 nav, `toc` 는 로드된 markdown 의
heading 추출. 본문은 `MarkdownRenderer` 가 markdown → Studio UI 컴포넌트로 변환.

**`/demo/docs` · DocsPage** — `DocsLayout`. 위와 달리 markdown 을 읽지 않고 본문을
*손수 작성한* 문서 미리보기. DocsLayout 의 시각 자체를 보존·검증하는 용도.

### 갈래 B — Section 계열 (10 페이지)

이 페이지들은 `AppShell` 에 들어가지 않는다. 대신 맨 위에 헤더 띠를 손수 깔고
(`<Box paddingX paddingY borderBottom>` 안에 `<Header />`), 그 아래 `Section` 을 쌓는다.

**`/` · LandingPage** — `Section` ×3. Studio UI 자체의 랜딩 페이지. Hero(`paddingY="section"`)
+ 5 시스템 소개(`color="subtle"`) + CTA 세 섹션. 헤더는 `Header` 를 감싼 띠 하나.

**`/demo/marketing` · MarketingPage** — `Section` 다수. 가상 제품 "Studio Press" 의 풀
마케팅 페이지. Hero(`tall`) · Stat · Features · Pricing · Testimonials · FAQ · CTA(`tall`) ·
Footer 를 각각 별도 컴포넌트로 만들어 이어 붙인다. Section 계열의 가장 본격적인 사례.

**`/demo/mobile` · MobilePage** — `Section` ×1. 375×812 디바이스 프레임 안에 5 탭
bottom-nav 모바일 앱을 렌더. 바깥 페이지는 `Section` 하나 + 헤더 띠 2 개(Header · DemoNav).

**`/demo/theme-lab` · ThemeLabPage** — `Section` ×1. isDark · primaryColor · statusColors
를 라이브로 토글하는 테마 에디터. 헤더 띠 2 개 + `Section` 한 개 안에 컨트롤 · 프리뷰.

**`/demo/a11y` · A11yPage** — `Section` ×1. 키보드 내비게이션 뷰어. 마지막 누른 키 ·
focus 위치 · tab 순서를 실시간 표시. 헤더 띠 2 개 + `Section` 한 개.

**`/demo/responsive` · ResponsivePage** — `Section` ×1. 같은 페이지가 viewport 폭에 따라
sidebar → top tabs → bottom nav 로 변형되는 모습을 stage 안에서 시연. 헤더 띠 2 개 + `Section`.

**`/demo/motion` · MotionPage** — `Section` ×1. 6 개 모션 role 의 timing · easing 을
시각화. 헤더 띠 2 개 + `Section`.

**`/demo/dev` · DevPage** — `Section` ×1. `tokens` 객체 전체를 path · CSS var · computed
값 3 열로 펼치는 토큰 인스펙터. 헤더 띠 2 개 + `Section`.

**`/demo/ai` · AiPage** — `Section` ×1. 프롬프트를 결정론적 mock 으로 카드 spec 으로
환원하는 AI 카드 생성기 (실제 LLM 없음). 헤더 띠 2 개 + `Section`.

**`/demo/brand` · BrandPage** — `Section` ×1. cream/editorial 어휘가 4 medium(dashboard ·
marketing · docs · mobile)에서 같은 호흡인지 옆자리 비교. 헤더 띠 2 개 + `Section`.

---

## 5. 한눈에 보는 표

| 페이지 | 라우트 | 갈래 | 템플릿 | 사이드바 | 비고 |
|---|---|---|---|---|---|
| LandingPage | `/` | B | Section ×3 | — | Studio UI 랜딩 |
| DocsApp | `/docs/*` | A | DocsLayout | ✓ | 실제 markdown 문서 사이트 |
| DemoIndexPage | `/demo` | A | AppShell | — | 데모 인덱스 |
| FoundationPage | `/demo/foundation` | A | AppShell | — | 토큰 시각화 |
| ComponentsPage | `/demo/components` | A | AppShell | — | 컴포넌트 갤러리 |
| DashboardPage | `/demo/dashboard` | A | AppShell | ✓ | cream2 앵커 |
| AdminPage | `/demo/admin` | A | DashboardLayout | ✓ | 4 슬롯 전부 사용 |
| DocsPage | `/demo/docs` | A | DocsLayout | ✓ | 손수 쓴 문서 미리보기 |
| StressTestPage | `/demo/stress-test` | A | AppShell | — | overflow 검증 |
| MarketingPage | `/demo/marketing` | B | Section 다수 | — | 풀 마케팅 페이지 |
| MobilePage | `/demo/mobile` | B | Section ×1 | — | 디바이스 프레임 |
| ThemeLabPage | `/demo/theme-lab` | B | Section ×1 | — | 테마 에디터 |
| A11yPage | `/demo/a11y` | B | Section ×1 | — | 키보드 nav 뷰어 |
| ResponsivePage | `/demo/responsive` | B | Section ×1 | — | 적응형 nav |
| MotionPage | `/demo/motion` | B | Section ×1 | — | 모션 갤러리 |
| DevPage | `/demo/dev` | B | Section ×1 | — | 토큰 인스펙터 |
| AiPage | `/demo/ai` | B | Section ×1 | — | AI 카드 생성기 |
| BrandPage | `/demo/brand` | B | Section ×1 | — | 시각 문법 비교 |
| IntegratedAppPage | `/demo/app` | A | AppShell | ✓ | 통합 제품 시뮬레이션 |

**템플릿별 사용 횟수**

| 템플릿 | 사용 페이지 수 |
|---|---|
| AppShell (직접) | 6 |
| DocsLayout | 2 |
| DashboardLayout | 1 |
| Section | 10 |
| AuthLayout | **0** |

---

## 6. 관찰 — 구조에서 눈에 띄는 점

읽다 보면 자연스럽게 드러나는 빈자리와 불균형이 있다. 고치라는 뜻은 아니고, 구조를
이해할 때 알아두면 좋은 것들이다.

**AuthLayout 은 데모에서 한 번도 안 쓰인다.** 템플릿은 5 개 정의돼 있지만 실제로
앉아 있는 페이지는 4 개 템플릿뿐이다. `IntegratedAppPage` 의 로그인 화면조차
`AuthLayout` 이 아니라 `Card` 로 손수 만들어졌다. 즉 AuthLayout 은 *정의는 됐지만
시연되지 않은* 템플릿이다.

**갈래 B 페이지들은 헤더 띠를 매번 복붙한다.** Section 계열 페이지 8 개
(Mobile · ThemeLab · A11y · Responsive · Motion · Dev · Ai · Brand)는 거의 똑같은
`<Box paddingX="lg" paddingY="sm" borderBottom>` 헤더 띠를 — 그것도 Header 용 · DemoNav
용 2 개씩 — 페이지마다 그대로 반복한다. AppShell 이 `header` 슬롯으로 해결하는 일을
B 계열은 손으로 다시 깐다. "Section 계열 페이지를 위한 헤더 띠" 가 시스템에 빈자리로
남아 있다는 신호다.

**같은 AppShell 계열인데 본문 패딩 · DemoNav 자리가 제각각이다.** AppShell 을 직접
쓰는 페이지들은 `Stack` 에 `padding="lg"` 를 직접 주기도 하고(Foundation · Components),
안 주기도 하고(Dashboard), DemoNav 를 본문 맨 위에 넣기도 하고 헤더 안에 넣기도 한다.
골격은 같아도 그 골격을 *채우는 관습* 은 페이지마다 흔들린다.

**"Section" 이라는 이름이 두 가지를 가리킨다.** `templates/Section` (마케팅 한 호흡
템플릿)과, `ComponentsPage` · `StressTestPage` 가 내부에 정의한 로컬 `Section` 헬퍼는
이름만 같고 전혀 다른 것이다. 코드를 읽을 때 import 출처를 확인해야 헷갈리지 않는다.
