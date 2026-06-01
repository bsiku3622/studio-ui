---
title: Table
section: Component Library / Components
layer: component
category: data
status: stable
---

# Table

폴리모픽 컴파운드로 시맨틱 표를 직접 짤 때 쓰는 component. `Box as="table"` 위에 `Head · Body · Row · HeaderCell · Cell · ColGroup · Col` 7 종을 컴파운드로 묶었다. Molecule 이상 raw HTML 금지의 *시스템 답* — `<table>` · `<tr>` · `<td>` 를 쓰고 싶을 때 이 컴파운드로만 합성한다.

```tsx
import { Table } from "@studio-baeks/studio-ui";

<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>Name</Table.HeaderCell>
      <Table.HeaderCell>Email</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Jaewon</Table.Cell>
      <Table.Cell>taeu790@gmail.com</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

---

## When to use

- **시맨틱 표가 필요한 경우** — 행/열 구조가 *데이터의 본질* 일 때 (예: 사용자 목록, 비교 표). 보조 기술이 행·열을 정확히 navigate 하도록 `<thead>` · `<tbody>` · `<th>` 를 진짜 태그로 렌더.
- 시각만 필요하고 동작 (정렬 · 페이지 · 선택) 은 직접 통제하고 싶은 경우.
- 컴팩트 변형이 필요하면 root 에 `density="compact"` (행 vertical padding 한 단 조임 — `DataTable density="compact"` 와 같은 결과).

## When not to use

- **정렬 · 페이지 · 선택 · toolbar 가 필요한 경우** — [`DataTable`](./data-table.md). Table 위에 그 동작이 얹힌 component 다.
- 단순한 *key-value 리스트* 라면 표가 아니라 `Stack` 또는 [`Card`](../molecules/card.md) 가 의미에 더 맞다.
- 비교 그리드처럼 보이지만 행 사이 비교가 없으면 [`Grid`](../primitives.md#grid) 가 더 직접적이다.

---

## Props

`Table` root 는 `density?: "default" | "compact"` (행 밀도 — compact 는 cell vertical padding 을 md→xs 로 조임) 외에는 props 가 없고, 모든 `Box` Layout prop 과 native `HTMLAttributes<HTMLTableElement>` 를 forward 한다 (`color` 제외). 셀의 숫자는 `tabular-nums` 로 자릿수가 세로 정렬된다 (데이터 column 가독성).

### Compound

| Sub-component | 렌더 태그 | 받는 prop | 비고 |
|---|---|---|---|
| `Table` (root) | `<table>` | `LayoutableProps` + native `HTMLAttributes` | 표 root |
| `Table.Head` | `<thead>` | `className · style` | 헤더 행 묶음 |
| `Table.Body` | `<tbody>` | `className · style` | 본문 행 묶음 |
| `Table.Row` | `<tr>` | native `HTMLAttributes<HTMLTableRowElement>` | 행 |
| `Table.HeaderCell` | `<th>` | native `ThHTMLAttributes` | `aria-sort` 등 forward |
| `Table.Cell` | `<td>` | native `TdHTMLAttributes` | `colSpan · rowSpan` 등 forward |
| `Table.ColGroup` | `<colgroup>` | `className · style` | column 폭 그룹 |
| `Table.Col` | `<col>` | native `ColHTMLAttributes` | column 폭 지정 |

`HeaderCell` · `Cell` · `Col` 은 `color · width · height` prop 을 막아둔다 (시스템 토큰 우회 차단).

---

## Examples

### Basic

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeaderCell>이름</Table.HeaderCell>
      <Table.HeaderCell>역할</Table.HeaderCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Jaewon</Table.Cell>
      <Table.Cell>Designer</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

### Column widths (with ColGroup)

```tsx
<Table style={{ tableLayout: "fixed" }}>
  <Table.ColGroup>
    <Table.Col style={{ width: "8rem" }} />
    <Table.Col />
  </Table.ColGroup>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Fixed</Table.Cell>
      <Table.Cell>Fluid</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

`DataTable` 의 `column.width` 어휘 (`xs..xl` · `fill`) 가 이 ColGroup 으로 번역된다.

### colSpan / rowSpan

```tsx
<Table>
  <Table.Body>
    <Table.Row>
      <Table.Cell colSpan={2}>전체 너비</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

---

## Composition rules

- **Compound 만 사용** — raw `<table>` · `<thead>` · `<tr>` · `<th>` · `<td>` · `<colgroup>` · `<col>` 은 Molecule 이상 금지. 표 시맨틱이 필요하면 이 컴파운드가 유일한 통로다.
- **Cell 안 합성** — 셀 내부는 children 으로 Primitive · Atom · Molecule. 셀 안에서 raw HTML 을 쓰면 절대 규칙 3 위반.
- **Layout forward 는 root 만** — `width · grow` 같은 Layout prop 은 root `<table>` 에 forward 된다. 행 · 셀의 가로폭은 ColGroup 으로 통제.

---

## Accessibility

- 진짜 `<table>` · `<thead>` · `<tbody>` · `<th>` · `<td>` 를 렌더하므로 스크린리더 의 table mode 가 자동 작동.
- 정렬 표시가 필요하면 `Table.HeaderCell` 에 `aria-sort="ascending" | "descending" | "none"` 을 직접 전달.
- 캡션이 필요하면 native `<caption>` 자리는 시스템이 막아둔 곳이라 컴파운드 확장이 필요할 때 별도 논의.

---

## Related

- [`DataTable`](./data-table.md) — Table + 정렬 · 페이지 · 선택 · toolbar
- [`FilterPanel`](./filter-panel.md) — 표 옆 필터 컨테이너

## See also

- [Library — Layers](../layers.md) — Molecule 이상 raw HTML 금지 규칙
- [`Box` primitive](../primitives.md#box) — 폴리모픽 `as` 메커니즘
