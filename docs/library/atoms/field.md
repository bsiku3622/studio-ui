---
title: Field
section: Component Library / Atoms
layer: atom
category: interactive
status: stable
---

# Field

한 줄 텍스트 입력. Surface 색을 받는 유일한 interactive atom 중 하나다 (multiline 자매는 [`Textarea`](./textarea.md)). 입력 필드는 명확한 surface 가 필요하기 때문에 `variant` 에서 `tonal` 과 `plain` 이 제외돼 있다.

```tsx
import { Field } from "@studio-baeks/studio-ui";

<Field placeholder="Email" />
```

---

## When to use

- 한 줄 텍스트 · 숫자 · 검색어 · 비밀번호 등 단일 라인 입력.
- 라벨이나 헬퍼 텍스트 없이 *입력 자체만* 필요한 경우 (검색바 · 인라인 편집 등).
- molecule 으로 라벨 · 헬퍼 · 에러를 함께 묶고 싶다면 [`TextField`](../molecules/text-field.md) 가 맞다.

## When not to use

- 여러 줄 입력이라면 [`Textarea`](./textarea.md).
- 라벨 · 헬퍼 · 에러 메시지가 함께 필요한 폼 필드라면 molecule [`TextField`](../molecules/text-field.md) 가 합성을 대신해준다. atom 단독 사용은 chrome 위 검색바처럼 *그 부속이 없는 경우* 에 한정된다.
- 검색 전용 입력이고 clear 버튼 · 검색 아이콘이 필요하면 molecule [`SearchInput`](../molecules/search-input.md).
- 파일 업로드라면 molecule [`FileUpload`](../molecules/file-upload.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `SurfaceColors` | `"elevated"` | 면색 소스. SurfaceColors 만 허용 (입력 필드는 surface 가 명확해야 함) |
| `variant` | `"solid" \| "outline" \| "ghost"` | `"outline"` | 강도 ladder 중 surface 자매만 노출 — `tonal · plain` 제외 |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | status 적용 시 `color` 보다 우선 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder. `Button` 과 같은 `height.interaction` ladder 공유 |
| `ref` | `Ref<HTMLInputElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) (`width · grow · selfAlign` 등) 와 native `InputHTMLAttributes` (`type · placeholder · value · onChange · disabled · readOnly · required · aria-* · data-*` 등, `color` · `size` 제외) 를 forward 한다.

---

## Examples

### Basic

```tsx
<Field placeholder="Name" />
<Field type="email" placeholder="you@example.com" />
<Field type="password" placeholder="••••••••" />
```

### Variant

```tsx
<Field variant="outline" placeholder="Outline (default)" />
<Field variant="solid" placeholder="Solid" />
<Field variant="ghost" placeholder="Ghost" />
```

### Status

```tsx
<Field status="error" defaultValue="invalid@" />
<Field status="success" defaultValue="ok@studio.com" />
```

### Size

```tsx
<Field size="sm" placeholder="Small" />
<Field size="md" placeholder="Medium (default)" />
<Field size="lg" placeholder="Large" />
```

### Layout forward

```tsx
<Stack direction="row" gap="sm">
  <Field grow placeholder="Email" />
  <Button>Subscribe</Button>
</Stack>
```

---

## Composition rules

- **Raw HTML 1회** — Field 는 자기 root `<input>` 만 직접 렌더한다.
- **molecule 우선** — 라벨 · 헬퍼 · 에러 메시지가 함께 필요하면 [`TextField`](../molecules/text-field.md) 가 정답. atom 직접 사용은 *부속이 필요 없는 경우* 로 제한.
- **color 제약** — AccentColors 는 받지 않는다. 입력 필드의 정체성상 surface 가 명확해야 한다.

---

## Accessibility

- 네이티브 `<input>` element — 키보드 포커스 · 입력 자동.
- 라벨 없이 단독 사용 시 `aria-label` 또는 `aria-labelledby` 를 부여한다.
- molecule [`TextField`](../molecules/text-field.md) 사용 시 `Label` 의 `htmlFor` 와 `HelperText` 의 `aria-describedby` 가 자동 연결된다.

---

## Related

- [`Textarea`](./textarea.md) — 여러 줄 입력 자매
- [`TextField`](../molecules/text-field.md) — Label + Field + HelperText molecule
- [`SearchInput`](../molecules/search-input.md) — 검색 전용 molecule
- [`Label`](./label.md) · [`HelperText`](./helper-text.md) — 합성 부속

## See also

- [Color foundation](../../foundations/color.md) — Surface 색 정의
- [Shape foundation](../../foundations/shape.md) — `size` ladder · `height.interaction`
- [Accessibility foundation](../../foundations/accessibility.md) — 폼 입력 a11y
