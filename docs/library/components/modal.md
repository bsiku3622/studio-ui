---
title: Modal
section: Component Library / Components
layer: component
category: overlay
status: stable
---

# Modal

중앙 정렬 dialog 컴포넌트. 사용자의 흐름을 차단하고 한 가지 작업에 집중시킬 때 사용합니다. portal 로 렌더되며 backdrop · focus trap · ESC dismiss · body scroll lock 이 시스템 기본입니다.

```tsx
import { Modal, Button } from "@studio-baeks/studio-ui";

<Modal open={open} onClose={() => setOpen(false)} title="Confirm delete">
  <Modal.Body>이 항목을 정말 삭제할까요?</Modal.Body>
  <Modal.Footer>
    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
    <Button status="error" onClick={confirm}>Delete</Button>
  </Modal.Footer>
</Modal>
```

---

## When to use

- 사용자 흐름을 잠시 멈추고 *결정* 을 요구해야 하는 경우 — 삭제 확인, 결제 확정처럼 되돌리기 어려운 동작.
- 한 화면 한 가지 작업으로 좁혀야 하는 짧은 form — 계정 생성, 비밀번호 변경 같은 mini-task.
- 뒤 컨텐츠의 컨텍스트는 유지하되 시각적 우선순위를 잠시 가져와야 할 때.

## When not to use

- 측면에서 슬라이드되어 들어오는 패널이라면 [`Drawer`](./drawer.md). Modal 은 중앙, Drawer 는 측면.
- anchor 요소 근처의 작은 panel 이라면 [`Popover`](../molecules/popover.md). Modal 은 전역 차단, Popover 는 국소.
- 정보만 알리고 사용자 결정이 필요 없다면 [`AlertBanner`](../molecules/alert-banner.md) (인라인) 또는 [`Toast`](../molecules/toast.md) (transient).
- 검색 기반 액션 런처라면 [`CommandPalette`](./command-palette.md).
- 긴 form 이나 multi-step flow 라면 페이지 라우트 또는 `Drawer` 가 더 맞습니다.

---

## Props

### `Modal`

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | open 상태. controlled |
| `onClose` | `() => void` | — | ESC · backdrop click · 닫기 버튼이 호출 |
| `title` | `ReactNode` | — | 헤더 제목. 있으면 `aria-labelledby` 로 연결 |
| `closable` | `boolean` | `true` | 우상단 닫기 IconButton 노출 여부 |
| `closeLabel` | `string` | `"Close"` | 닫기 IconButton 의 `aria-label` |
| `maxWidth` | `number \| string` | — | dialog 최대 너비. 미지정 시 시스템 default |
| `className` | `string` | — | dialog 패널 className 추가 |
| `style` | `CSSProperties` | — | dialog 패널 style 추가 |
| `children` | `ReactNode` | — | 보통 `<Modal.Body>` + `<Modal.Footer>` 합성 |

### `Modal.Body` / `Modal.Footer`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 본문/푸터 내용 |
| `...LayoutableProps` | — | — | `width · grow · padding · gap` 등 Layout prop 전부 forward |

---

## Examples

### Basic

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Settings">
  <Modal.Body>
    <Stack gap="md">
      <TextField label="Name" />
      <TextField label="Email" />
    </Stack>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
    <Button onClick={save}>Save</Button>
  </Modal.Footer>
</Modal>
```

### maxWidth

```tsx
<Modal open={open} onClose={close} title="Wide" maxWidth={720}>
  <Modal.Body>…</Modal.Body>
</Modal>
```

### Non-closable (강제 결정)

```tsx
<Modal open={open} title="Updating…" closable={false}>
  <Modal.Body>잠시만 기다려주세요.</Modal.Body>
</Modal>
```

`closable={false}` 또는 `onClose` 미지정이면 ESC · backdrop · 닫기 버튼 모두 작동하지 않습니다. 강제로 끝까지 처리해야 하는 흐름에만 사용하세요.

---

## Composition rules

- **Portal 렌더** — `document.body` 에 portal 로 붙습니다. 부모 stacking context 의 영향을 받지 않습니다.
- **Raw HTML 금지** — Component 레이어이므로 Modal 내부는 Box · Text · IconButton 합성. 사용자가 children 에 `<div>` 를 직접 두는 것은 절대 규칙 3 위반.
- **중첩 가능** — Modal 위에 Modal 을 열면 body scroll lock 이 ref-count 로 누적되어 마지막 Modal 이 닫힐 때 복원됩니다. 단, UX 적으로 중첩은 권장하지 않습니다.
- **AppFrame 의 dialog 슬롯** — Template 의 main 영역과 독립적으로 떠 있으므로 [`AppFrame`](../templates/app-frame.md) chrome 과 충돌하지 않습니다.

---

## Accessibility

- `role="dialog"` + `aria-modal="true"`. `title` 이 있으면 `aria-labelledby` 연결, 없으면 직접 `aria-label` 부여를 권장합니다.
- Focus trap — 열릴 때 dialog 안으로 포커스가 이동하고 Tab 순환이 dialog 내부에 갇힙니다. 닫힐 때 원래 트리거로 복귀합니다.
- ESC 키로 닫힙니다 (`onClose` 제공 시).
- Body scroll lock — 배경 컨텐츠는 스크롤되지 않습니다. 중첩 Modal 도 안전하게 처리됩니다.
- backdrop click 으로 닫힙니다 (`onClose` 제공 시).

---

## Related

- [`Drawer`](./drawer.md) — 측면 슬라이드 패널 (Modal 의 자매)
- [`CommandPalette`](./command-palette.md) — 검색 기반 액션 런처
- [`NotificationCenter`](./notification-center.md) — 알림 리스트 (Drawer 특수형)
- [`Popover`](../molecules/popover.md) — anchored 작은 panel

## See also

- [Layout foundation — z-tier](../../foundations/layout.md) — overlay tier 자리
- [Interaction foundation](../../foundations/interaction.md) — focus trap · ESC dismiss
- [`IconButton`](../atoms/icon-button.md) — 닫기 버튼이 사용
- [`AppFrame`](../templates/app-frame.md) — Modal 을 main 위에 합성하는 Template
