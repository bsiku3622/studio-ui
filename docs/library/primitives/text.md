---
title: Text
section: Component Library / Primitives
layer: primitive
category: typography
status: stable
---

# Text

모든 typography 의 단일 컴포넌트. `variant` 한 prop 이 font-size · weight · line-height · tracking · 기본 color 를 한 번에 정한다. 시각 위계 (`variant`) 와 의미 태그 (`as`) 가 분리되어 — 페이지의 의미 `h1` 이 시각적으로는 `h2` 처럼 보이는 경우도 표현된다.

```tsx
import { Text } from "@studio-baeks/studio-ui";

<Text variant="h2" as="h1">페이지 제목</Text>
```

`Heading` 은 별도 컴포넌트가 아니다 — heading 류 variant (`h1`~`h4`) 가 Text 에 흡수돼 있다.

---

## When to use

- **모든 글자** — 본문 · 제목 · 캡션 · 라벨. 다른 typography 컴포넌트는 없다.
- **시각 위계 ↔ 의미 태그 분리** — 페이지 h1 인데 시각은 h2 처럼 보이게 하려면 `<Text variant="h2" as="h1">`.
- **본문에서 일부분만 강조 색** — `<Text color="terracotta">단어</Text>` 로 accent 색 직접 적용.

## When not to use

- *Button 의 라벨* 처럼 컴포넌트가 typography 를 *직접 소유* 하는 경우. Button 안에 Text 를 또 감싸지 말 것.
- *컨테이너 자체* 면 [`Box`](./box.md) — Text 는 시각 위계가 결정될 때만.
- *시각만 키운 본문* (제목 아님) 이면 `<Text variant="h3" as="p">` — `as` 로 의미를 제어.
- *size prop 이 필요할 때* — Text 에는 `size` 가 없다. 시각 위계는 `variant` 한 어휘로만 표현된다.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"display" \| "h1" \| "h2" \| "h3" \| "h4" \| "lead" \| "body" \| "caption" \| "overline"` | `"body"` | 시각 위계. heading 류 (`h1`~`h4`) 와 `display` 는 viewport `clamp()` 스케일링, 나머지는 고정 크기 |
| `as` | `"span" \| "p" \| "label" \| "div" \| "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | variant 별 default | 렌더 태그 (의미 태그) — 시각 위계와 독립 |
| `weight` | `"normal" \| "medium" \| "semibold" \| "bold"` | variant 기본 | weight override |
| `color` | `AccentColors` | — | accent 8 색 중 하나. variant 기본 color 와 `muted` 보다 우선 |
| `muted` | `boolean` | — | `fg → fgMuted`. `color` 가 같이 주어지면 `color` 가 이긴다 |
| `ref` | `Ref<HTMLElement>` | — | 네이티브 element ref |

추가로 [`Box`](./box.md) 의 모든 Layout prop (`width · grow · selfAlign · colSpan · srOnly` 등) 과 native `HTMLAttributes<HTMLElement>` (`onClick · aria-* · htmlFor` 등, `color` 제외) 를 forward 한다. Color · Shape prop 은 forward 하지 않는다 — 면색 · padding 이 필요하면 [`Box`](./box.md) 로 감싼다.

### `variant` 별 default 의미 태그

| variant | default `as` |
|---|---|
| `display` | `h2` |
| `h1`~`h4` | 같은 태그 |
| `lead` | `p` |
| `body · caption · overline` | `span` |

`display` 의 default 가 `h1` 이 아닌 `h2` 인 이유 — `display` 는 *시각 위계* 다. 페이지의 의미 `h1` 은 별도 heading 이 차지하는 경우가 많다.

### 자동 처리

- `caption · overline` — 자동 `fgMuted`.
- `overline` — 자동 `text-transform: uppercase` + letter-spacing.

---

## Examples

### Variant ladder

```tsx
<Text variant="display">Display</Text>
<Text variant="h1">H1</Text>
<Text variant="h2">H2</Text>
<Text variant="h3">H3</Text>
<Text variant="h4">H4</Text>
<Text variant="lead">Lead — 본문 첫 단락 강조.</Text>
<Text variant="body">Body — 일반 본문.</Text>
<Text variant="caption">Caption — 보조 정보.</Text>
<Text variant="overline">Overline</Text>
```

### 시각 ↔ 의미 분리

```tsx
{/* 의미 h1, 시각 h2 */}
<Text variant="h2" as="h1">기사 제목</Text>

{/* 시각만 큰 글자 (의미는 본문) */}
<Text variant="h3" as="p">강조 단락</Text>
```

### Muted vs color

```tsx
<Text muted>흐린 본문</Text>
<Text color="terracotta">강조 단어</Text>

{/* 둘 다 주면 color 가 이긴다 */}
<Text muted color="sage">sage (muted 무시됨)</Text>
```

### Weight override

```tsx
<Text variant="body" weight="semibold">강조 본문</Text>
```

### Label (form 연결)

```tsx
<Text as="label" htmlFor="email" variant="caption">이메일</Text>
<Field id="email" />
```

폼 라벨은 [`Label`](../atoms/label.md) atom 을 쓰는 편이 의도가 분명하다 — Text 의 `as="label"` 은 *글자 시각 위계가 caption 이어야 할 때* 의 fallback.

### Layout forward (flex item)

```tsx
<Inline gap="md">
  <Text variant="h3" grow>제목</Text>
  <Text variant="caption">메타</Text>
</Inline>
```

`grow · selfAlign · width` 같은 Layout prop 을 Text 가 그대로 받는다.

---

## Composition rules

- **size 없음** — 시각 위계는 `variant` 한 어휘로만. 다른 atom 의 `size` ladder (`xs`~`xl`) 와 직교다 — Text 는 *위계* 가 본질이라 단계가 다르게 잡혀 있다.
- **면색은 Box 로** — Text 가 background · padding 을 직접 받지 않는다. `<Box color="elevated" padding="md"><Text>…</Text></Box>` 가 정석.
- **Heading 별도 없음** — `<Heading>` 같은 컴포넌트는 존재하지 않는다. `<Text variant="h2" as="h2">` 가 그 자리다.
- **TS 토큰만** — `style={{ fontSize: 24 }}` 같은 inline override 금지 (절대 규칙 2). 변경이 필요하면 variant 또는 weight prop 으로.

---

## Accessibility

- `as` 가 *읽기 단위* 를 정한다. `as="p"` 는 블록 단락, `as="span"` 은 인라인, `as="label"` 은 `htmlFor` 로 폼과 연결되는 라벨.
- 페이지에 의미 heading 위계 (`h1` → `h2` → `h3`) 가 한 번씩만 적절히 등장하도록 `as` 를 명시한다. 시각이 같다고 모든 제목을 `h2` 로 두지 말 것.
- `muted` 도 contrast 비율을 만족하지만, 본문이 너무 흐려 보이면 `muted` 를 빼는 편이 맞다.

---

## Related

- [`Box`](./box.md) — Text 를 감싸 면색·padding 을 줄 때
- [`Label`](../atoms/label.md) — 폼 라벨 전용 atom
- [`Code`](../atoms/code.md) — 인라인 code 마커
- [`Kbd`](../atoms/kbd.md) — 키 입력 마커

## See also

- [Shape foundation](../../foundations/shape.md) — typography ladder · variant 정의
- [Editorial identity](../../foundations/editorial-identity.md) — display / heading 의 톤
- [Tokens / Shape](../../tokens/shape.md) — variant 별 절대값 (font-size · line-height · weight · tracking)
- [Color foundation](../../foundations/color.md) — accent · `fgMuted` 의 정의
