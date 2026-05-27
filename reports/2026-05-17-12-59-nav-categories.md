# AppFrame nav 축 재구성 — navigation 을 *목적지* 로 3 분류

`2026-05-17-11-42-appframe-4-axis.md` · `2026-05-17-12-17-headernav-axis.md` 의 chrome
축 모델을 한 번 더 재구성. 이전 모델은 chrome 을 *visual 종류* (sidebar /
popover / dock …) 로만 분류했다 — 이번엔 *navigation 의 목적지* 를 1 차
분류로 올린다.

---

## 1. 문제 — visual 분류는 "어디로 가는지" 를 안 말한다

이전 모델 : `desktopSidebar` · `desktopHeaderNav` · `brandNav` ·
`mobileDrawer` · `mobileDock` 5 축, 각각 `nav` 한 배열을 그렸다. 5 chrome 이
*모두 같은 nav* 를 본다 — 즉 한 AppFrame 은 *한 종류의 목적지* 만 표현.

실제 앱은 navigation 목적지가 여러 겹이다 (한 웹사이트 = 여러 앱 가정) :

- **Local** — 앱 *내부* IA. "이 앱 안 어디로". (docs 페이지 picker, 워크스페이스
  Overview/Customers/…)
- **Global** — 사이트 안 *앱들* 사이. "어느 앱으로". (Home/Docs/Demo,
  product suite switcher)
- **Account** — 유저 본인 자리. 제 3 의 nav. (계정·설정·로그아웃)

Docs 사이트에서 이게 드러났다 — sidebar 는 docs IA(local), brand 클릭은
Home/Docs/Demo(global), 아바타는 계정(account). 이전 모델은 셋을 한 `nav` 로
욱여넣어 brandMenu(free-form) 같은 우회가 필요했다.

## 2. 새 모델 — 3 nav category × 5 chrome 축

### category — data

```ts
type FrameNavGroup = { items: FrameNavItem[]; active?; onChange? };
type AppFrameAccount = { trigger: ReactNode; menu?: ReactNode };

local?:   FrameNavGroup;     // 앱 내부 IA
global?:  FrameNavGroup;     // 앱들 사이
account?: AppFrameAccount;   // 유저 — 위치/트리거 고정, menu 만 free-form
```

### chrome 5 축 — `boolean | "local" | "global"`

각 chrome 은 *어느 category 를 그릴지* 를 값으로 받는다 :

- `false` / 미지정 → 끔
- `true` → 켬 + **recommended kind**
- `"local"` / `"global"` → 켬 + 명시 kind

| chrome | 사이즈 | 기본 | recommended kind |
|---|---|---|---|
| `desktopSidebar` | desktop | on | local |
| `desktopHeaderNav` | desktop | off | global |
| `brandNav` | **전 사이즈** | off | global |
| `mobileDrawer` | mobile | on | local |
| `mobileDock` | mobile | off | local |

→ 흔한 SaaS (desktop sidebar + mobile drawer, 둘 다 local) 는 chrome prop
0 개 + `local` data 만으로 나온다. `kind` override 로 자유 조합 — 예
`mobileDock="global"` (모바일 하단을 cross-app 으로).

### chrome 이름 규칙

`mobile`/`desktop` 축이 prop 이름에 박힌다 :

- 전 사이즈 동작 → 접두사 없음 (`brandNav`)
- 단일 사이즈 → `desktop~` / `mobile~`

→ 이름만 봐도 어느 사이즈에서 동작하는지 즉답. 접두사 없는 `brandNav` 는
"유일하게 모바일·데스크톱 둘 다 트리거" 라는 신호.

## 3. 모바일 global = brandNav

`brandNav` 가 전 사이즈라 *모바일 global 자리도 겸한다*. 모바일 헤더는 :
`[hamburger(local drawer) | brand(global popover) | … | account]` — 3 category
모두 한 row 에서 트리거. 모바일 native 합의 (drawer/dock=local) 를 깨지 않고
global 진입을 brand 로 흡수.

## 4. Account 는 고정

`account` 는 카테고리 자체로 고정 — 헤더 맨 우측 아바타 트리거, 클릭 →
Popover. 위치/트리거는 시스템 소유, `menu` 만 free-form. IA tree 도 active
state 도 없는 *유저 자리* 라 local/global 의 `{items}` 정형과 다름. 위치
합의도 강함 (Slack·Linear·Notion 모두 헤더 맨우).

## 5. clean break

- 폐기 : `nav` · `activeNav` · `onNavChange` · `user` · `userMenu` ·
  `headerNav`(→`desktopHeaderNav` 개명).
- 신규 : `local` · `global` · `account` · `desktopSidebar` ·
  `desktopHeaderNav` · `brandNav` · `mobileDrawer` · `mobileDock` (모두
  `ChromeFlag`).
- 신규 타입 export : `NavKind` · `ChromeFlag` · `FrameNavGroup` ·
  `AppFrameAccount`.
- 외부 사용자 0 — bridge 없이 깨끗하게.

## 6. caller 마이그레이션 (6 페이지)

- **Dashboard · IntegratedApp** — 단일 앱. `local` 만.
- **Admin** — 단일 앱. `local` + `account`(trigger only).
- **TemplateLab · ClassExplorer** — chrome 검증 데모. `local` + `global`
  (chrome 5 축 토글이 모두 실 내용을 갖도록 둘 다 제공) + `account`.
  `PatternDevPanel` 5 flag 토글.
- **Docs (`/docs`) · Docs preview (`/demo/docs`)** — `local`(docs IA) +
  `global`(Home/Docs/Demo) + `brandNav`. 이전 `brandMenu` 의 `SiteSwitcher`
  free-form → `global` data 로 정규화. 시스템이 "이건 global nav" 를 안다.

## 7. brandMenu

`brandMenu` 는 brand Popover 의 *추가 free-form* 으로 잔존 — brandNav 켜짐
시 nav 메뉴 뒤 divider append, 꺼짐 시 단독. 의미 부여 없는 escape hatch.
Docs 의 SiteSwitcher 가 `global` 로 이전하면서 현재 brandMenu 사용처는 0.

## 8. 검증

- `@studio-ui/web`·`@studio-ui/demo` typecheck · build ✓
- Playwright 7 라우트 · 1440/390 — 데스크톱 오버플로 0, 런타임 에러 0.
  모바일 오버플로 1 (admin DataTable — 기존 컨텐츠 이슈).
- 시각 확인 — Docs brand 클릭 = Home/Docs/Demo global popover (compact),
  TemplateLab 아바타 = account menu.

## 9. 남은 자리

- chrome 켜졌는데 해당 category data 없으면 *조용히 비활성* — 런타임 경고
  없음. TypeScript 가 못 잡는 자리라 dev 경험상 console.warn 검토 여지.
- `NavbarItem` 과 `FrameNavItem` 의 부분 중복 (headernav-axis §7 에서 이미
  surface) — 그대로.
- `mobileDock="global"` 의 시각 데모 부재 — 모델은 허용하나 anchor 없음.
- account 의 data 모드 — 현재 free-form only. 정형 필요 시 후속.
