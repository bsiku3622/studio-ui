---
title: CodeBlock
section: Component Library / Components
layer: component
category: code
status: stable
---

# CodeBlock

다중 행 코드 표시 component. 헤더 (언어 / 파일명 + 복사 버튼) + 본문 (선택적 줄 번호 + `<pre><code>`) 로 구성된다. Syntax highlighting 은 디자인 시스템 범위 밖 — 필요하면 호출자가 highlighted ReactNode 를 별도로 그릴 수 있다. 기본 사용은 `code` string 한 자리만 넘긴다.

```tsx
import { CodeBlock } from "@studio-baeks/studio-ui";

<CodeBlock
  code={`const sum = (a, b) => a + b;`}
  language="ts"
/>
```

---

## When to use

- **여러 줄의 코드 스니펫** 을 표시할 때 — 문서, 가이드, 에러 로그 본문.
- 줄 번호 / 파일명 / 복사 버튼이 필요한 코드 블록.
- 컨테이너 스타일 (배경 · padding · radius) 을 시스템 토큰으로 통일하고 싶을 때.

## When not to use

- **인라인 짧은 코드** (한 단어, 변수명, 함수명) 라면 [`Code`](../atoms/code.md) atom. 본문 흐름 안에서 사용.
- **터미널 출력처럼 실시간 stream** 이면 별도 log viewer 가 더 맞다. CodeBlock 은 *정적 스니펫* 자리.
- **표 형 데이터** 라면 [`Table`](./table.md). 코드 블록은 한 덩어리 텍스트의 자리.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` | — | 코드 문자열. 줄 번호는 이 문자열의 `\n` 개수로 자동 계산. 복사 버튼은 이 값을 그대로 클립보드에 |
| `language` | `string` | — | 언어 표시 (`"ts" · "tsx" · "css" · "bash"` 등). 헤더에 노출 (`filename` 이 없을 때 fallback) |
| `showHeader` | `boolean` | `true` | 헤더 행 표시. `false` 면 언어 / 파일명 / 복사 버튼 전부 미렌더 |
| `showLineNumbers` | `boolean` | `true` | 줄 번호 컬럼 표시 |
| `showCopy` | `boolean` | `true` | 복사 IconButton 표시 (헤더 우측). `showHeader=false` 면 자동으로 의미 없음 |
| `filename` | `ReactNode` | — | 헤더 좌측 라벨. 있으면 `language` 보다 우선 |
| `className`, `style` | — | — | root 패스스루 |

---

## Examples

### Basic

```tsx
<CodeBlock
  code={`import { Button } from "@studio-baeks/studio-ui";

<Button>Save</Button>`}
  language="tsx"
/>
```

### With filename

```tsx
<CodeBlock
  code={configSource}
  language="ts"
  filename="vite.config.ts"
/>
```

`filename` 이 있으면 헤더 좌측에 그것이, 없으면 `language` 가 표시된다.

### Without line numbers / header

```tsx
<CodeBlock code={oneLiner} language="bash" showLineNumbers={false} showHeader={false} />
```

문서 본문의 *플레인 한 줄 스니펫* 자리.

### Copy 만 끄기

```tsx
<CodeBlock code={readOnlySnippet} language="ts" showCopy={false} />
```

---

## Composition rules

- **Raw HTML 금지** — 내부의 `<pre>` · `<code>` 는 `Box as` 합성으로 그려진다. 호출자가 raw `<pre>` 를 직접 쓰지 않는다.
- **복사 버튼은 시스템 소유** — [`IconButton`](../atoms/icon-button.md) 으로 합성되며 복사 → 1.5s "Copied" 상태 토글이 시스템 기본. 클립보드 권한이 거부되면 silent fail.
- **Highlighting 은 외부** — 시스템은 plain text 만 렌더. 색칠된 토큰을 표시하려면 별도 highlighter 가 만든 HTML 을 component 를 fork 하거나 향후 확장 자리에서 다룬다.

---

## Accessibility

- 본문은 native `<pre><code>` 이므로 스크린리더가 preformatted 영역으로 인식.
- 줄 번호 컬럼은 `aria-hidden="true"` — 보조 기술이 줄 번호를 본문과 함께 읽지 않는다.
- 복사 IconButton 의 `aria-label` 은 상태에 따라 "Copy" / "Copied" 로 토글.

---

## Related

- [`Code`](../atoms/code.md) — 인라인 짧은 코드 atom
- [`Kbd`](../atoms/kbd.md) — 키보드 키 표기 (`⌘K` 등)

## See also

- [Shape foundation](../../foundations/shape.md) — radius · padding ladder
- [`IconButton` atom](../atoms/icon-button.md) — 복사 버튼이 사용
