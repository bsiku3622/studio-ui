# AppFrame 5번째 축 `headerNav` + Navbar items data API

`2026-05-17-11-42-appframe-4-axis.md` 의 직교 축 모델을 확장. desktop 의 *header
top tabs* 자리를 추가 — 이 자리가 PageFrame topbar 와 *시각적으로 동일* 한
패턴이라, 시스템 1 곳 (`Navbar` 컴포넌트의 `items` data API) 에서 정의하고
양 *Frame 이 공유.

> 트리거: `/demo/responsive` 의 SidebarShell 을 시스템화하다가 발견 —
> AppFrame 이 stage 안에 못 끼는 *진짜 이유* (window-bound breakpoint +
> 100dvh) 를 정리하면서, "그러면 AppFrame 이 사용자 선택 chrome 의 buffet
> 자리가 되어야 한다" 는 정합 결론.

---

## 1. 5 축 모델

```
                full panel               compact trigger        header row
   desktop      desktopSidebar (col)     brandNav (Popover)     headerNav (tabs)
   mobile       mobileDrawer (hamburger) mobileDock (bottom)    —
```

5 boolean 완전 직교. desktop 은 3 자리 (sidebar / brand popover / top tabs),
mobile 은 2 자리 (drawer / dock). 임의 조합 :

- `desktopSidebar` only — 일반 SaaS
- `headerNav` only — product/marketing 헤더 (sidebar 없는 product app)
- `desktopSidebar + headerNav` — sidebar IA + top-level 카테고리 가로 탭
- `desktopSidebar + brandNav` — sidebar + site switcher (Docs)
- `headerNav + brandNav` — top tabs + brand popover

## 2. Navbar items data API (컴포넌트 단)

`packages/web/src/components/Navbar.tsx` :

```ts
export type NavbarItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
};

// 두 모드 :
//   (a) slot 모드  — nav prop (free-form ReactNode, backward compat)
//   (b) data 모드  — items prop + active + onActiveChange
export type NavbarProps = {
  brand?: ReactNode;
  nav?: ReactNode;
  items?: ReadonlyArray<NavbarItem>;
  active?: string;
  onActiveChange?: (id: string) => void;
  actions?: ReactNode;
};

// 내부 row 렌더 helper — *Frame 들도 같은 모양으로 그리도록 export.
export function renderNavbarItems(
  items: ReadonlyArray<NavbarItem>,
  active?: string,
  onActiveChange?: (id: string) => void,
): JSX.Element;
```

`<NavItem variant="inline">` 가로 row 를 한 곳에서 정의. AppFrame 과
PageFrame 이 모두 `renderNavbarItems(nav, activeNav, onNavChange)` 를 호출.

## 3. AppFrame.headerNav

```ts
headerNav?: boolean;  // ≥768 헤더에 horizontal IA tabs. 기본 false. nav 필수.
```

헤더 row : `[hamburger? | brand | <renderNavbarItems(nav)> | Spacer | header | user]`.
mobile 에선 자동 비활성 (=`showHeaderNav = !isMobile && headerNav`). 모바일 nav
는 drawer/dock 축이 담당 — header tabs 자리 없음.

## 4. PageFrame 도 같은 helper

이전 PageFrame 의 `pageNavRow` 는 자체 NavItem 가로 row 를 hand-roll. 같은
패턴이라 `renderNavbarItems` 로 교체 :

```diff
- {nav!.map((it) => (
-   <NavItem key={it.id} active={...} icon={...} onClick={...}>{it.label}</NavItem>
- ))}
+ {renderNavbarItems(nav!, activeNav, onNavChange)}
```

시각 동일. 향후 header navbar 의 스타일/접근성/active state 어휘는 한 곳
(`Navbar.tsx`) 만 보면 됨.

## 5. ResponsivePage A+C — manual recipe 의도 명시

`/demo/responsive` 의 stage 안 shell 들을 AppFrame 으로 못 바꾸는 이유 :

- AppFrame.`useBreakpoint()` 는 *window 폭* 만 본다 (container 폭 무시)
- AppFrame.`shellLocked` 는 `height: 100dvh` (viewport 높이)

→ 고정 폭/높이 stage 안에 AppFrame 을 임베드할 수 없다. 본 데모는 *시스템
컴포넌트* (Sidebar · Navbar · Dock) 를 *컨테이너 폭* 으로 다르게 조합하는
**manual recipe** 자리. 이 의도를 파일 상단 주석에 명시.

A+C 결합 — 디자인 보존 + SidebarShell 만 시스템화 :

- 디자인 그대로 (raw 합성 → `<Sidebar><Sidebar.Section>`)
- TabsShell 의 `<Navbar>` · BottomShell 의 `<Dock>` 은 이미 시스템 컴포넌트
- AppFrame embed mode (`breakpoint` override prop + `height="auto"`) 는 *진짜
  자리가 생기면* 추가 — 지금은 보류

## 6. 검증

- `@studio-ui/web`·`@studio-ui/demo` typecheck · build ✓
- Playwright 10 라우트 · 1440/390 :
  - 데스크톱 오버플로 0, 런타임 에러 0
  - 모바일 오버플로 2 (admin DataTable · responsive width preset — *데모 컨텐츠*
    이슈, frame-migration §6 와 동일)
- ResponsivePage 시각 anchor — SidebarShell 의 brand row + 5 NavItem 디자인
  보존 확인.

## 7. 남은 자리

- **AppFrame embed mode** (`breakpoint` override + `height="auto"`) — Responsive
  같은 stage 외에 미니맵 · preview 패널 등에서 필요해지면 추가.
- `headerNav` 와 `desktopSidebar` 동시 활성화 시 *어느 게 primary nav 인지*
  명시할 시각 어휘 (사이드바 = 페이지 IA · top tabs = 카테고리/섹션 등) —
  지금은 컨벤션 없음.
- **mobile header tabs 자리 부재** — 모바일에선 header tabs 가 없음. drawer
  와 dock 로 충분한 자리. 필요해지면 별도 자리.
- `NavbarItem` 과 `FrameNavItem` 의 *부분 중복* — NavbarItem 은 group/trailing
  없는 subset. 별 타입으로 둘지 통합할지는 사용 누적 후 결정.
