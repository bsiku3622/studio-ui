---
title: Spacer
section: Component Library / Atoms
layer: atom
category: utility
status: stable
---

# Spacer

flex 컨테이너의 빈 공간을 차지하는 atom. 시스템에 margin prop 이 없으므로 "오른쪽으로 밀기" 같은 *비대칭 push* 를 표현한다. 내부적으로 `grow=true` 인 빈 Box.

```tsx
import { Spacer } from "@studio-baeks/studio-ui";

<Inline gap="sm" align="center">
  <Text>Title</Text>
  <Spacer />
  <Button>Action</Button>
</Inline>
```

---

## When to use

- `Inline` · `Stack` 안에서 한 자식을 *반대편 끝으로 밀고* 싶을 때 (toolbar · header · footer 패턴).
- 균등 분포가 아닌 *비대칭* push.

## When not to use

- 모든 자식을 균등 간격으로 띄우려면 그냥 Stack/Inline 의 `gap` 을 쓴다. Spacer 는 *명시적인 grow* 가 필요할 때만.
- 정해진 크기의 공간이면 `<Box width="sm" />` 같은 명시적 크기.
- 시각 구분선이면 [`Divider`](./divider.md).

---

## Props

`Box` 의 모든 prop 을 받는다 (단 `children` · `color` · `variant` · `status` 제외).

| Prop | Type | Default | Description |
|---|---|---|---|
| `grow` | `boolean` | `true` | flex-grow. 외부에서 false 로 override 가능 |

추가로 [`LayoutableProps`](../../foundations/layout.md) 전체.

---

## Examples

### Push to right

```tsx
<Inline gap="sm" align="center">
  <Text>Library</Text>
  <Spacer />
  <Button>New</Button>
</Inline>
```

### Multiple groups

```tsx
<Inline gap="sm" align="center">
  <Logo />
  <Spacer />
  <NavLinks />
  <Spacer />
  <AccountMenu />
</Inline>
```

여러 Spacer 는 각각 grow 비율이 같으므로 그룹을 균등 분배한다.

---

## Composition rules

- 내부는 `Box` 합성 — raw HTML 직접 렌더 없음.
- `color · variant · status` 는 의미가 없어 막혀 있음.

---

## Related

- [`Divider`](./divider.md) — 시각 구분선

## See also

- [Layout foundation](../../foundations/layout.md) — `grow` · margin 부재 정책
