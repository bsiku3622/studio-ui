# 템플릿 구조 재설계 — App 아키타입과 AppFrame PoC

기존 템플릿 5종(AppShell · DashboardLayout · DocsLayout · AuthLayout · Section)이
과파편화돼 있고 모바일을 지원하지 못한다는 진단에서 출발해, 템플릿 구조를 새로
설계했다. 이 문서는 그 합의 내용과, 합의를 검증하려고 만든 첫 proof-of-concept
(`AppFrame`)을 정리한다.

> 작명은 아직 확정되지 않았다. 이 문서와 코드의 `AppFrame` 은 *임시 이름* 이다.

---

## 1. 기존 구조의 문제

- **"앱 골격" 템플릿이 3개로 쪼개져 있다.** AppShell · DashboardLayout · DocsLayout
  은 사실 같은 것이다. DashboardLayout = AppShell + toolbar/filter 슬롯,
  DocsLayout = AppShell + toc 슬롯. 차이는 *슬롯 설정* 일 뿐 별도 템플릿이 아니다.
  셋 중 하나를 고르게 하는 것 자체가 최소 선택 원칙에 역행한다.
- **AppShell 은 데스크톱 전용이다.** `100vh` grid + 고정 사이드바는 모바일에서
  무너진다. 그래서 모바일이 `MobilePage` 라는 별도 데모로 격리됐다.
- **내비게이션 패턴이 축으로 존재하지 않는다.** sidebar · 햄버거 · dock · floating
  navbar 는 앱마다 고르는 결정인데 템플릿에 박혀 있다.
- **Section 은 부모 템플릿이 없어 방치됐다.** Section 계열 페이지들이 헤더 띠를
  복붙하는 건 Section 을 담을 페이지 템플릿이 없어서다.

---

## 2. 새 구조 — 3 아키타입

화면의 *종류* 는 3가지뿐이라고 본다. 정의축은 **내비게이션 chrome 의 종류** 다.

| 아키타입 | 무엇 | 흡수하는 기존 템플릿 |
|---|---|---|
| App | 지속 nav chrome + 스크롤 본문 | AppShell · DashboardLayout · DocsLayout |
| Page | 위→아래로 긴 스크롤 페이지 (Section 의 부모) | (신규) + Section |
| Focus | nav 없는 단일 작업 한 칸 | AuthLayout (일반화) |

셋 다 responsive — breakpoint 마다 구조를 재편한다.

---

## 3. 확정된 결정 (논의 D1~D3)

### D1 — 아키타입을 가르는 축

App 과 Page 를 가르는 건 스크롤 모델이 아니라 **내비게이션 chrome** 이다.

- **App** — 데스크톱은 viewport 고정(본문만 스크롤), 모바일은 문서 스크롤
  (합의안 B). 모바일에서 App·Page 가 둘 다 문서 스크롤이 되므로, 스크롤은 더
  이상 두 아키타입을 가르지 않는다. 스크롤 모델은 App 의 *데스크톱 한정 뉘앙스* 로
  강등된다.
- **Page** — 모든 사이즈에서 문서 스크롤.
- **Focus** — nav 없음.

별도 `MobileLayout` 은 없다. "모바일 앱" 은 App 아키타입을 좁은 폭에서 본 것이다.

> 합의안 B 가 공짜는 아니다 — 스크롤 컨테이너가 데스크톱(본문 영역)과
> 모바일(body)에서 달라진다. sticky 헤더 · 하단 핀 입력창처럼 *자기 위치를
> 고정* 하는 자식은 두 경우를 다 감당해야 한다. App 의 유일한 비용이다.

### D2 — App 아키타입의 슬롯

| 슬롯 | 슬롯인가 | 비고 |
|---|---|---|
| `header` | ○ (optional) | dock-only 모바일 앱은 헤더가 없을 수 있음 |
| `nav` | ○ (필수) | App 의 존재 이유. data IA |
| `content` | ○ | 스크롤 본문 |
| `aside` | ○ | 2차 패널 (TOC · 필터). 세부는 미결 |
| `toolbar` | ✕ | 특별 거동 없음 → content 의 첫 자식일 뿐 |

`toc` · `filter` 는 별도 슬롯이 아니라 `aside` 에 넣는 *내용물* 이다. 그래서
DocsLayout · DashboardLayout 이 별도 템플릿일 이유가 사라진다.

### D3 — 내비게이션 시스템

- **IA = data.** `[{ id, label, icon?, group?, disabled? }]` 형태의 배열.
  children 합성이 아니다. — *강제된 결론* 이다: navPattern 이 ResponsiveValue 라
  같은 IA 가 코드 재작성 없이 sidebar ↔ dock 으로 바뀌어야 하는데, sidebar 용으로
  쓰인 JSX children 은 dock 으로 재배치되지 않는다. data 만 모든 패턴으로 기계적
  렌더가 가능하다.
- **navPattern = ResponsiveValue.** `{ mobile: "dock", desktop: "sidebar" }` 처럼
  viewport 마다 다른 패턴. 시스템의 기존 `ResponsiveValue<T>` 를 재사용.
- **App 이 주관한다.** IA 가 data prop, navPattern 도 prop 이므로 사용자가 손으로
  조립하는 `<Navigation>` 자식은 없다. App 이 grid 와 nav 렌더를 모두 소유하고,
  내비게이션은 App 의 *내부 렌더러* 다.
- 데이터 자유도는 **고정 어휘(2A)** — 항목별 임의 `render` escape hatch 없음.
  커스텀이 필요한 건 nav 가 아니라 다른 슬롯의 일.

---

## 4. 만든 것 — AppFrame PoC

App 아키타입을 검증하는 첫 구현.

- **템플릿** — `packages/web/src/templates/AppFrame.tsx` (+ `.css.ts`).
- **데모** — `apps/demo` 의 `/demo/template-lab` (`TemplateLabPage`).

API 요약:

| prop | 의미 |
|---|---|
| `brand` | 좌상단 브랜드 (optional) |
| `header` | 헤더 우측 — 검색 · 유저 · 액션 (optional) |
| `nav` | 1차 내비게이션 IA — `AppFrameNavItem[]` (data) |
| `navPattern` | `ResponsiveValue<"sidebar" \| "topbar" \| "dock" \| "drawer">` |
| `activeNav` · `onNavChange` | 활성 항목 + 변경 핸들러 |
| `aside` | 2차 패널 (optional) |

같은 `nav` 배열 하나가 navPattern 에 따라 sidebar · topbar · dock · drawer 로
렌더된다. `drawer` 면 헤더에 햄버거가 자동으로 붙고, `dock` 이면 하단 floating
dock 으로 렌더된다. navPattern 을 `{ mobile: "dock", desktop: "sidebar" }` 로 주면
창 폭에 따라 자동 전환된다. 데모는 헤더의 chip 으로 패턴을 수동 override 할 수 있다.

스크롤 모델 — sidebar · topbar 는 viewport 고정(본문만 스크롤), dock · drawer 는
문서 스크롤(D1 합의안 B).

---

## 5. 아직 안 한 것

- **작명.** `AppFrame` · `AppFrameNavItem` 등은 전부 임시. 구조가 굳은 뒤 최종 명명.
- **Page · Focus 아키타입.** 이번 PoC 는 App 만. 두 아키타입은 내부 구조 미확정.
- **`rail` 패턴.** 아이콘-only 좁은 레일. 전용 width 토큰이 없어 이번엔 제외 —
  토큰 추가가 선행돼야 한다.
- **`aside` 세부.** 좌우 한쪽인지 양쪽인지, 개수 제한, 모바일에서 어디로 접히는지
  — D2 에서 보류된 채로 남음. PoC 는 우측 1개 + 모바일 stack 으로 임시 구현.
- **`Navigation` 공개 여부.** App 의 내부 렌더러로만 둘지, 공개 컴포넌트로 올려
  기존 `Sidebar` · `Navbar` · `Dock` 을 그 모드로 흡수할지 — Components 레이어를
  건드리는 큰 결정이라 보류.
- **스크롤 컨테이너 계약.** 합의안 B 의 비용(데스크톱·모바일에서 스크롤 조상이
  다름)을 sticky/핀 자식이 어떻게 다루는지 — 규약화 필요.

---

## 6. 이 PoC 의 위치

AppFrame 은 `packages/web/src/templates/` 에 신규 파일로 추가됐고, 기존 5개
템플릿은 손대지 않았다 (병행 존재). 데모(`/demo/template-lab`)에서 실제로 패턴
전환이 동작하는지 확인할 수 있다. 구조가 검증되면 기존 App 계열 3 템플릿을
AppFrame 으로 수렴시키고, theory · components.md · CLAUDE.md 의 레이어 정의를
함께 갱신해야 한다.
