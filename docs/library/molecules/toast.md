---
title: Toast
section: Component Library / Molecules
layer: molecule
category: container
status: stable
---

# Toast

떠 있는 일시적 알림. status icon + title/description + close 버튼. `duration` 이 지나면 자동으로 dismiss. 보통은 [`ToastProvider`](../../get-started/provider-setup.md) + `useToast()` 훅을 통해 dispatch 하고, 단독으로 직접 마운트할 수도 있다.

```tsx
import { ToastProvider, useToast, Button } from "@studio-baeks/studio-ui";

const App = () => (
  <ToastProvider>
    <Saver />
  </ToastProvider>
);

const Saver = () => {
  const { show } = useToast();
  return (
    <Button onClick={() => show({ status: "success", title: "저장됐어요" })}>
      Save
    </Button>
  );
};
```

---

## When to use

- **일시적 피드백** — 저장 완료, 복사됨, 전송됨, 오류 발생.
- 사용자가 *액션 직후* 결과를 확인해야 하지만 화면 흐름을 막지 않는 경우.
- 자동 dismiss 가 자연스러운 알림.

## When not to use

- **계속 보여야 하는 알림** (만료 임박, 검토 대기 등 상태) 은 [`AlertBanner`](./alert-banner.md).
- **여러 알림 큐 UI** (읽음/안 읽음, 히스토리 등) 는 Components 레이어의 `NotificationCenter`.
- **확인이 필수인 결정** (삭제 확정 등) 은 Components 레이어의 `Modal`. Toast 는 *지나가는* 알림이라 critical decision 에 부적합.

---

## Props

### `Toast` (단일 시각)

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | 표시 여부 (controlled) |
| `onClose` | `() => void` | — | 닫힘 콜백 (자동 dismiss + close 버튼 모두) |
| `status` | `"error" \| "warning" \| "success" \| "info"` | — | StatusIcon 표시 (있을 때만) |
| `title` | `ReactNode` | — | 굵은 제목 한 줄 |
| `description` | `ReactNode` | — | 보조 본문 |
| `duration` | `number` | `5000` | ms 후 auto-dismiss. `0` 이면 수동 close 만 |
| `closable` | `boolean` | `true` | close `IconButton` 표시 |
| `closeLabel` | `string` | `"Close"` | close 버튼 aria-label |
| `className` | `string` | — | root 추가 클래스 |
| `style` | `CSSProperties` | — | root inline style |

### `Toast.Region`

portal 영역. `document.body` 에 마운트되고 `z-tier: toast`. children 으로 여러 Toast 를 적층.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 적층할 Toast 리스트 |

### `useToast()` (with `ToastProvider`)

| 메서드 | Signature | 설명 |
|---|---|---|
| `show` | `(input: ToastInput) => string` | 토스트 추가. id 반환 |
| `dismiss` | `(id: string) => void` | 특정 토스트 제거 |
| `dismissAll` | `() => void` | 전체 제거 |

`ToastInput = { title?, description?, status?, duration? }`.

---

## Examples

### Provider + useToast (권장)

```tsx
import { ToastProvider, useToast, Button } from "@studio-baeks/studio-ui";

<ToastProvider>
  <Page />
</ToastProvider>;

const Page = () => {
  const { show } = useToast();
  return (
    <Button
      onClick={() =>
        show({ status: "success", title: "복사됐어요", duration: 3000 })
      }
    >
      Copy
    </Button>
  );
};
```

### Status 별 dispatch

```tsx
const { show } = useToast();

show({ status: "info", title: "동기화 중" });
show({ status: "success", title: "전송 완료" });
show({ status: "warning", title: "용량이 거의 찼어요" });
show({ status: "error", title: "전송 실패", description: "잠시 후 다시 시도해주세요." });
```

### 직접 마운트 (controlled)

Provider 없이 단독으로 쓸 때.

```tsx
import { Toast } from "@studio-baeks/studio-ui";

const [open, setOpen] = useState(false);

<Toast.Region>
  <Toast
    open={open}
    onClose={() => setOpen(false)}
    status="success"
    title="저장됐어요"
    duration={4000}
  />
</Toast.Region>;
```

### 수동 close 만

```tsx
show({ status: "error", title: "연결 끊김", duration: 0 });
```

`duration: 0` 이면 자동 dismiss 가 꺼지고 close 버튼으로만 사라진다.

---

## Composition rules

- **Raw HTML 금지** — root 는 `Box`, 본문은 `Stack` + `Text`, icon 은 `StatusIcon` (atom), close 는 `IconButton` (atom).
- **Region 은 portal** — `Toast.Region` 이 `document.body` 에 마운트되므로 부모 stacking context 와 무관하게 z-tier `toast` 위에 뜬다.
- **Provider 권장** — `ToastProvider` + `useToast()` 가 큐 · id 관리 · region 마운트를 한 곳에서 해준다. 직접 마운트는 단발 상황에만.

---

## Accessibility

- root 에 `role="status"` + `aria-live="polite"` 자동 부여. 스크린리더가 알림을 읽는다.
- `closable` 이면 close 버튼에 `aria-label` 부여 (`closeLabel`, default `"Close"`).
- `duration: 0` 옵션을 통해 critical 한 메시지는 자동 dismiss 를 끌 수 있다.

---

## Related

- [`AlertBanner`](./alert-banner.md) — in-page 지속 알림
- [`EmptyState`](./empty-state.md) — 빈 상태 placeholder
- Components 레이어의 `NotificationCenter` — 큐 UI · 히스토리

## See also

- [Provider setup](../../get-started/provider-setup.md) — `ToastProvider` 마운트
- [Color foundation](../../foundations/color.md) — status × variant
- [Motion foundation](../../foundations/motion.md) — toast enter/leave 톤
- [`StatusIcon` atom](../atoms.md) · [`IconButton` atom](../atoms/icon-button.md)
