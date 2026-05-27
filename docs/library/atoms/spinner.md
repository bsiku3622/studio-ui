---
title: Spinner
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Spinner

회전하는 indeterminate 진행 표시 atom. Icon 과 같은 5단 ladder 를 공유한다.

```tsx
import { Spinner } from "@studio-baeks/studio-ui";

<Spinner aria-label="Loading" role="status" />
```

---

## When to use

- 끝나는 시점을 *모르는* 작업의 진행 표시 — 네트워크 요청 대기, 비동기 검색 등.
- Button `loading` prop 안에서 자동으로 사용됨 — 직접 합성할 필요 없음.

## When not to use

- 진행률을 알 수 있으면 [`ProgressBar`](./progress-bar.md) 또는 [`ProgressRing`](./progress-ring.md). Spinner 는 indeterminate, Progress* 는 determinate.
- 콘텐츠 형태가 미리 보여야 한다면 [`Skeleton`](./skeleton.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Icon 과 같은 5단 ladder |
| `aria-label` | `string` | — | 스크린 리더 라벨. 미지정 시 `aria-hidden="true"` 처리 |
| `role` | `string` | — | 보통 `"status"`. 부모 컨텍스트가 이미 라벨링되어 있으면 미지정 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체를 forward.

---

## Examples

### Basic

```tsx
<Spinner aria-label="Loading" role="status" />
```

### Size

```tsx
<Spinner size="xs" />
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size="xl" />
```

### Inside Button

```tsx
<Button loading>Saving…</Button>
```

`loading` 이 켜지면 시스템이 자동으로 `leftIcon` 슬롯에 Spinner 를 끼운다. Button 의 label 이 이미 컨텍스트라서 Spinner 자체는 `aria-hidden`.

---

## Composition rules

- Raw HTML 1회 — root `<div>` 만 직접 렌더.
- `aria-label` 이 없으면 자동으로 `aria-hidden="true"` — 중복 라벨링 방지.

---

## Accessibility

- standalone 으로 쓰일 때 `aria-label` + `role="status"` 를 명시.
- 이미 라벨링된 컨텍스트 (Button label 등) 안이면 둘 다 생략.

---

## Related

- [`ProgressBar`](./progress-bar.md) — 가로 determinate
- [`ProgressRing`](./progress-ring.md) — 원형 determinate
- [`Skeleton`](./skeleton.md) — 형태 placeholder
- [`Icon`](./icon.md) — 같은 ladder

## See also

- [Motion foundation](../../foundations/motion.md) — 회전 애니메이션은 자체 keyframe (motion role 과 무관)
