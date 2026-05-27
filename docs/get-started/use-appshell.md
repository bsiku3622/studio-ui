---
title: Use AppShell
section: Get Started
status: draft
---

# Use AppShell

## Goal

`AppFrame` 을 다른 두 Template 과 함께 자기 자리에 둔다. nav 를 데이터로 다루는 방식, 다섯 chrome 축의 토글, 흔히 쓰는 합성 패턴을 한 페이지에서 본다.

Studio UI 의 Template 은 *페이지의 뼈대* 만 책임진다. 컨텐츠는 직접 소유하지 않는다. 그래서 Template 한 종을 고르는 결정이 *어떤 nav chrome 이 영구히 있는가* 를 정한다.

[Your First Screen](./your-first-screen.md) 에서 만든 한 화면을 출발점으로 삼는다.

## Prereqs

- [Install](./install.md) 과 [Provider Setup](./provider-setup.md) 완료.
- [Your First Screen](./your-first-screen.md) 의 AppFrame 사용을 한 번 따라가 본 상태.

컴포넌트 prop 상세는 [Library](../library/overview.md), Layout 시스템의 책임 범위는 [Foundations / Layout](../foundations/layout.md) 에 있다.

## Choosing a Frame

세 Template 은 *nav chrome 의 종류* 로 가른다. 같은 페이지에 둘을 섞지 않는다.

| Template | 언제 | 특징 |
|---|---|---|
| `AppFrame` | 지속 nav chrome 이 필요한 도구 · 대시보드 · 어드민 | 사이드바 · 헤더 · 본문의 chrome 이 항상 유지 |
| `PageFrame` | marketing · 문서 등 document-scroll 페이지 | topbar + `<Section>` 시퀀스, 모바일에서 nav 가 자동으로 드로어로 |
| `FocusFrame` | nav 없이 단일 작업에 집중 — auth · 404 · paywall · onboarding | 중앙 정렬 단일 컬럼, 헤더 / 푸터 슬롯만 |

## Mental model — navigation as data

nav 는 JSX 합성이 아니라 *데이터 IA* 다. 같은 `FrameNavItem[]` 배열을 chrome 축마다 시스템이 적절한 형태로 렌더한다. desktop 사이드바든 mobile 드로어든 호스트는 한 배열만 갖는다.

세 nav 카테고리는 *목적지* 로 갈린다.

- `local` — 이 앱 내부 IA. 사이드바 · 드로어로 그려진다.
- `global` — 같은 사이트 안 앱들 사이 이동. 헤더 nav · brand nav 가 자리다.
- `account` — 유저 자리. 위치 고정 (top-right).

각 카테고리는 `{ items, active, onChange }` 데이터 객체로 전달된다. `account` 는 `{ trigger, menu? }` 형태다.

## Chrome 5 축

`AppFrame` 은 5 개 chrome 축을 가진다. 각 축은 `boolean | "local" | "global"` 을 받는다. `true` 는 *recommended kind* 로 enable, 문자열은 explicit kind 선택, `false` 는 off 다.

| 축 | 기본값 | recommended kind | viewport |
|---|---|---|---|
| `desktopSidebar` | `true` | local | desktop |
| `desktopHeaderNav` | `false` | global | desktop |
| `brandNav` | `false` | global | all |
| `mobileDrawer` | `true` | local | mobile |
| `mobileDock` | `false` | local | mobile |

이 표가 곧 chrome 의 정본이다. *어느 nav 가 어디에 그려지는가* 는 이 5 축의 조합만으로 결정된다.

## Composition example

가장 흔한 어드민 형태는 desktop 에 사이드바, mobile 에 드로어, top-right 에 계정 메뉴다.

```tsx
import { AppFrame, Avatar } from '@studio-baeks/studio-ui';

const LOCAL = [
  { id: 'dashboard', label: '대시보드' },
  { id: 'users', label: '사용자' },
  { id: 'settings', label: '설정' },
];

<AppFrame
  brand={<Logo />}
  local={{ items: LOCAL, active, onChange: setActive }}
  account={{ trigger: <Avatar /> }}
  desktopSidebar
  mobileDrawer
>
  {children}
</AppFrame>
```

`desktopSidebar` 와 `mobileDrawer` 는 기본 `true` 라 적지 않아도 된다. 위 예시는 *명시* 한 형태다. 두 chrome 모두 `local` 데이터를 사용한다 (recommended kind).

global nav 를 헤더로 함께 노출하려면 한 축을 더 켠다.

```tsx
<AppFrame
  brand={<Logo />}
  local={{ items: LOCAL, active, onChange: setActive }}
  global={{ items: GLOBAL, active: app, onChange: setApp }}
  desktopHeaderNav        // global 을 데스크톱 헤더에
  account={{ trigger: <Avatar /> }}
>
  {children}
</AppFrame>
```

## Common composition patterns

본문 안에서 반복되는 합성은 다음 다섯이 거의 전부다.

- **헤더 좌 · 우** — `<Inline justify="between" align="center">` 안에 제목과 액션.
- **통계 행** — `<Grid columns={3} columnGap="md" rowGap="md">` 에 `StatCard` 3 개.
- **2 열 폼** — `<Grid columns="auto 1fr" rowGap="md">` 로 label · field 짝.
- **본문 스크롤** — 본문 컨테이너에 `scroll="y"` (chrome 은 `AppFrame` 이 이미 고정).
- **Section 시퀀스** — `PageFrame` 아래 `<Section>` 반복, 한 호흡 96px gap.

각 패턴이 어디까지를 책임지는지는 컴포넌트 카탈로그에서 자세히 다룬다.

## Verification

- viewport 를 desktop · mobile 사이에서 바꿔도 nav 가 사라지지 않는다. `desktopSidebar` 와 `mobileDrawer` 가 자동으로 교대한다.
- 본문이 길어져도 nav chrome 은 viewport 에 고정으로 남는다.
- 계정 영역이 항상 top-right 에 있다.

## Next steps

- [Do / Don't](./do-and-dont.md)
- [Library](../library/overview.md)
- [Foundations / Layout](../foundations/layout.md)
