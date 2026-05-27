---
title: Drawer
section: Component Library / Components
layer: component
category: overlay
status: stable
---

# Drawer

화면 가장자리에서 슬라이드되어 들어오는 dialog. Modal 의 측면 변형입니다. portal · backdrop · focus trap · ESC dismiss · body scroll lock 이 Modal 과 동일합니다.

```tsx
import { Drawer, Button } from "@studio-baeks/studio-ui";

<Drawer open={open} onClose={() => setOpen(false)} title="Filters" side="right">
  <Drawer.Body>
    <FilterPanel onApply={apply} onReset={reset}>…</FilterPanel>
  </Drawer.Body>
  <Drawer.Footer>
    <Button onClick={apply}>Apply</Button>
  </Drawer.Footer>
</Drawer>
```

---

## When to use

- 측면에서 슬라이드되어 들어오는 보조 패널 — 필터, 상세 보기, 설정 측면 패널.
- 본문 컨텍스트를 시각적으로 보존하면서 부수 작업을 처리해야 할 때 (Modal 보다 덜 차단적).
- 모바일에서 햄버거 메뉴로 nav 가 슬라이드되어 들어오는 경우.

## When not to use

- 중앙 dialog 가 더 자연스러운 *결정* 흐름이라면 [`Modal`](./modal.md). Drawer 는 *측면 컨텍스트*, Modal 은 *중앙 차단*.
- anchor 근처의 작은 popup 이라면 [`Popover`](../molecules/popover.md).
- 데스크탑에서 *지속* nav 면이 필요하다면 [`Sidebar`](./sidebar.md). Drawer 는 임시, Sidebar 는 상시.
- transient 알림이라면 [`Toast`](../molecules/toast.md).
- 알림 리스트의 특수 사용 사례라면 [`NotificationCenter`](./notification-center.md) (Drawer 를 그대로 합성).

---

## Props

### `Drawer`

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | open 상태. controlled |
| `onClose` | `() => void` | — | ESC · backdrop click · 닫기 버튼이 호출 |
| `side` | `"right" \| "left" \| "top" \| "bottom"` | `"right"` | 슬라이드 진입 방향 |
| `title` | `ReactNode` | — | 헤더 제목. 있으면 `aria-labelledby` 로 연결 |
| `closable` | `boolean` | `true` | 우상단 닫기 IconButton 노출 여부 |
| `closeLabel` | `string` | `"Close"` | 닫기 IconButton 의 `aria-label` |
| `className` | `string` | — | panel className 추가 |
| `style` | `CSSProperties` | — | panel style 추가 |
| `children` | `ReactNode` | — | 보통 `<Drawer.Body>` + `<Drawer.Footer>` 합성 |

### `Drawer.Body` / `Drawer.Footer`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 본문/푸터 내용 |
| `...LayoutableProps` | — | — | `width · grow · padding · gap` 등 Layout prop 전부 forward |

---

## Examples

### Side variations

```tsx
<Drawer open={a} onClose={closeA} side="right" title="Detail">…</Drawer>
<Drawer open={b} onClose={closeB} side="left" title="Menu">…</Drawer>
<Drawer open={c} onClose={closeC} side="bottom" title="Filters">…</Drawer>
```

`side="bottom"` 은 모바일에서 sheet 처럼 동작합니다.

### Mobile nav drawer

```tsx
<Drawer open={navOpen} onClose={closeNav} side="left" title="Menu">
  <Drawer.Body>
    <Sidebar>
      <Sidebar.Section title="Main">
        <NavItem>Home</NavItem>
        <NavItem>Projects</NavItem>
      </Sidebar.Section>
    </Sidebar>
  </Drawer.Body>
</Drawer>
```

[`AppFrame`](../templates/app-frame.md) 의 `mobileDrawer` chrome 축이 내부적으로 이 모양을 합성합니다.

### Without title

```tsx
<Drawer open={open} onClose={close} side="right">
  <Drawer.Body>제목 없는 측면 패널.</Drawer.Body>
</Drawer>
```

title 이 없어도 닫기 IconButton 은 표시됩니다.

---

## Composition rules

- **Portal 렌더** — `document.body` 에 portal 로 붙습니다. 부모 stacking context 의 영향을 받지 않습니다.
- **Raw HTML 금지** — Drawer 내부는 Box · Text · IconButton 합성. children 에 `<div>` 직접 두지 마세요.
- **Modal 과 scroll lock 공유** — body scroll lock 이 Modal 과 같은 ref-count 데이터셋을 씁니다. Modal · Drawer 가 중첩되어도 안전하게 누적/복원됩니다.
- **AppFrame mobile drawer** — `AppFrame` 의 `mobileDrawer` chrome 축이 켜지면 nav 를 Drawer 로 자동 합성합니다. 직접 마운트할 필요 없습니다.

---

## Accessibility

- `role="dialog"` + `aria-modal="true"`. `title` 이 있으면 `aria-labelledby` 연결.
- Focus trap — 열릴 때 panel 안으로 포커스 이동, Tab 순환이 panel 내부에 갇힙니다.
- ESC 키로 닫힙니다 (`onClose` 제공 시).
- backdrop click 으로 닫힙니다.
- Body scroll lock — 배경 컨텐츠는 스크롤되지 않습니다.

---

## Related

- [`Modal`](./modal.md) — 중앙 dialog (Drawer 의 자매)
- [`NotificationCenter`](./notification-center.md) — Drawer 를 알림 리스트로 특수화
- [`Sidebar`](./sidebar.md) — 지속 데스크탑 nav 패널
- [`Popover`](../molecules/popover.md) — anchored 작은 panel

## See also

- [Layout foundation — z-tier](../../foundations/layout.md) — overlay tier
- [Interaction foundation](../../foundations/interaction.md) — focus trap · ESC dismiss
- [`AppFrame`](../templates/app-frame.md) — `mobileDrawer` chrome 축이 합성하는 Template
