---
title: Textarea
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Textarea

여러 줄 텍스트 입력. [`Field`](./field.md) 의 multiline 자매로, color · variant · status · size 4축이 같다. `autoResize=true` 면 내용 높이에 맞춰 자란다 (수동 resize · 스크롤바 제거).

```tsx
import { Textarea } from "@studio-baeks/studio-ui";

<Textarea placeholder="메시지를 입력하세요" rows={4} />
```

---

## When to use

- 여러 줄 텍스트 — 메시지 · 메모 · 설명 · 코드 입력 등.
- 입력 양이 가변적이고 화면 공간을 절약하고 싶다면 `autoResize`.

## When not to use

- 한 줄 입력이라면 [`Field`](./field.md).
- rich text · WYSIWYG 라면 별도 라이브러리 (Studio UI 범위 밖).
- 폼 라벨 · 헬퍼와 함께 묶는 경우라면 molecule [`TextField`](../molecules/text-field.md) 의 `multiline` prop 이 Textarea 로 렌더된다 — atom 직접 사용은 부속이 필요 없는 경우로 제한.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `SurfaceColors` | `"elevated"` | 면색 소스. SurfaceColors 만 허용 |
| `variant` | `"solid" \| "outline" \| "ghost"` | `"outline"` | `tonal · plain` 제외 (Field 와 동일) |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | status 적용 시 `color` 보다 우선 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | ShapeSizes ladder |
| `autoResize` | `boolean` | `false` | 내용에 맞춰 높이 자동 확장 |
| `rows` | `number` | `4` | 초기 높이 (행 수). `autoResize` 면 최소 높이 역할 |
| `ref` | `Ref<HTMLTextAreaElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `TextareaHTMLAttributes` (`placeholder · value · onChange · disabled · readOnly · required · aria-* · data-*` 등, `color` 제외) 를 forward 한다.

---

## Examples

### Basic

```tsx
<Textarea placeholder="메시지" />
<Textarea defaultValue="기존 내용" rows={6} />
```

### autoResize

```tsx
<Textarea autoResize placeholder="입력하면 자라납니다" rows={2} />
```

`rows` 가 최소 높이가 되고, scrollHeight 만큼 자동 확장된다. 스크롤바는 사라진다 (CSS `overflow: hidden`).

### Variant + status

```tsx
<Textarea variant="solid" defaultValue="solid bg" />
<Textarea status="error" defaultValue="에러 메시지가 함께" />
```

### molecule TextField multiline

```tsx
<TextField
  label="설명"
  multiline
  autoResize
  rows={3}
  helperText="자유롭게 적어주세요"
/>
```

---

## Composition rules

- **Raw HTML 1회** — Textarea 는 자기 root `<textarea>` 만 직접 렌더한다.
- **molecule 우선** — 라벨 · 헬퍼 · 에러 메시지가 함께 필요하면 [`TextField multiline`](../molecules/text-field.md).
- **`autoResize` 와 height** — `autoResize=true` 일 때 height 는 JS 가 결정한다 — Layout prop 의 `height` 를 함께 쓰면 충돌한다.

---

## Accessibility

- 네이티브 `<textarea>` element — 키보드 입력 자동.
- 라벨 없이 단독 사용 시 `aria-label` 또는 `aria-labelledby` 부여.
- molecule [`TextField`](../molecules/text-field.md) 사용 시 라벨 · 헬퍼 연결이 자동.

---

## Related

- [`Field`](./field.md) — 한 줄 자매
- [`TextField`](../molecules/text-field.md) — Label + Textarea + HelperText molecule

## See also

- [Color foundation](../../foundations/color.md) — Surface 색
- [Shape foundation](../../foundations/shape.md) — `size` ladder
