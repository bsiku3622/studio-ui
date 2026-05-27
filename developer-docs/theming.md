---
title: Theming
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/guides/theming.md
  - archive/2026-05-19-01-49/docs/reference/spec.md
tag: paired
---

# Theming (Mechanism)

Provider 가 테마를 어떻게 적용하는지의 메커니즘이다. 다크/primary/status 를 *쓰는 법*은 [Foundations / Theming](../docs/foundations/theming.md) 이 맡는다.

## var alias mechanism

Provider 는 새 값을 만들지 않는다. globals.css 에 이미 깔린 var 의 포인터를 재지정하거나 `<html>` attribute 를 토글할 뿐이다.

| prop | 효과 | 위치 |
|---|---|---|
| `isDark` | `[data-theme=dark]` attribute | `<html>` |
| `primaryColor` | `--studio-ui-accent-primary-{slot}` 6 var + `--studio-ui-system-border-focus` 재지정 | `<html>` inline style |
| `statusColors` | `--studio-ui-status-{status}-{slot}` 부분 override | `<html>` inline style |

```tsx
for (const slot of ACCENT_SLOTS) {
  root.style.setProperty(
    pathToCssVar(["accent","primary",slot]),
    `var(${pathToCssVar(["accent", primaryColor, slot])})`,
  );
}
```

하드코딩된 var 이름이 없다 — path 배열로 derive 한다. namespace·slot 이 바뀌어도 한 곳만 갱신한다. `primary` default 는 `terracotta` 이며 globals.css 에 깔려 있어 Provider 없이도 작동한다.

## Why border-focus is re-declared

`:root` 에 emit 된 `--studio-ui-system-border-focus: var(--studio-ui-accent-primary-500)` 은 root 에서 한 번만 resolve 된다. 자식의 `.studio-ui-status-*:focus-visible` 안에서 이 var 를 다시 declare 하면 focus 시점 element 에서 own resolution 이 일어나 status 색이 작동한다. Provider 가 `documentElement` 에 `--studio-ui-system-border-focus` 를 함께 재선언해 declaring element 에서 eager resolve 를 보장한다 — 자식 override 가 일관되게 작동한다.

## statusColors override

swap 모델은 폐기됐다. status 가 자기 var(`--studio-ui-status-{status}-{slot}`)를 가지므로, Provider 가 그 var alias 만 바꾸면 모든 사용처(AlertBanner·StatusIcon·Field error·focus ring)가 일관 반응한다. 이전엔 `StatusColorMap` 으로 color 자체를 swap 해 `--studio-ui-accent-rust-*` 를 부르는 바람에 override 가 무력화되는 모순이 있었다.

## Adding a new accent slot

새 slot 이 필요하면 `accent-slots.ts` 의 per-color LC 테이블에 칸을 추가하고(dark 는 도출 식 ratio 추가), `ACCENT_SLOTS` 배열을 확장한다. theme.css.ts Pass 2 가 자동 emit 하고 Provider 의 alias 루프가 자동으로 새 slot 을 포함한다. 단일 generator 가 아니라 색별 hand-tune 이라 perceptual 균질성을 직접 맞춘다.

## Out of scope by design

폰트 패밀리 교체·accent 색 추가·토큰 직접 override 는 시스템 차원에서 막혀 있다. 이런 요구는 토큰/layer 확장(기여)으로 다룬다 → [Contributing](./contributing.md).

## Next

- [Runtime](./runtime.md)
