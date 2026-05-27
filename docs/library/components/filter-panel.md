---
title: FilterPanel
section: Component Library / Components
layer: component
category: data
status: stable
---

# FilterPanel

표 · 리스트 · 검색 결과 옆에 두는 필터 컨테이너. 헤더 (title + headerEnd 슬롯), 필터 컨트롤 (children), 푸터 (Reset / Apply 버튼) 로 구성된 얇은 면이다. 필터 컨트롤의 종류와 값 상태는 호출자가 owner — FilterPanel 은 시각 + 버튼 이벤트 raise.

```tsx
import { FilterPanel, Select, Checkbox } from "@studio-baeks/studio-ui";

<FilterPanel onApply={apply} onReset={reset}>
  <Select label="Status" options={statusOptions} value={status} onChange={setStatus} />
  <Checkbox checked={mineOnly} onChange={setMineOnly}>My items only</Checkbox>
</FilterPanel>
```

---

## When to use

- **여러 facet 의 필터를 한 면으로 묶는 경우** — 표 옆 sidebar, 리스트 검색 화면의 좌측 패널.
- Apply / Reset 의 명시적 커밋 모델이 자연스러운 흐름일 때 (즉시 반영보다 한 번에 적용).
- 헤더 우측에 닫기 버튼이나 active filter 카운트 같은 메타가 필요할 때 (`headerEnd` 슬롯).

## When not to use

- **단일 검색 입력** 이라면 [`SearchInput`](../molecules/search-input.md) molecule 만으로 충분.
- **즉시 반영되는 단일 셀렉트** 라면 표 toolbar 안 [`Select`](../molecules/select.md) 한 자리가 더 가볍다.
- **폼 제출 (필드 검증 · submit)** 이라면 [`Form`](./form.md). FilterPanel 의 Apply 는 *현재 값 commit* 이지, 폼 검증 흐름이 아니다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` | `"Filters"` | 헤더 좌측 타이틀. `Text variant="h3"` 로 렌더. `null` / `false` 면 헤더 행 자체를 생략 |
| `onApply` | `() => void` | — | Apply 버튼 클릭. 생략하면 Apply 버튼 미렌더 |
| `onReset` | `() => void` | — | Reset 버튼 클릭. 생략하면 Reset 버튼 미렌더 |
| `applyLabel` | `ReactNode` | `"Apply"` | Apply 버튼 라벨 |
| `resetLabel` | `ReactNode` | `"Reset"` | Reset 버튼 라벨 |
| `headerEnd` | `ReactNode` | — | 헤더 우측 슬롯 (닫기 IconButton, active count 등) |
| `children` | `ReactNode` | — | 필터 컨트롤들. 내부에서 `Stack gap="md"` 로 세로 배치 |
| `className`, `style` | — | — | root 패스스루 |

추가로 `LayoutableProps` 전부 forward (`width · grow · selfAlign · colSpan` 등).

---

## Examples

### Basic

```tsx
<FilterPanel onApply={apply} onReset={reset}>
  <Select label="Status" options={statusOptions} value={status} onChange={setStatus} />
  <Select label="Owner"  options={ownerOptions}  value={owner}  onChange={setOwner} />
  <DatePicker label="From" value={from} onChange={setFrom} />
</FilterPanel>
```

### Header with close action

```tsx
<FilterPanel
  title="Filters"
  headerEnd={
    <IconButton size="sm" variant="ghost" aria-label="Close" onClick={close}>
      <Icon><path d="M6 6l12 12M6 18L18 6" /></Icon>
    </IconButton>
  }
  onApply={apply}
  onReset={reset}
>
  …
</FilterPanel>
```

### Without footer

```tsx
<FilterPanel title="Quick filters">
  <CheckboxGroup options={tagOptions} value={tags} onChange={setTags} />
</FilterPanel>
```

`onApply` · `onReset` 가 모두 없으면 푸터가 사라진다. 즉시 반영되는 패널 흐름.

### As Drawer body

```tsx
<Drawer open={open} onClose={close} side="right" title="Filters">
  <FilterPanel title={null} onApply={apply} onReset={reset}>
    …
  </FilterPanel>
</Drawer>
```

Drawer 안에 넣을 때는 `title={null}` 로 헤더 중복을 피한다.

---

## Composition rules

- **필터 컨트롤은 합성** — children 으로 `Select · DatePicker · Checkbox · RadioGroup · Slider · SearchInput` 같은 Atom / Molecule 을 넘긴다. FilterPanel 안에서 raw `<input>` 을 직접 쓰지 않는다.
- **Layout 은 root** — `width · grow · selfAlign` 등 Layout prop 은 패널 자체의 자리 결정에 사용. 필터 컨트롤들은 시스템이 자동으로 세로 stack.
- **Apply / Reset 버튼은 시스템 소유** — 버튼 자체를 커스터마이즈하려면 라벨 (`applyLabel · resetLabel`) 만 바꾸고, 더 큰 변경이 필요하면 푸터를 생략하고 children 안에 직접 둘 것.

---

## Accessibility

- 헤더 타이틀이 `<h3>` 로 렌더되므로 보조 기술이 패널을 region 으로 인식한다.
- 닫기 버튼 등 `headerEnd` 의 IconButton 은 `aria-label` 을 호출자가 부여.
- Apply / Reset 는 native `<button>` 이므로 키보드 활성화 자동.

---

## Related

- [`DataTable`](./data-table.md) — 표 옆에 자주 짝이 되는 component
- [`Form`](./form.md) — 검증 + submit 흐름이 필요한 경우
- [`Drawer`](./drawer.md) — 모바일에서 FilterPanel 을 담는 컨테이너

## See also

- [`SearchInput` molecule](../molecules/search-input.md) — 단일 검색이면 충분
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
