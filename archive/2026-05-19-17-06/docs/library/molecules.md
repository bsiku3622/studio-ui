---
title: Library — Molecules
section: Component Library
status: draft
---

# Library — Molecules

Primitive 와 Atom 의 조합 22 종. raw HTML 직접 렌더 금지.

## Categories

**Container & 통계 (5)** — `Card · StatCard · AlertBanner · EmptyState · Toast`
**Form 합성 (5)** — `TextField · RadioGroup · CheckboxGroup · SearchInput · FileUpload`
**Navigation (4)** — `Tabs · Breadcrumb · Pagination · Accordion`
**Overlay (6)** — `Popover · Tooltip · Menu · Dropdown · Select · MultiSelect`
**Date (2)** — `Calendar · DatePicker`

## Notable

- `TextField multiline` → `Textarea` 렌더. `CheckboxGroup` = `RadioGroup` 의 multi 짝 (options 데이터 기반).
- `FileUpload` — **controlled** dropzone. 파일 상태는 소비자 소유(`files`/`onFilesChange`) — 업로드·진행률은 도메인 책임이라 `renderTrailing` 슬롯으로 위임한다. 숨김 input 은 `Box as="input"`(Primitive 경유).
- `StatCard` — `padding` prop 노출(`Card` 미러, `ShapeSizes | "none"`, 기본 Card md). 밀도 높은 stat 그리드에서 `padding="sm"` 으로 조밀화.

## The six overlays

`Popover` backing 을 공유한다 — scroll-context portal · auto-flip · 2-pass measure. 쓰는 사람이 부딪히는 한계와 구현은 paired 로 [Developer Docs / Internal APIs](../overview/tour-guide.md) (overlay-positioning).

prop 은 [Playground](./playground.md) 에서 확인한다.

## Next

- [Components](./components.md)
