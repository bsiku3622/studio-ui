---
title: NotificationCenter
section: Component Library / Components
layer: component
category: overlay
status: stable
---

# NotificationCenter

알림 큐를 한 곳에서 보여주는 측면 패널. 내부적으로 [`Drawer`](./drawer.md) 를 합성하며 알림 항목 데이터 모델을 시스템이 제공합니다.

```tsx
import { NotificationCenter } from "@studio-baeks/studio-ui";

<NotificationCenter
  open={open}
  onClose={() => setOpen(false)}
  notifications={[
    { id: "1", title: "Deploy succeeded", description: "main → production", time: "2m ago" },
    { id: "2", title: "PR review requested", unread: true, time: "5m ago" },
  ]}
  onItemClick={(id) => open(id)}
/>
```

---

## When to use

- 누적된 알림 리스트를 사용자가 *원할 때* 열어보는 측면 패널. unread / read 구분이 의미 있을 때.
- 알림이 시간 순으로 쌓이고 사용자가 클릭으로 해당 항목 화면으로 이동하는 흐름.
- 사이트 chrome 의 종 아이콘이 여는 표준 알림 화면.

## When not to use

- 일시적으로 떴다 사라지는 알림이라면 [`Toast`](../molecules/toast.md). NotificationCenter 는 *persistent queue*, Toast 는 *transient*.
- 인라인 경고/안내라면 [`AlertBanner`](../molecules/alert-banner.md).
- 알림이 액션 형태이고 검색 가능해야 한다면 [`CommandPalette`](./command-palette.md).
- 일반 측면 패널이라면 [`Drawer`](./drawer.md) 를 직접 사용 — NotificationCenter 는 *알림 데이터 모델 전제*.

---

## Props

### `NotificationCenter`

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | open 상태. controlled |
| `onClose` | `() => void` | — | Drawer 닫기 동작 |
| `notifications` | `ReadonlyArray<NotificationItem>` | — | 알림 항목 배열 |
| `onItemClick` | `(id: string) => void` | — | 항목 클릭 콜백 |
| `title` | `ReactNode` | `"Notifications"` | Drawer 헤더 제목 |
| `side` | `"right" \| "left" \| "top" \| "bottom"` | `"right"` | Drawer side. 기본은 우측 |
| `emptyMessage` | `ReactNode` | `"No notifications"` | 빈 상태 메시지 |
| `className` | `string` | — | Drawer className |
| `style` | `CSSProperties` | — | Drawer style |

### `NotificationItem`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | 고유 id |
| `title` | `ReactNode` | 알림 제목 (semibold) |
| `description` | `ReactNode` | 본문 (muted) |
| `time` | `ReactNode` | 시간 표시 (`"2m ago"` 등) |
| `avatar` | `ReactNode` | 좌측 시각 요소. 미지정 시 빈 `Avatar` 로 폴백 |
| `unread` | `boolean` | true 면 unread 스타일 적용. `data-unread` 속성으로도 노출 |

---

## Examples

### Basic

```tsx
<NotificationCenter
  open={open}
  onClose={close}
  notifications={[
    {
      id: "n1",
      title: "Build succeeded",
      description: "Production deploy completed",
      time: "방금 전",
      unread: true,
    },
  ]}
  onItemClick={(id) => navigate(`/notifications/${id}`)}
/>
```

### With avatar

```tsx
import { Avatar } from "@studio-baeks/studio-ui";

<NotificationCenter
  open={open}
  onClose={close}
  notifications={[
    {
      id: "n1",
      title: "Jaewon mentioned you",
      description: "@you let's review this PR",
      avatar: <Avatar src="/jaewon.jpg" size="md" />,
      time: "3m ago",
      unread: true,
    },
  ]}
/>
```

`avatar` 미지정 시 빈 `Avatar` placeholder 가 자동으로 들어갑니다.

### Empty state

```tsx
<NotificationCenter
  open={open}
  onClose={close}
  notifications={[]}
  emptyMessage="새로운 알림이 없습니다."
/>
```

---

## Composition rules

- **Drawer 합성** — root 는 [`Drawer`](./drawer.md). Drawer 의 portal · focus trap · ESC · scroll lock 을 그대로 상속합니다.
- **Raw HTML 금지** — 내부는 Box · Stack · Text · Avatar 합성. 항목 버튼은 `Box as="button"`.
- **Toast 와 역할 분리** — Toast 는 즉시 알림, NotificationCenter 는 누적된 알림 history. 두 컴포넌트는 같은 알림 흐름의 두 단계를 담당합니다 — Toast 가 떴다 사라진 알림이 NotificationCenter 에 누적되는 것이 일반 패턴.

---

## Accessibility

- Drawer 의 `role="dialog"` · `aria-modal="true"` 를 상속. `title` 이 `aria-labelledby` 로 연결.
- Focus trap · ESC dismiss · backdrop click · body scroll lock 모두 Drawer 와 동일.
- 항목 버튼은 네이티브 `<button>` 으로 렌더되어 키보드 포커스 가능.
- `unread` 상태는 `data-unread` 속성으로 노출되어 보조 기술이 구분 가능.

---

## Related

- [`Drawer`](./drawer.md) — root 컴포넌트
- [`Toast`](../molecules/toast.md) — transient 알림
- [`AlertBanner`](../molecules/alert-banner.md) — 인라인 경고
- [`Modal`](./modal.md) — 중앙 dialog

## See also

- [Layout foundation — z-tier](../../foundations/layout.md) — overlay tier
- [Interaction foundation](../../foundations/interaction.md) — Drawer 의 focus 처리
- [`Avatar`](../atoms/avatar.md) — 알림 항목 좌측 시각 요소
