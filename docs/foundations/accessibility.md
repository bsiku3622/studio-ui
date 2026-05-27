---
title: Accessibility
section: Foundations
status: draft
---

# Accessibility

접근성은 시스템 차원의 약속이다. 5 시스템 (Color · Shape · Motion · Interaction · Layout) 이 각자의 자리에서 접근성을 책임진다. 시스템 prop 으로 합성된 화면은 키보드 · screen reader · 색각 이상 · 모션 민감 사용자에게도 닿는다.

이 문서는 사용하는 사람 관점의 규범이다. 컴포넌트별 ARIA · 키보드 동작은 각 [Library](../library/overview.md) 페이지가 다룬다.

## Mental model

| 자리 | 시스템이 책임지는 것 | 사용자가 책임지는 것 |
|---|---|---|
| 키보드 도달 | 모든 인터랙티브 atom · molecule 의 focus 가능 | DOM 순서가 곧 논리 순서 |
| focus 신호 | 두께 · 위치 · 색 — Interaction + Shape | focus 끄지 않기 |
| 색 대비 | accent slot · semantic fg/bg 의 대비 | 색만으로 의미 전달하지 않기 |
| 모션 감도 | `prefers-reduced-motion` 전역 처리 | — |
| 의미 태그 | Primitive 의 `as` 어휘 | landmark 마크업 결정 |
| dialog 격리 | Modal · Drawer · CommandPalette 자동 | — |

## DOM 순서가 곧 논리 순서

DOM 순서가 키보드 focus 순서이자 screen reader 읽기 순서다. `flex-direction: row-reverse` · CSS Grid `order` · `grid-template-areas` 같은 시각적 역순은 시스템이 지원하지 않는다. 키보드 · screen reader 사용자와 시각 사용자의 경험이 어긋나기 때문이다.

순서를 바꿔야 하면 마크업 자체의 순서를 바꾼다. 시각적 역순으로 우회하지 않는다.

## as 로 의미를 준다

Primitive 5 (`Box · Stack · Inline · Grid · Text`) 는 의미 태그가 아니다. 의미가 필요하면 `as` 로 준다.

- 섹션 컨테이너 → `<Box as="section">`
- 본문 영역 → `<Box as="main">`
- 사이드바 → `<Box as="aside">`
- 헤더 · 푸터 → `<Box as="header">` · `<Box as="footer">`
- 페이지 nav → `<Box as="nav">`

`Text` 는 `as` 가 읽기 단위를 정한다.

- `<Text as="p">` — 블록 단락
- `<Text as="span">` — 인라인 (default)
- `<Text as="label" htmlFor="email">` — 폼 연결

clickable 한 요소는 반드시 `as="button"` 또는 `as="a"` 를 쓴다. `<Box onClick>` 만으로는 키보드 접근이 만들어지지 않는다.

## 색은 유일한 신호가 아니다

색만으로 의미를 전달하지 않는다. `status="error"` 는 항상 텍스트나 아이콘을 동반한다. AlertBanner 가 `StatusIcon` 을 자동으로 붙이는 이유도, Field 의 error 가 helper text 를 동반하는 이유도 같다.

색각 이상 사용자와 흑백 환경에서도 의미가 살아 있어야 한다. accent slot 의 OKLCH 곡선은 light · dark 모드 모두 WCAG AA 대비를 충족하도록 hand-tuned 되어 있다. 의미는 색과 함께 형태 · 아이콘 · 라벨이 함께 짊어진다.

## 키보드와 focus

모든 인터랙티브 컴포넌트는 키보드로 도달 · 조작된다. focus ring 은 시스템이 일관된 두께 (`focusRingWidth = 2px`) 와 위치 (inside vs outside) 로 제공한다. layout shift 가 0 이고, status 가 붙어도 색만 교체된다.

focus 를 `outline: none` 으로 끄지 않는다. 시스템이 제공하는 focus 가 시각적으로 어색하다면, 그건 컴포넌트의 자리 결정이 잘못된 것이다.

icon-only 버튼 (`IconButton`) 은 `aria-label` 로 이름을 준다. 시각적으로는 아이콘만 보이지만 screen reader 에는 이름이 읽혀야 한다.

```tsx
<IconButton aria-label="알림 열기">
  <Icon>…</Icon>
</IconButton>
```

## srOnly — 시각 없이 의미만

`Box · Text` 등이 받는 `srOnly` prop 은 시각적으로 0 을 점유하면서 a11y tree 에는 남는다. 시각적으로 자명한 자리에 screen reader 만 들을 라벨을 추가할 때 쓴다.

```tsx
<Text srOnly>현재 페이지: 대시보드</Text>
```

`display: none` 과 다르다. display none 은 a11y tree 에서도 사라진다. 둘은 의도가 다른 자리다.

## Dialog 격리

`Modal · Drawer · CommandPalette` 가 열리면 외부 트리는 `inert` 로 격리된다. focus 는 dialog 내부의 첫 focusable 로 이동하고, 닫히면 열린 자리로 돌아간다. nested dialog 도 스택으로 관리되어 ESC 한 번에 한 층씩 닫힌다.

사용자는 별도 ARIA 설정 없이 이 동작을 얻는다.

## Reduced motion

`prefers-reduced-motion: reduce` 는 시스템이 전역으로 처리한다. 모든 transition · animation duration 이 0 에 가깝게 줄어든다. 컴포넌트마다 다시 대응할 필요가 없다.

OS 설정 변경에 즉시 반응해야 해서 CSS 차원이 답이다. JS 분기로는 늦다.

## Next

- [Interaction](./interaction.md)
- [Color](./color.md)
- [Library](../library/overview.md)
