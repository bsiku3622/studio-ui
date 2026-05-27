---
title: Library — Templates
section: Component Library
status: stable
---

# Library — Templates

페이지 골격 4 종이다. Template 은 컨텐츠를 직접 소유하지 않는다. 자식이 컨텐츠고, Template 은 골격을 그린다. 다른 모든 레이어와 달리 `LayoutableProps` 를 forward 받지 않는다 (자기 배치는 자기가 결정한다).

*Frame 3 아키타입 (`AppFrame` · `PageFrame` · `FocusFrame`) 은 *nav chrome 의 종류* 로 나뉜다. 같은 nav 데이터 (`FrameNavItem[]`) 가 Frame 별로 다른 chrome 에 기계적으로 렌더된다. `Section` 은 `PageFrame` 안의 컨텐츠 한 호흡 단위다.

> 어떤 Frame 을 언제 쓰고 nav category 를 어떻게 운용하는지의 처방은 [Get Started / Use AppShell](../get-started/use-appshell.md). 이 문서는 카탈로그와 진입점만 다룬다.

## Categories

4 개 Template 은 두 그룹으로 나뉜다.

- **Frame 아키타입 (3)** — `AppFrame` · `PageFrame` · `FocusFrame`. nav chrome 의 종류로 갈린다.
- **Content 단위 (1)** — `Section`. `PageFrame` 안의 한 호흡.

## Catalog

| Component | One-liner |
|---|---|
| [`AppFrame`](./templates/app-frame.md) | 지속 nav chrome 이 있는 앱 골격 — 대시보드 · 워크스페이스 · 관리자 화면 |
| [`PageFrame`](./templates/page-frame.md) | marketing topbar 위로 문서가 스크롤되는 페이지 골격 — 랜딩 · 마케팅 · 도큐먼트 |
| [`FocusFrame`](./templates/focus-frame.md) | nav 가 없는 단일 작업 한 칸 — 로그인 · 가입 · 404 · paywall · onboarding |
| [`Section`](./templates/section.md) | `PageFrame` 안의 컨텐츠 한 호흡 단위 (96px section padding) |

## Next

- [Get Started / Use AppShell](../get-started/use-appshell.md) — Frame 선택과 nav 운용 처방
- [Foundations / Layout](../foundations/layout.md) — chrome · section 토큰
- [Playground](./playground.md) — 라이브 prop 탐색
