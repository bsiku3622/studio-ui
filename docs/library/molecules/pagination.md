---
title: Pagination
section: Component Library / Molecules
layer: molecule
category: navigation
status: stable
---

# Pagination

페이지 번호 + prev/next 컨트롤. 현재 페이지 양 옆 `siblings` 개수를 보여주고 나머지는 ellipsis 로 압축한다. 1-based index 다.

```tsx
import { Pagination } from "@studio-baeks/studio-ui";

<Pagination page={page} pageCount={totalPages} onPageChange={setPage} />
```

---

## When to use

- *유한한 페이지 집합* 을 번호로 항해하는 경우 — 테이블 / 검색 결과 / 리스트 뷰.
- 사용자가 *특정 페이지로 점프* 해야 하는 경우 (북마크 가능한 위치 인덱스).
- pageCount 가 미리 결정되어 있는 경우.

## When not to use

- *무한 스크롤* 패턴이라면 Pagination 을 쓰지 않는다 (시스템이 별도로 제공하지 않음 — 컨테이너의 scroll + intersection 으로 구현).
- *next 만* 필요한 무한 cursor API 라면 단일 [`Button`](../atoms/button.md) "Load more".
- 페이지가 항상 1개라면 굳이 렌더하지 않는다 (`pageCount <= 1` 이면 한 항목만 표시).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `page` | `number` | — | 현재 페이지 (1-based). |
| `pageCount` | `number` | — | 총 페이지 수. |
| `onPageChange` | `(page: number) => void` | — | 페이지 변경 콜백. |
| `siblings` | `number` | `1` | 현재 페이지 양 옆에 표시할 개수. `1` 이면 `1 … 4 [5] 6 … 10` 패턴. |
| `disabled` | `boolean` | `false` | 전체 비활성 (모든 버튼 disabled). |

[`LayoutableProps`](../../foundations/layout.md) 를 forward 한다.

---

## Examples

### Basic

```tsx
const [page, setPage] = useState(1);

<Pagination page={page} pageCount={20} onPageChange={setPage} />
```

### Wider sibling range

```tsx
<Pagination page={5} pageCount={20} siblings={2} onPageChange={setPage} />
// → 1 … 3 4 [5] 6 7 … 20
```

### Disabled during load

```tsx
<Pagination page={page} pageCount={pageCount} onPageChange={setPage} disabled={isLoading} />
```

---

## Composition rules

- **Atom 합성만** — prev/next 는 [`IconButton`](../atoms/icon-button.md), 페이지 번호는 [`Button`](../atoms/button.md) 으로 렌더된다.
- **Raw HTML 직접 렌더 금지** — wrapper 는 [`Inline`](../primitives/inline.md), 모든 인터랙티브 요소는 Atom.
- 현재 페이지는 `variant="solid"` + `color="primary"`, 나머지는 `variant="ghost"` + `color="stone"` 으로 고정된다.

---

## Accessibility

- 현재 페이지 버튼에 `aria-current="page"` 가 자동 부여된다.
- prev/next 는 `aria-label="Previous page"` · `"Next page"`.
- 첫/끝 페이지에서 prev/next 가 각각 `disabled` 가 된다.
- ellipsis 항목은 `aria-hidden="true"` 로 스크린리더가 건너뛴다.

---

## Related

- [`Breadcrumb`](./breadcrumb.md) — 계층 경로
- [`Tabs`](./tabs.md) — 같은 평면의 섹션 토글
- [`DataTable`](../components/data-table.md) — pagination 을 함께 쓰는 대표 컨테이너

## See also

- [`Button` atom](../atoms/button.md) · [`IconButton` atom](../atoms/icon-button.md) — 페이지 번호 / 화살표의 실제 렌더 매체
- [Layout foundation](../../foundations/layout.md) — `LayoutableProps` forward
