---
title: SearchInput
section: Component Library / Molecules
layer: molecule
category: form
status: stable
---

# SearchInput

검색 전용 입력. 좌측 search icon + 입력 + 우측 clear 버튼이 한 묶음으로 박혀있다. 일반 `TextField` 가 아니라 *검색 의도가 분명한 곳* 에 쓴다.

```tsx
import { SearchInput } from "@studio-baeks/studio-ui";

const [q, setQ] = useState("");

<SearchInput value={q} onValueChange={setQ} placeholder="찾기…" />;
```

---

## When to use

- **검색 의도가 분명한 입력 자리** — 페이지 상단 검색, 리스트 필터, CommandPalette 위쪽 입력 같은 곳.
- 좌측 돋보기 아이콘 + 입력값 있을 때 clear 버튼 패턴이 자연스러운 경우.
- 라벨이 별도로 필요 없는 *맥락 자명한* 검색 위치 (placeholder 만으로 충분).

## When not to use

- **라벨 + 헬퍼가 필요한 일반 입력** 이라면 [`TextField`](./text-field.md). `type="search"` 도 가능하지만 search icon · clear 버튼이 없다.
- **즉시 명령 실행** (Cmd-K 같은) 이라면 Components 레이어의 `CommandPalette` — 그 안에 SearchInput 이 들어가 있다.
- **선택형 입력** 이라면 [`Select`](../molecules.md) / [`MultiSelect`](../molecules.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `""` | 검색어 (controlled) |
| `onValueChange` | `(value: string) => void` | — | 변경 콜백. clear 버튼 클릭 시 `""` 로 호출됨 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. height.interaction 공유 |
| `clearable` | `boolean` | `true` | 입력값 있을 때 우측 clear `IconButton` 표시 |
| `disabled` | `boolean` | `false` | 비활성 상태 |
| `placeholder` | `string` | `"Search…"` | placeholder 텍스트 |
| `ref` | `Ref<HTMLInputElement>` | — | 내부 input ref |
| `className` | `string` | — | wrapper 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (`width · grow · selfAlign` 등) 와 네이티브 `InputHTMLAttributes` (`onFocus · onKeyDown · aria-*` 등, `value/onChange/size/type/color/className/style` 제외) 를 forward.

---

## Examples

### Basic

```tsx
const [q, setQ] = useState("");

<SearchInput value={q} onValueChange={setQ} placeholder="찾기…" />;
```

### Size

```tsx
<SearchInput size="sm" />
<SearchInput size="md" />
<SearchInput size="lg" />
```

### Without clear button

```tsx
<SearchInput value={q} onValueChange={setQ} clearable={false} />
```

### Width / layout

```tsx
<SearchInput width="full" />
<Inline gap="sm">
  <SearchInput grow />
  <Button>검색</Button>
</Inline>
```

### Enter 로 submit

```tsx
<SearchInput
  value={q}
  onValueChange={setQ}
  onKeyDown={(e) => {
    if (e.key === "Enter") onSearch(q);
  }}
/>
```

---

## Composition rules

- **Raw HTML 금지** — wrapper 는 `Inline`, 입력은 `Box as="input"` (primitive 통한 input 합성), 아이콘은 `Icon` atom, clear 는 `IconButton` atom.
- **시각 owner 는 wrapper** — border / bg / radius / height 는 Inline wrapper 가 가진다. 내부 input 은 transparent.
- **clear 자동 표시** — `clearable=true` 이고 `value.length > 0` 이며 `!disabled` 인 경우에만 우측에 IconButton 이 나타남.

---

## Accessibility

- 내부 input 은 `type="search"` — 브라우저 native 검색 ENT 기본 동작 (history · clear keyboard 등).
- clear 버튼은 `aria-label="Clear"` 자동 부여.
- 라벨 없이 placeholder 만 쓰는 경우, 검색 의도가 *맥락에서 자명한지* 확인. 그렇지 않으면 wrapper 에 `aria-label` 직접 부여 (네이티브 HTMLAttributes 로 forward 됨).

---

## Related

- [`TextField`](./text-field.md) — 일반 텍스트 입력 (라벨 + 헬퍼)
- [`Select`](../molecules.md) / [`MultiSelect`](../molecules.md) — 선택형
- Components 레이어의 `CommandPalette` — Cmd-K 즉시 명령 실행

## See also

- [Shape foundation](../../foundations/shape.md) — size ladder · height.interaction
- [Color foundation](../../foundations/color.md) — surface · border 톤
- [`Icon` atom](../atoms.md) · [`IconButton` atom](../atoms/icon-button.md)
