---
title: FileUpload
section: Component Library / Molecules
layer: molecule
category: form
status: stable
---

# FileUpload

Controlled dropzone. 클릭 또는 drag-and-drop 으로 파일을 추가하고, 추가된 파일 목록을 카드 행으로 보여준다. **파일 *상태* 는 소비자가 소유**한다 (`files` / `onFilesChange`). 업로드 진행률 · 서버 응답 매핑 같은 도메인 책임은 시스템이 갖지 않는다.

```tsx
import { FileUpload } from "@studio-baeks/studio-ui";

const [files, setFiles] = useState<File[]>([]);

<FileUpload
  label="첨부파일"
  files={files}
  onFilesChange={setFiles}
  accept="image/*"
  multiple
/>;
```

---

## When to use

- **사용자가 파일을 직접 첨부해야 하는 폼** — 프로필 이미지, 첨부 문서, 데이터 임포트.
- 단일 파일 (`multiple=false`) / 여러 파일 (`multiple=true`) 둘 다.
- 파일별로 진행률 · 상태 같은 부가 표시를 *소비자가 직접 그리고 싶을* 때 (`renderTrailing` 슬롯).

## When not to use

- **외부 URL 입력** 만으로 충분하면 [`TextField`](./text-field.md) (`type="url"`).
- **이미지 갤러리 선택** 같은 *기존 자산 고르기* 라면 별도 picker 패턴 (Components 레이어).
- 업로드 큐 / 일괄 상태 관리가 필요한 복잡한 케이스는 FileUpload 위에 *소비자가 직접* 큐 UI 를 합성한다 — FileUpload 자체는 단일 dropzone + 리스트.

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `files` | `ReadonlyArray<File>` | — | controlled 파일 리스트 (소비자 소유) |
| `onFilesChange` | `(files: File[]) => void` | — | 추가 · 제거 시 호출 |
| `accept` | `string` | — | 네이티브 input `accept` (MIME 또는 확장자, e.g. `"image/*"`, `".pdf"`) |
| `multiple` | `boolean` | `false` | 다중 선택 허용 |
| `disabled` | `boolean` | `false` | 비활성 |
| `label` | `ReactNode` | — | 상단 라벨 (`Label` atom 으로 렌더) |
| `helper` | `ReactNode` | — | 하단 헬퍼 (`HelperText` atom) |
| `status` | `"default" \| "error" \| "warning" \| "success" \| "info"` | `"default"` | helper 톤 |
| `title` | `ReactNode` | `"파일을 끌어다 놓거나 클릭"` | dropzone 안 안내 문구 |
| `hint` | `ReactNode` | — | dropzone 안 보조 캡션 |
| `renderTrailing` | `(file: File, index: number) => ReactNode` | — | 각 파일 행 우측 슬롯 (진행률 · 상태 등) |
| `id` | `string` | auto (`useId`) | 내부 file input id |
| `className` | `string` | — | wrapper Stack 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (wrapper Stack 에 적용) 를 forward.

---

## Examples

### Single file

```tsx
const [files, setFiles] = useState<File[]>([]);

<FileUpload
  label="프로필 이미지"
  files={files}
  onFilesChange={setFiles}
  accept="image/*"
/>;
```

### Multiple + hint

```tsx
<FileUpload
  label="첨부파일"
  files={files}
  onFilesChange={setFiles}
  multiple
  accept=".pdf,.docx"
  hint="PDF 또는 DOCX, 파일당 최대 10MB"
/>
```

### 진행률 표시 (renderTrailing)

```tsx
<FileUpload
  files={files}
  onFilesChange={setFiles}
  multiple
  renderTrailing={(file) => {
    const progress = progressMap[file.name] ?? 0;
    return <ProgressRing value={progress} size="sm" />;
  }}
/>
```

진행률 · 상태 표시는 소비자 책임. `renderTrailing` 슬롯에 자유롭게 그린다.

### Error status

```tsx
<FileUpload
  label="이력서"
  files={files}
  onFilesChange={setFiles}
  status="error"
  helper="파일 형식이 올바르지 않습니다"
/>
```

### Disabled

```tsx
<FileUpload files={files} onFilesChange={setFiles} disabled />
```

---

## Composition rules

- **Controlled only** — `files` 와 `onFilesChange` 는 필수. 컴포넌트 내부에서 파일 상태를 가지지 않는다.
- **Raw HTML 부분 허용** — 숨김 `<input type="file">` 은 자기 단위 입력 자리라 1 회 허용 (Checkbox · Field atom 과 같은 정당). dropzone 은 `Box as="button"` 으로 primitive 합성.
- **Atom 합성** — 라벨 `Label`, 헬퍼 `HelperText`, 파일 아이콘 `Icon`, 제거 버튼 `IconButton`.
- **multiple=false 의 누적 차단** — single 모드면 새 파일이 기존 파일을 *대체* (배열 슬라이스 0..1).

---

## Accessibility

- dropzone 은 `Box as="button"` — 네이티브 키보드 포커스 + Enter/Space 활성화.
- `aria-label` 자동 부여 (title 이 string 이면 그 값, 아니면 `"파일 업로드"`).
- 각 파일의 제거 버튼은 `aria-label="${파일명} 제거"` 자동.
- Label htmlFor ↔ 내부 input id 자동 연결.

---

## Related

- [`TextField`](./text-field.md) — 일반 입력
- [`SearchInput`](./search-input.md) — 검색 입력

## See also

- [Shape foundation](../../foundations/shape.md) — padding · radius
- [Color foundation](../../foundations/color.md) — status × variant
- [Interaction foundation](../../foundations/interaction.md) — focus · disabled · drag state
- [`Label` atom](../atoms.md) · [`HelperText` atom](../atoms.md) · [`Icon` atom](../atoms.md) · [`IconButton` atom](../atoms/icon-button.md)
