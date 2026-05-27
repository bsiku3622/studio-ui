---
title: LoadingOverlay
section: Component Library / Components
layer: component
category: feedback
status: stable
---

# LoadingOverlay

전체 화면 또는 특정 컨테이너를 덮어 입력을 차단하는 로딩 오버레이. 가운데 [`Spinner`](../atoms/spinner.md) 와 선택적 메시지를 표시한다. `scope="page"` 면 viewport 고정 (`position: fixed`), `scope="parent"` 면 직접 부모 박스 안 (`position: absolute`).

```tsx
import { LoadingOverlay } from "@studio-baeks/studio-ui";

<LoadingOverlay open={saving} message="저장 중…" />
```

---

## When to use

- **사용자 입력을 일시적으로 차단해야 하는 비동기 작업** — 결제 처리, 큰 폼 submit, 파일 업로드 마무리.
- 특정 카드 / 패널 영역만 잠깐 잠그고 싶을 때 (`scope="parent"`).
- 진행률이 보이지 않는 *불확정* 대기 상태 (확정 진행률이면 [`ProgressBar`](../atoms/progress-bar.md) 또는 [`ProgressRing`](../atoms/progress-ring.md)).

## When not to use

- **컨텐츠가 아직 로딩 중인 placeholder** 라면 [`Skeleton`](../atoms/skeleton.md). 시각이 *비어있는 자리에 들어오는* 의미라서 오버레이가 아닌 inline placeholder 가 맞다.
- **버튼 한 자리의 짧은 로딩** 이라면 [`Button loading`](../atoms/button.md) 또는 [`Spinner`](../atoms/spinner.md) inline.
- **백그라운드 작업 진행 표시** (사용자가 다른 일도 할 수 있는 경우) 라면 [`Toast`](../molecules/toast.md) 또는 [`NotificationCenter`](./notification-center.md). 오버레이는 *입력 차단* 의 의미가 핵심이다.
- **확정 진행률** 이 있는 경우 — 0% / 30% / 100% 가 명시 가능하면 progress component 를 쓴다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | `false` 면 component 가 `null` 반환 (DOM 미존재). 마운트 토글 |
| `scope` | `"page" \| "parent"` | `"page"` | `"page"` 는 `position: fixed` + viewport 전체 + `z-index: overlay`. `"parent"` 는 `position: absolute` + 직접 부모 박스 (호출자가 부모에 `position: relative` 보장) |
| `message` | `ReactNode` | — | spinner 아래 텍스트. 문자열일 때 그대로 Spinner 의 `aria-label` 로도 사용 |
| `className`, `style` | — | — | root 패스스루 |

---

## Examples

### Full page

```tsx
<LoadingOverlay open={saving} message="저장 중…" />
```

`scope` default 가 `"page"` 라 viewport 전체를 덮는다. portal 을 사용하지 않고 `position: fixed` 로 자리를 잡는다 — DOM 트리상 위치는 그대로 두고 시각만 viewport 에 고정.

### Scoped to a card

```tsx
<Card style={{ position: "relative" }}>
  <Stack gap="md">
    …카드 본문…
  </Stack>
  <LoadingOverlay open={loading} scope="parent" message="불러오는 중" />
</Card>
```

`scope="parent"` 는 직접 부모가 `position: relative` 여야 한다. 부모 보장을 호출자가 책임진다.

### Without message

```tsx
<LoadingOverlay open={loading} />
```

스피너만 가운데 표시. 보조 기술에는 default `aria-label="Loading"` 이 부여된다.

---

## Composition rules

- **Raw HTML 금지** — root 는 `Box`, 내부 스피너는 [`Spinner`](../atoms/spinner.md) atom. 호출자가 직접 dim 면을 만들지 않는다.
- **부모 자리 보장은 호출자** — `scope="parent"` 일 때 부모가 `position: relative` 가 아니면 오버레이가 엉뚱한 자리로 튄다. Card · Box 의 `style={{ position: "relative" }}` 또는 `position="relative"` prop.
- **차단 의미 보존** — `open=true` 동안에는 입력을 막는 *의도가 핵심* 이므로 시각만 끄고 동작은 살리는 방식 (예: `pointer-events: none`) 으로 우회하지 않는다.

---

## Accessibility

- `role="status"` + `aria-live="polite"` + `aria-busy="true"` 가 시스템 기본. 보조 기술에 "지금 로딩 중" 의미가 자동 전달.
- `message` 가 string 이면 Spinner 의 `aria-label` 로도 동시 사용. ReactNode 면 기본 `"Loading"` 라벨 + 화면 텍스트.
- ESC 등으로 닫는 동작은 *제공하지 않는다* — 로딩은 작업 종료가 자연스러운 종료점.

---

## Related

- [`Spinner`](../atoms/spinner.md) — 내부에서 사용. 더 작은 inline 자리는 직접 사용
- [`Skeleton`](../atoms/skeleton.md) — 컨텐츠 placeholder
- [`ProgressBar`](../atoms/progress-bar.md) · [`ProgressRing`](../atoms/progress-ring.md) — 확정 진행률
- [`Modal`](./modal.md) · [`Toast`](../molecules/toast.md) — 다른 차단 / 알림 모달리티

## See also

- [Layout foundation](../../foundations/layout.md) — `zIndex` tier (`overlay`)
- [Interaction foundation](../../foundations/interaction.md) — `loading · disabled` 의미 계열
