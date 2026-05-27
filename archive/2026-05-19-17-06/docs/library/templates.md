---
title: Library — Templates
section: Component Library
status: draft
---

# Library — Templates

레이아웃 전용 4 종. 컨텐츠 직접 소유 금지. Frame 3 아키타입은 nav chrome 의 종류로 가른다 — 같은 nav IA(`FrameNavItem[]`)가 chrome 축별로 기계적으로 렌더된다.

| 이름 | 책임 |
|---|---|
| `AppFrame` | 지속 nav chrome. nav 3 category — `local`(앱 내부 IA) · `global`(앱 사이) · `account`(유저). chrome 5 축(`desktopSidebar`·`desktopHeaderNav`·`brandNav`·`mobileDrawer`·`mobileDock`)은 `boolean \| "local" \| "global"` — 어느 category 를 어디에 그릴지. `brand`·`header`·`account` 3 앵커 + `aside`·`navBottom` 슬롯 |
| `PageFrame` | marketing topbar + 문서 스크롤. `<Section>` 시퀀스의 부모 (본문 padding 0) |
| `FocusFrame` | nav 없는 단일 작업 한 칸 (auth·404·paywall). `width` ladder |
| `Section` | PageFrame 의 컨텐츠 단위 — 한 호흡 자리 (96px section padding, full-bleed bg + container) |

`desktopHeaderNav` 와 PageFrame topbar 는 `Navbar` 의 `items` data API 를 공유한다. `Section` 의 96px 은 `tokens.layout.section` 만 직접 호출한다 — ShapeSizes ladder 와 직교.

## Choosing a Frame

어떤 Frame 을 언제 쓰고, nav category 를 어떻게 운용하는지의 처방은 → [Get Started / Use AppShell](../get-started/use-appshell.md).

prop 은 [Playground](./playground.md) 에서 확인한다.

## Next

- [Get Started / Use AppShell](../get-started/use-appshell.md)
