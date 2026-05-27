---
title: Code
section: Component Library / Atoms
layer: atom
category: marker
status: stable
---

# Code

인라인 코드 atom. 네이티브 `<code>` element 를 렌더하고 monospace 서체로 *주변 텍스트 흐름 안에* 자연스럽게 흐른다. border 없음.

```tsx
import { Code } from "@studio-baeks/studio-ui";

<Text>이 함수는 <Code>resolveColorClassnames</Code> 를 호출합니다.</Text>
```

---

## When to use

- 산문 안에 코드 토큰 (변수명·함수명·짧은 식별자) 을 인용할 때.
- 문서·툴팁·라벨 안의 짧은 코드 fragment.

## When not to use

- 여러 줄 코드 블록이면 [`CodeBlock`](../components/code-block.md) (component). Code 는 인라인 한 줄.
- 키보드 키 표기면 [`Kbd`](./kbd.md). Kbd 는 border + fixed height 의 키캡, Code 는 흐름 안 인라인.
- 강조만 필요하면 `<Text variant="emphasis">` 등.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | 코드 텍스트 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 와 native `HTMLAttributes<HTMLElement>` 를 forward.

---

## Examples

### Basic

```tsx
<Text>Set <Code>color="primary"</Code> on the Button.</Text>
```

### Inside list

```tsx
<Stack as="ul" gap="xs">
  <li><Code>tokens.color</Code> — 색 토큰</li>
  <li><Code>tokens.shapes</Code> — 모양 토큰</li>
</Stack>
```

---

## Composition rules

- Raw HTML 1회 — root `<code>` 만 직접 렌더.
- 색·서체·padding 은 시스템 소유.

---

## Related

- [`Kbd`](./kbd.md) — 키캡 표기
- [`CodeBlock`](../components/code-block.md) — 여러 줄 블록

## See also

- [Shape foundation](../../foundations/shape.md) — mono 서체
