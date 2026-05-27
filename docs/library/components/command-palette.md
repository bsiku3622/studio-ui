---
title: CommandPalette
section: Component Library / Components
layer: component
category: overlay
status: stable
---

# CommandPalette

⌘K 키보드 런처. 검색 입력으로 액션을 좁히고 키보드로 실행하는 dialog 입니다. portal · focus · ESC dismiss · 키보드 navigation (Arrow + Enter) 이 시스템 기본입니다.

```tsx
import { CommandPalette } from "@studio-baeks/studio-ui";

<CommandPalette
  open={open}
  onClose={() => setOpen(false)}
  commands={[
    { id: "new", label: "New file", shortcut: "⌘N", onSelect: createFile },
    { id: "open", label: "Open project", onSelect: openProject },
  ]}
/>
```

---

## When to use

- 사용자가 *검색해서 액션을 실행* 하는 키보드-first 인터페이스. 명령이 많고 메뉴로 모두 나열하기 어려울 때.
- 파워 유저 · 개발자용 도구의 ⌘K · Ctrl+K 단축키.
- 액션 + 네비게이션 + 검색이 한 컨텍스트에 섞이는 경우 (Linear · Raycast · VS Code 식).

## When not to use

- 액션 항목이 적고 고정적이라면 [`Menu`](../molecules/menu.md) 또는 [`Dropdown`](../molecules/dropdown.md). 검색 없이 충분.
- 단일 form 작업이라면 [`Modal`](./modal.md).
- 자유 텍스트 검색 결과 화면이라면 [`SearchInput`](../molecules/search-input.md) + 리스트 화면 구성이 맞습니다. CommandPalette 는 *실행 가능한 액션 목록* 입니다.
- 알림 리스트라면 [`NotificationCenter`](./notification-center.md).

---

## Props

### `CommandPalette`

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | open 상태. controlled |
| `onClose` | `() => void` | — | ESC · backdrop click · 명령 실행 후 호출 |
| `commands` | `ReadonlyArray<CommandItem>` | — | 명령 목록 |
| `placeholder` | `string` | `"Type a command…"` | SearchInput placeholder |
| `emptyMessage` | `ReactNode` | `"No results"` | 검색 결과 없을 때 표시 |
| `label` | `string` | `"Command palette"` | dialog 의 `aria-label`. 시각 title 이 없는 컴포넌트이므로 필수 보조 |
| `className` | `string` | — | dialog className 추가 |
| `style` | `CSSProperties` | — | dialog style 추가 |

### `CommandItem`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | 고유 id |
| `label` | `ReactNode` | 표시 라벨. string 이면 자동으로 search 텍스트로 쓰임 |
| `search` | `string` | label 이 ReactNode 일 때 검색 매칭 텍스트 명시 |
| `icon` | `ReactNode` | 좌측 아이콘 |
| `shortcut` | `string` | 우측 단축키 표시 (`"⌘K"` 등). 자동 실행은 아니며 단순 표시 |
| `onSelect` | `() => void` | 항목 실행 콜백. 실행 후 자동으로 `onClose` 호출 |
| `group` | `string` | 그룹 라벨 (선택) |

---

## Examples

### With icons and shortcuts

```tsx
<CommandPalette
  open={open}
  onClose={close}
  commands={[
    {
      id: "new",
      label: "New file",
      icon: <Icon><path d="M12 5v14M5 12h14" /></Icon>,
      shortcut: "⌘N",
      onSelect: createFile,
    },
    {
      id: "save",
      label: "Save",
      shortcut: "⌘S",
      onSelect: save,
    },
  ]}
/>
```

### Global keyboard trigger

```tsx
const [open, setOpen] = useState(false);

useEffect(() => {
  const handler = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setOpen(true);
    }
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}, []);

<CommandPalette open={open} onClose={() => setOpen(false)} commands={commands} />
```

키보드 트리거는 사용자가 직접 등록합니다. 컴포넌트는 ⌘K 자체를 가로채지 않습니다.

### Empty state

```tsx
<CommandPalette
  open={open}
  onClose={close}
  commands={commands}
  emptyMessage={<Text muted>일치하는 명령이 없습니다.</Text>}
/>
```

---

## Composition rules

- **Portal 렌더** — `document.body` 에 portal 로 붙습니다.
- **Raw HTML 금지** — 내부는 Box · SearchInput · Kbd 합성. 항목 버튼도 `Box as="button"` 으로 렌더합니다.
- **AppFrame 과 독립** — 어느 Template 안에서도 같은 방식으로 마운트됩니다. [`AppFrame`](../templates/app-frame.md) 가 chrome 으로 합성하지 않습니다 (앱 단 mount).

---

## Accessibility

- `role="dialog"` + `aria-modal="true"` + `aria-label`. 시각 title 이 없으므로 `label` prop 이 sole accessible name.
- Focus — 열릴 때 SearchInput 으로 포커스 이동 (`autoFocus`). 닫힐 때 원래 트리거로 복귀.
- 키보드 — ArrowUp/Down 으로 active 항목 이동, Enter 실행, Esc 닫기. 마우스 hover 도 active 를 동기화합니다.
- 항목 실행 후 자동으로 `onClose` 호출 — 사용자는 별도 처리 불필요.

---

## Related

- [`Modal`](./modal.md) — 중앙 dialog (CommandPalette 도 dialog 의 일종)
- [`Menu`](../molecules/menu.md) — 정적 액션 리스트
- [`Dropdown`](../molecules/dropdown.md) — anchored 액션 메뉴
- [`SearchInput`](../molecules/search-input.md) — 내부에서 사용

## See also

- [Layout foundation — z-tier](../../foundations/layout.md) — modal tier
- [Interaction foundation](../../foundations/interaction.md) — focus · 키보드 nav
- [`Kbd`](../atoms/kbd.md) — shortcut 표시에 사용
