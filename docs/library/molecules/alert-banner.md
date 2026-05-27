---
title: AlertBanner
section: Component Library / Molecules
layer: molecule
category: container
status: stable
---

# AlertBanner

페이지 안에 박혀있는 알림 배너. status tonal 면 + `StatusIcon` + title/body/action 구조. *지속적으로 보이는* 메시지를 위한 in-page 알림.

```tsx
import { AlertBanner, Button } from "@studio-baeks/studio-ui";

<AlertBanner
  status="warning"
  title="결제 정보가 곧 만료됩니다"
  action={<Button size="sm" variant="tonal">갱신</Button>}
>
  7일 안에 결제 수단을 업데이트해주세요.
</AlertBanner>
```

---

## When to use

- **페이지 안에 계속 떠 있어야 하는 알림** — 결제 만료, 시스템 점검, 검토 대기 같은 *상태 표시*.
- 사용자가 닫지 않아도 *그 화면에 있는 동안* 보여야 하는 메시지.
- title + 본문 + 선택적 action 의 구조가 박혀있을 때.

## When not to use

- **타이밍 알림** (저장 완료, 에러 발생 등 일시적 피드백) 은 [`Toast`](./toast.md). 자동 dismiss + 떠 있는 면.
- **여러 알림을 큐로 누적** 한다면 Components 레이어의 `NotificationCenter`.
- 단순 *문구 라벨* 이라면 [`Tag`](../atoms/tag.md) 또는 [`Badge`](../atoms/badge.md).
- **빈 리스트 자리** 라면 [`EmptyState`](./empty-state.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"error" \| "warning" \| "success" \| "info"` | `"info"` | 톤 + StatusIcon 선택. `default` 는 alert 에 의미가 없어 제외 |
| `title` | `ReactNode` | — | 굵은 제목 한 줄 |
| `children` | `ReactNode` | — | 본문. caption variant + muted 색 (가독성 우선) |
| `action` | `ReactNode` | — | 오른쪽 끝 액션 자리. 보통 `Button size="sm"` |
| `className` | `string` | — | wrapper 추가 클래스 |
| `style` | `CSSProperties` | — | wrapper inline style |

추가로 모든 `LayoutableProps` (`width · grow · selfAlign · colSpan` 등) 를 forward.

색 결정 — *tonal 면* 은 status 의 분위기, *title* 은 tonal foreground (status 강조), *body* 는 muted fg (status 색 따라가지 않음 — 본문은 가독성이 우선).

---

## Examples

### Status 별

```tsx
<AlertBanner status="info" title="알림">새 기능이 추가됐어요.</AlertBanner>
<AlertBanner status="success" title="저장 완료">변경사항이 반영됐습니다.</AlertBanner>
<AlertBanner status="warning" title="만료 임박">결제 정보를 확인하세요.</AlertBanner>
<AlertBanner status="error" title="실패">업로드 중 오류가 발생했습니다.</AlertBanner>
```

### Title only

```tsx
<AlertBanner status="success" title="저장됐습니다" />
```

### With action

```tsx
<AlertBanner
  status="warning"
  title="검토 대기"
  action={<Button size="sm" variant="tonal">검토하기</Button>}
>
  3개의 항목이 검토를 기다리고 있어요.
</AlertBanner>
```

### Layout

```tsx
<AlertBanner status="info" title="안내" width="full">
  본문
</AlertBanner>
```

---

## Composition rules

- **Raw HTML 금지** — wrapper 는 `Inline`, 본문은 `Stack` + `Text`, 아이콘은 `StatusIcon` (atom). raw `<div>` · `<p>` 직접 사용 없음.
- **status 가 색의 정본** — `color` prop 노출 없음. status 한 축이 모든 시각 결정을 묶는다.
- **action 슬롯은 shrink:false** — 본문이 길어져도 액션 버튼이 줄어들지 않게 wrapper Box 가 보장.

---

## Accessibility

- wrapper 에 `role="alert"` 가 자동 부여 — 스크린리더가 즉시 읽는다.
- StatusIcon 은 시각만 보조하므로 의미는 `title` + 본문 텍스트가 담당.
- 사용자가 닫을 수 있어야 하는 경우라면 `action` 슬롯에 close `IconButton` 을 직접 넣고 상태는 소비자가 관리한다 — AlertBanner 자체는 dismiss 상태를 가지지 않는다.

---

## Related

- [`Toast`](./toast.md) — 자동 dismiss 되는 떠 있는 알림
- [`EmptyState`](./empty-state.md) — 빈 리스트 placeholder
- [`StatusIcon`](../atoms.md) — 내부에서 사용하는 atom

## See also

- [Color foundation](../../foundations/color.md) — status × variant 결정
- [Color tokens](../../tokens/color.md) — status 톤 정본
- [`Text` primitive](../primitives.md#text) — title/body variant
