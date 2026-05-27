---
title: EmptyState
section: Component Library / Molecules
layer: molecule
category: container
status: stable
---

# EmptyState

빈 화면 placeholder. icon · title · description · action 4 부품을 중앙 정렬 Stack 으로 묶는다. *리스트가 비었을 때 · 검색 결과가 없을 때 · 첫 사용 안내* 같은 장면의 단위.

```tsx
import { EmptyState, Button, Icon } from "@studio-baeks/studio-ui";

<EmptyState
  icon={<Icon size="xl"><path d="…" /></Icon>}
  title="검색 결과가 없어요"
  description="다른 키워드로 시도해보세요."
  action={<Button>지우기</Button>}
/>
```

---

## When to use

- **빈 리스트 / 빈 테이블 / 빈 결과** 의 placeholder.
- **첫 사용 안내** — 아직 데이터가 없는 경우 다음 행동을 제안.
- 화면이 *비어있는 이유* 와 *다음 행동* 을 동시에 전달해야 할 때.

## When not to use

- **에러 상태** 라면 [`AlertBanner`](./alert-banner.md) (in-page) 또는 [`Toast`](./toast.md) (timed).
- **로딩 중** 의 placeholder 라면 [`Skeleton`](../atoms.md) 또는 Components 레이어의 `LoadingOverlay`.
- 일반 본문 컨테이너라면 [`Card`](./card.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `icon` | `ReactNode` | — | 상단 아이콘. `<Icon size="xl">` 권장 |
| `title` | `ReactNode` | — | 짧은 제목. `Text variant="h3"` 로 렌더 |
| `description` | `ReactNode` | — | 보조 설명. `Text variant="body" muted` |
| `action` | `ReactNode` | — | 하단 CTA. 보통 `Button` |
| `className` | `string` | — | wrapper 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (`width · grow · selfAlign · minHeight` 등) 를 forward.

> 4 슬롯은 모두 optional 이다. icon 만 있는 경우, title 만 있는 경우 모두 자연스럽게 정렬된다.

---

## Examples

### Basic

```tsx
<EmptyState title="아직 항목이 없어요" />
```

### Full set

```tsx
<EmptyState
  icon={<Icon size="xl"><circle cx="12" cy="12" r="10" /></Icon>}
  title="검색 결과가 없어요"
  description="다른 키워드로 시도해보세요."
  action={<Button>지우기</Button>}
/>
```

### Fill container

```tsx
<EmptyState
  minHeight="lg"
  title="첫 프로젝트를 만들어보세요"
  description="비어있는 워크스페이스는 아직 아무것도 보여줄 게 없어요."
  action={<Button color="primary">새 프로젝트</Button>}
/>
```

빈 컨테이너 안에서 세로 중앙 정렬을 원하면 `minHeight` 으로 wrapper 높이를 늘린다 — 내부 Stack 의 `justify="center"` 가 작동한다.

---

## Composition rules

- **Raw HTML 금지** — wrapper 는 `Stack`, 텍스트는 `Text`. icon · action 슬롯에 넘기는 노드도 Atom (`Icon` · `Button`) 권장.
- **중앙 정렬은 시스템이 보장** — `Stack align="center" justify="center"` 가 박혀있다. 사용자가 정렬을 바꾸려면 wrapper 자체를 다른 Primitive 로 감싼다.
- **padding xl** — 빈 자리감을 위한 default 여백. `padding` prop 으로 override 가능 (`LayoutableProps` 가 아닌 Box prop 으로 forward).

---

## Accessibility

- 단순 시각 placeholder. 추가 ARIA 는 없음.
- `title` 이 의미를 담당하므로 의미 있는 문구로 작성 — "비어있음" 보다 "아직 항목이 없어요" 가 낫다.
- action 의 Button 은 정확한 라벨을 부여 (단순 "확인" 보다 "새 항목 추가").

---

## Related

- [`Card`](./card.md) — 일반 컨테이너
- [`AlertBanner`](./alert-banner.md) — status 톤 알림
- [`Toast`](./toast.md) — timed overlay

## See also

- [Shape foundation](../../foundations/shape.md) — padding ladder
- [Layout foundation](../../foundations/layout.md) — minHeight · self-align
- [`Stack` primitive](../primitives.md#stack) — 내부 합성
- [`Text` primitive](../primitives.md#text) — title/description variant
