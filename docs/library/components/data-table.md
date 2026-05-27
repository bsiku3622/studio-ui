---
title: DataTable
section: Component Library / Components
layer: component
category: data
status: stable
---

# DataTable

[`Table`](./table.md) 위에 정렬 · 페이지네이션 · 선택 · toolbar · 밀도 토글을 얹은 데이터 그리드 component. generic `<T>` 로 행 타입을 받고, sort/page/selection 상태는 consumer 가 owner — DataTable 은 시각과 이벤트 raise 만 담당한다.

```tsx
import { DataTable } from "@studio-baeks/studio-ui";

<DataTable
  columns={[
    { key: "name", header: "Name", sortable: true },
    { key: "email", header: "Email" },
  ]}
  data={users}
  rowKey={(row) => row.id}
/>
```

---

## When to use

- **정렬 가능한 헤더, 페이지네이션, 행 선택이 필요한 표** — 대시보드 사용자 목록, 주문 내역, 로그 그리드.
- 행 밀도를 토글하고 싶을 때 (`density="compact"` 가 행 padding 을 md → xs 한 단계 줄인다).
- toolbar 슬롯에 search · filter chip · action button 을 함께 두고 싶을 때.
- 컬럼 폭을 시스템 어휘 (`xs..xl` · `fill`) 로 지정하고 싶을 때.

## When not to use

- **시맨틱 표만 필요하고 동작은 직접 짜는 경우** — [`Table`](./table.md). DataTable 는 그 위의 동작 layer 이므로, 동작이 없으면 과한 선택이다.
- **데이터 비교 없이 행으로만 흐르는 리스트** — `Stack` + [`Card`](../molecules/card.md) 가 가볍다.
- 필터 UI 자체는 [`FilterPanel`](./filter-panel.md). DataTable 의 toolbar 슬롯은 *간단한 검색 · 액션* 자리고, 면이 큰 필터는 옆 패널로 분리한다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `ReadonlyArray<DataTableColumn<T>>` | — | 컬럼 정의 (아래 참조). 필수 |
| `data` | `ReadonlyArray<T>` | — | 행 데이터. consumer 가 이미 sort/slice 한 상태로 전달 |
| `rowKey` | `(row: T) => string` | — | 행 식별자. 선택 · key 에 사용 |
| `toolbar` | `ReactNode` | — | 표 위 좌측 슬롯 (검색 · 필터 chip 등) |
| `toolbarEnd` | `ReactNode` | — | 표 위 우측 슬롯 (액션 버튼 등) |
| `sortBy` | `string` | — | 현재 정렬 컬럼 key |
| `sortDir` | `"asc" \| "desc"` | — | 현재 정렬 방향 |
| `onSortChange` | `(key: string, dir: DataTableSortDir) => void` | — | 헤더 클릭 시 호출. 같은 key 면 방향 토글 |
| `page` | `number` | — | 현재 페이지 (1-based) |
| `pageCount` | `number` | — | 총 페이지 수 |
| `onPageChange` | `(page: number) => void` | — | 페이지 변경 콜백. 세 page-prop 이 모두 있을 때만 footer 렌더 |
| `selectable` | `boolean` | `false` | 선택 컬럼 노출 |
| `selectedKeys` | `ReadonlyArray<string>` | `[]` | 선택된 rowKey 배열 |
| `onSelectionChange` | `(keys: string[]) => void` | — | 선택 변경 콜백 |
| `emptyMessage` | `ReactNode` | `"No data"` | 빈 데이터일 때 본문 자리 메시지 |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | 행 vertical padding. `compact` 는 md → xs 한 단계 줄임 (기존 ladder 재사용, 새 토큰 0) |
| `className`, `style` | — | — | root 패스스루 |

### `DataTableColumn<T>`

| Prop | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | — | 컬럼 key (sortBy 와 매칭) |
| `header` | `ReactNode` | — | 헤더 셀 콘텐츠 |
| `render` | `(row: T) => ReactNode` | — | 셀 렌더. 생략 시 `row[key]` |
| `sortable` | `boolean` | `false` | 헤더 클릭 활성 + `aria-sort` 부여 |
| `align` | `"left" \| "right" \| "center"` | — | 셀 텍스트 정렬 (숫자는 보통 `right`) |
| `width` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "fill"` | — | 컬럼 폭 어휘. ladder = Layout `width.{size}.layout` 절대값, `fill` = 남는 공간 균등 분배. 한 컬럼이라도 지정되면 `table-layout: fixed` 로 전환 |

---

## Examples

### Basic

```tsx
<DataTable
  columns={[
    { key: "name", header: "Name" },
    { key: "role", header: "Role" },
  ]}
  data={[
    { id: "1", name: "Jaewon", role: "Designer" },
    { id: "2", name: "Kim",    role: "Engineer" },
  ]}
  rowKey={(r) => r.id}
/>
```

### Sortable + controlled sort

```tsx
const [sortBy, setSortBy]   = useState("name");
const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
const sorted = useMemo(() => [...rows].sort(byKey(sortBy, sortDir)), [rows, sortBy, sortDir]);

<DataTable
  columns={[
    { key: "name",  header: "Name",  sortable: true },
    { key: "count", header: "Count", sortable: true, align: "right" },
  ]}
  data={sorted}
  rowKey={(r) => r.id}
  sortBy={sortBy}
  sortDir={sortDir}
  onSortChange={(k, d) => { setSortBy(k); setSortDir(d); }}
/>
```

### Selection

```tsx
<DataTable
  columns={cols}
  data={rows}
  rowKey={(r) => r.id}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
/>
```

### Pagination + toolbar

```tsx
<DataTable
  columns={cols}
  data={pageRows}
  rowKey={(r) => r.id}
  toolbar={<SearchInput value={q} onValueChange={setQ} />}
  toolbarEnd={<Button leftIcon={<Icon>…</Icon>}>New</Button>}
  page={page}
  pageCount={pageCount}
  onPageChange={setPage}
/>
```

### Density compact

```tsx
<DataTable columns={cols} data={rows} rowKey={(r) => r.id} density="compact" />
```

`compact` 는 행 vertical padding 을 md → xs 한 단계만 줄인다. 새 토큰을 만들지 않고 기존 ladder 를 재사용한다.

### Column width 어휘

```tsx
<DataTable
  columns={[
    { key: "id",      header: "ID",      width: "xs" },
    { key: "name",    header: "Name",    width: "fill" },
    { key: "updated", header: "Updated", width: "sm", align: "right" },
  ]}
  data={rows}
  rowKey={(r) => r.id}
/>
```

---

## Composition rules

- **표 자체는 Table 컴파운드로 합성** — DataTable 내부에서 raw `<table>` · `<tr>` 을 직접 만들지 않고 [`Table`](./table.md) 의 컴파운드를 통해 그린다.
- **상태는 consumer owner** — DataTable 는 정렬 · 페이지 · 선택을 *직접 보관하지 않는다*. 콜백으로 raise 하면 호출자가 상태를 통제. 단순한 표는 controlled prop 을 생략하면 정적으로 렌더.
- **toolbar 슬롯 자유 합성** — 검색 · 액션 등은 호출자가 Atom / Molecule 로 채운다. DataTable 는 슬롯 자리만 제공.

---

## Accessibility

- 정렬 가능한 헤더는 `aria-sort` 가 시스템 자동 부여 (`ascending` / `descending` / `none`).
- 선택 체크박스는 `aria-label` 이 기본 부여 (전체 = "Select all", 행 = "Select row"). 호출자가 한국어로 바꾸고 싶으면 Table 컴파운드를 직접 합성.
- 빈 상태는 `<td colSpan>` 으로 단일 행 메시지를 그린다. 별도 region 표시는 호출자가 wrapping.

---

## Related

- [`Table`](./table.md) — 기반 시맨틱 표 컴파운드
- [`FilterPanel`](./filter-panel.md) — 표 옆 필터 패널
- [`Pagination`](../molecules/pagination.md) — footer 에서 사용

## See also

- [Layout foundation](../../foundations/layout.md) — 컬럼 `width` 어휘의 ladder
- [Shape tokens](../../tokens/shape.md) — padding ladder (`compact` 가 재사용)
- [`Checkbox` atom](../atoms/checkbox.md) — 선택 컬럼이 사용
