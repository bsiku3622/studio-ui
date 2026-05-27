---
title: Accordion
section: Component Library / Molecules
layer: molecule
category: navigation
status: stable
---

# Accordion

수직으로 쌓인 *접고 펴는 섹션* 의 목록. 기본은 한 번에 하나만 열리는 radio 모드, `multiple` 이면 다중 open. 컨트롤·언컨트롤 양쪽 지원.

```tsx
import { Accordion } from "@studio-baeks/studio-ui";

<Accordion defaultValue={["faq-1"]}>
  <Accordion.Item id="faq-1" title="What is Studio UI?">…</Accordion.Item>
  <Accordion.Item id="faq-2" title="How do I install?">…</Accordion.Item>
</Accordion>
```

---

## When to use

- FAQ · settings group · disclosure 패턴처럼 *섹션을 펼쳐 본문을 드러내는* 경우.
- 한 페이지에 *여러 섹션* 이 있고 사용자가 *직접 필요한 것만* 펼치는 경우.
- 모바일 · 좁은 폭에서 컨텐츠를 압축해야 하는 경우.

## When not to use

- *한 번에 한 섹션만* 보면 충분하고 항목이 적다면 [`Tabs`](./tabs.md) 가 더 직관적이다.
- 계층 경로 표시는 [`Breadcrumb`](./breadcrumb.md).
- 항목마다 컨텐츠가 너무 무겁다면 별도 페이지로 분리한다 (Accordion 은 짧은 본문에 어울린다).
- 단일 disclosure (펴고 접는 단일 면) 라면 [`Popover`](./popover.md) 또는 자체 boolean state.

---

## Props

### `Accordion` (Root)

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string[]` | — | open 항목 id 들 (controlled). |
| `onValueChange` | `(value: string[]) => void` | — | open 변경 콜백. |
| `defaultValue` | `string[]` | `[]` | uncontrolled 초기 open. |
| `multiple` | `boolean` | `false` | `true` 면 동시 다중 open, `false` 면 radio (하나만). |
| `children` | `ReactNode` | — | `Accordion.Item` 들. |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

### `Accordion.Item`

| Prop | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | — | 항목 식별자. `value` 배열에서 참조된다. |
| `title` | `ReactNode` | — | trigger 영역의 라벨. |
| `children` | `ReactNode` | — | 펼친 본문. |

---

## Examples

### Single-open (default)

```tsx
<Accordion defaultValue={["overview"]}>
  <Accordion.Item id="overview" title="Overview">…</Accordion.Item>
  <Accordion.Item id="usage" title="Usage">…</Accordion.Item>
  <Accordion.Item id="api" title="API">…</Accordion.Item>
</Accordion>
```

### Multiple-open

```tsx
<Accordion multiple defaultValue={["a", "b"]}>
  <Accordion.Item id="a" title="A">…</Accordion.Item>
  <Accordion.Item id="b" title="B">…</Accordion.Item>
</Accordion>
```

### Controlled

```tsx
const [open, setOpen] = useState<string[]>([]);

<Accordion value={open} onValueChange={setOpen} multiple>
  {items.map((it) => (
    <Accordion.Item key={it.id} id={it.id} title={it.title}>
      {it.body}
    </Accordion.Item>
  ))}
</Accordion>
```

---

## Composition rules

- **Compound 만** — `Accordion.Item` 은 `<Accordion>` 안에서만 동작한다 (외부는 throw).
- **Raw HTML 직접 렌더 금지** — trigger 는 `Box as="button"`, caret 은 [`Icon`](../atoms/icon.md), 패널은 `Box` 로 구성된다.
- **Controlled vs uncontrolled** — `value` 와 `defaultValue` 중 하나만 쓴다. 둘 다 주면 controlled 가 우선.

---

## Accessibility

- trigger 는 `<button>` element 이므로 키보드 포커스 · Enter/Space 자동 활성화.
- `aria-expanded` 가 open 상태로 자동 토글된다.
- caret 회전은 `data-open` attribute 에 매핑되어 시각만 갱신, 의미는 `aria-expanded` 가 전달.

---

## Related

- [`Tabs`](./tabs.md) — 한 번에 한 섹션만 보는 경우
- [`Breadcrumb`](./breadcrumb.md) — 계층 경로
- [`Card`](./card.md) — 단일 disclosure 가 아닌 정적 컨테이너

## See also

- [Interaction foundation](../../foundations/interaction.md) — focus · keyboard 정책
- [Motion foundation](../../foundations/motion.md) — caret 회전 토큰
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
