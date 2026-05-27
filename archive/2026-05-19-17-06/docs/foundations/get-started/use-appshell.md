---
title: Use AppShell
section: Get Started
status: draft
---

# Use AppShell

[Your First Screen](./your-first-screen.md) 에서 만든 한 화면을 실제 앱으로 키운다. AppShell 은 `AppFrame` 으로 구현된다 — 지속되는 nav chrome 을 가진 App 아키타입 템플릿이다. Frame 을 고르고, nav 를 배치하고, 자주 쓰는 합성 패턴을 적용하는 처방을 다룬다.

여기서 다루지 않는 것 — 컴포넌트 prop 상세는 [Component Library](../library/overview.md). Layout 시스템의 책임은 [Foundations / Layout System](../foundations/layout.md).

## Choosing a Frame

| Frame | 언제 |
|---|---|
| `AppFrame` | 지속 nav chrome 이 있는 앱 — 사이드바 · 헤더 · 본문. 대부분의 도구 · 대시보드 |
| `PageFrame` | marketing · 문서 스크롤. `<Section>` 시퀀스의 부모 |
| `FocusFrame` | nav 없는 단일 작업 — auth · 404 · paywall |

## Navigation as data

nav 는 JSX 합성이 아니라 데이터다. `FrameNavItem[]` 배열을 category 로 넘기면 시스템이 chrome 축마다 기계적으로 렌더한다.

- `local` — 이 앱 내부 IA (사이드바 · 드로어)
- `global` — 사이트 안 앱들 사이 이동 (헤더 · brand nav)
- `account` — 유저 자리 (위치 고정)

chrome 5 축(`desktopSidebar` · `desktopHeaderNav` · `brandNav` · `mobileDrawer` · `mobileDock`)은 `boolean | "local" | "global"` 로, 어느 category 를 어디에 그릴지 토글한다.

```tsx
<AppFrame
  brand={<Logo />}
  local={{ items: NAV, active, onChange }}
  account={{ trigger: <Avatar /> }}
  desktopSidebar
  mobileDock
>
  {children}
</AppFrame>
```

## Common composition patterns

- **헤더 좌·우** — `Inline justify="between" align="center"` (제목 + 액션)
- **통계 행** — `Grid columns={3} gap="md"` 안에 `StatCard`
- **폼 격자** — `Grid columns="auto 1fr"` 로 라벨 · 입력
- **본문 스크롤** — 본문 컨테이너에 `scroll="y"` (AppFrame 이 chrome 을 고정)
- **Section 시퀀스** — PageFrame 아래 `<Section>` 반복 (marketing 한 호흡)

## Next

- 컴포넌트 카탈로그 → [Component Library](../library/overview.md)
- Layout 시스템 → [Foundations / Layout System](../foundations/layout.md)
- 올바른 사용 규범 → [Do / Don't](./do-and-dont.md)
