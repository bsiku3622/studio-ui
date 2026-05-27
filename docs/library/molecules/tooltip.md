---
title: Tooltip
section: Component Library / Molecules
layer: molecule
category: overlay
status: stable
---

# Tooltip

hover/focus 로 떠오르는 *짧은 텍스트 hint*. wrapping `<span>` 이 trigger 의 hover/focus 이벤트 owner 가 되고, 본문은 `document.body` 로 portal + `position:fixed` 로 떠 있는다.

```tsx
import { Tooltip, IconButton } from "@studio-baeks/studio-ui";

<Tooltip content="Settings">
  <IconButton aria-label="Settings"><Icon>…</Icon></IconButton>
</Tooltip>
```

---

## When to use

- *아이콘 버튼* 의 의미를 보완하는 짧은 텍스트.
- 항목의 *추가 metadata* 를 hover 시에만 살짝 보여주는 경우.
- 키보드 focus 시에도 같은 hint 가 나타나야 하는 경우 (a11y 기본 동작).

## When not to use

- 인터랙티브 컨텐츠 (버튼·링크 포함) 라면 [`Popover`](./popover.md). Tooltip 은 *텍스트만*.
- 액션 목록이라면 [`Menu`](./menu.md).
- 길거나 구조가 있는 본문이면 [`Popover`](./popover.md) — Tooltip 은 한두 줄까지.
- 사용자가 *반드시 봐야 하는* 정보라면 visible label 로 노출한다. Tooltip 은 *보조* 정보 자리다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode` | — | 떠 있을 텍스트 (또는 짧은 노드). |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | 선호 방향. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | 직교 축 정렬. |
| `delay` | `number` | `0` | 표시까지 지연(ms). hover 후 이 시간 뒤에 떠오른다. |
| `children` | `ReactNode` | — | *단일 trigger element*. `cloneElement` 로 `aria-describedby` 가 연결된다. |

`Popover` 와 달리 Tooltip 은 *uncontrolled only* — hover/focus 가 owner.

---

## Examples

### Basic

```tsx
<Tooltip content="Save changes">
  <Button>Save</Button>
</Tooltip>
```

### With delay

```tsx
<Tooltip content="Helpful hint" delay={500}>
  <IconButton aria-label="Help"><Icon>…</Icon></IconButton>
</Tooltip>
```

500ms hover 후에야 표시 — 빠르게 마우스가 지나갈 때 깜박이지 않는다.

### Side

```tsx
<Tooltip content="Drag to reorder" side="right">
  <IconButton aria-label="Drag"><Icon>…</Icon></IconButton>
</Tooltip>
```

---

## Composition rules

- **단일 trigger element** — `children` 은 valid React element 하나. `aria-describedby` 가 그 위에 직접 얹힌다.
- **텍스트만** — 인터랙티브 컨텐츠 (button · link · input) 를 `content` 에 넣으면 안 된다. hover 가 떠나면 닫히므로 클릭 도달이 불가능하다.
- **wrapper span** — 외부 wrapper 는 hover/focus 이벤트만 owner. layout 영향 최소 (`display:inline`).

---

## Accessibility

- 떠 있는 본문에 `role="tooltip"` + `id` 가 부여되고, trigger 에 `aria-describedby` 로 연결된다 (open 중에만).
- focus 가 들어와도 자동 표시된다 (hover only 가 아님).
- ESC 로는 닫지 않는다 — hover/focus 가 떠나면 닫힘.
- 시각적으로만 필요한 텍스트라도 `aria-describedby` 로 *추가 설명* 으로 읽힌다. 라벨 자체가 필요한 IconButton 은 별도로 `aria-label` 을 부여한다.

---

## Related

- [`Popover`](./popover.md) — 인터랙티브 본문이 필요한 경우
- [`Menu`](./menu.md) — 액션 목록
- [`IconButton`](../atoms/icon-button.md) — Tooltip 의 가장 흔한 짝

## See also

- [Interaction foundation](../../foundations/interaction.md) — hover · focus 정책
- [Accessibility foundation](../../foundations/accessibility.md) — `aria-describedby` 가이드
