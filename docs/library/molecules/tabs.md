---
title: Tabs
section: Component Library / Molecules
layer: molecule
category: navigation
status: stable
---

# Tabs

같은 평면 안에서 *나란한 섹션* 을 토글한다. WAI-ARIA Tabs 패턴 그대로 — `tablist` · `tab` · `tabpanel` 의 id 상호 연결, roving tabindex, ←/→/Home/End 로 focus + 선택 동시 이동 (automatic activation).

```tsx
import { Tabs } from "@studio-baeks/studio-ui";

<Tabs value={tab} onValueChange={setTab}>
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="details">Details</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="overview">…</Tabs.Panel>
  <Tabs.Panel value="details">…</Tabs.Panel>
</Tabs>
```

---

## When to use

- 같은 컨텐츠 단위 안에서 *상호 배타적인 뷰* 를 토글하는 경우 — 한 번에 한 패널만 본다.
- 항목 수가 2~6개로 한 행에 들어가는 경우.
- 키보드 항해가 필요한 경우 — Tabs 패턴이 자동 처리한다.

## When not to use

- 항목이 동시에 여러 개 펼쳐져야 한다면 [`Accordion`](./accordion.md) (multiple).
- *계층적 경로* 표시는 [`Breadcrumb`](./breadcrumb.md).
- 페이지 간 이동(URL 변경) 이라면 Navigation 레이어 ([`NavItem`](../atoms/nav-item.md) · [Sidebar](../components/sidebar.md)).
- 항목이 8개를 넘는 경우 — [`Select`](./select.md) 가 더 맞다.

---

## Props

### `Tabs` (Root)

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | 활성 tab value (controlled). |
| `onValueChange` | `(value: string) => void` | — | tab 변경 콜백. |
| `children` | `ReactNode` | — | `Tabs.List` + `Tabs.Panel` 들. |

### `Tabs.List`

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `Tabs.Trigger` 들. |

### `Tabs.Trigger`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | 이 trigger 의 식별자. 같은 value 의 `Tabs.Panel` 과 짝이 된다. |
| `children` | `ReactNode` | — | 탭 라벨. |

native `ButtonHTMLAttributes` (`onClick · aria-* · data-*` 등, `color` 제외) 를 forward 한다.

### `Tabs.Panel`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | 짝이 되는 trigger value. |
| `children` | `ReactNode` | — | 패널 컨텐츠. |

세 컴파운드 모두 [`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Controlled

```tsx
const [tab, setTab] = useState("overview");

<Tabs value={tab} onValueChange={setTab}>
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="overview"><OverviewBody /></Tabs.Panel>
  <Tabs.Panel value="settings"><SettingsBody /></Tabs.Panel>
</Tabs>
```

### Disabled trigger

```tsx
<Tabs.Trigger value="archive" disabled>Archive</Tabs.Trigger>
```

`disabled` trigger 는 키보드 항해(roving)에서도 건너뛴다.

---

## Composition rules

- **Compound 만** — `Tabs.List` 와 `Tabs.Panel` 은 반드시 `<Tabs>` 안에서만 쓴다. 외부 사용은 throw.
- **Raw HTML 직접 렌더 금지** — Tabs 는 Molecule 이라 내부는 `Box as="button"` (Primitive) 으로 구성한다.
- **Controlled 만** — `value` + `onValueChange` 필수. uncontrolled 모드는 시스템이 제공하지 않는다 (탭 상태가 라우팅·persistence 에 자주 묶이므로 소비자 소유가 맞다).

---

## Accessibility

- `role="tablist"` / `role="tab"` / `role="tabpanel"` 를 자동으로 부여한다.
- 활성 tab 만 `tabIndex=0`, 나머지는 `-1` (roving tabindex).
- ←/→ 로 다음/이전 enabled tab 에 focus + 선택. Home/End 로 양끝.
- `aria-selected` · `aria-controls` · `aria-labelledby` 가 trigger↔panel 사이에 자동 연결된다.

---

## Related

- [`Accordion`](./accordion.md) — 동시에 여러 섹션을 펼치는 경우
- [`Breadcrumb`](./breadcrumb.md) — 계층 경로 표시
- [`Select`](./select.md) — 항목이 많아 한 행에 안 들어가는 경우

## See also

- [Interaction foundation](../../foundations/interaction.md) — 키보드 항해 · focus 정책
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
- [Box primitive](../primitives/box.md) — root `<button>` 의 실제 렌더 매체
