---
title: Do / Don't
section: Get Started
status: draft
---

# Do / Don't

시스템을 올바르게 쓰는 규범을 한자리에 모은다. 각 항목은 짧은 Do 와 Don't 한 쌍이다. 왜 그런지는 [Philosophy](../overview/philosophy.md) 와 [Theory](../overview/theory.md) 에 있고, 기여자 규약은 Developer Docs 가 다룬다.

## Color

- **Do** — 의미 prop 으로 색을 정한다. `<Button color="primary" variant="solid" status="error">`.
- **Don't** — raw hex · `var(--…)` literal · inline style 로 색을 직접 주입한다.
- **Do** — status 를 의미로 쓴다 (`status="error"`).
- **Don't** — 빨강을 표현하려고 `color="rust"` 로 status 를 흉내 낸다. `color` 와 `status` 는 직교다.

## Size and shape

- **Do** — `size` 한 prop 으로 형태를 맡긴다. 정밀 조정이 필요하면 `padding · radius · gap` override 한 속성만.
- **Don't** — 임의 px padding 이나 margin 을 박는다. 시스템에 `margin` prop 은 없다 — 간격은 부모 `gap` 또는 자기 `padding`.
- **Do** — 한 화면에서 같은 종류 컴포넌트는 같은 size 로 둔다.
- **Don't** — 위계적 의도 없이 size 를 섞는다 (Button 들이 md·lg·sm 제각각).

## Layers

- **Do** — Molecule 이상은 Primitive·Atom 합성으로만 만든다.
- **Don't** — Molecule 이상에서 `div · span · p · button · input` 을 직접 렌더한다. raw HTML 은 Primitive(자유) 와 Atom(root 1 회)만.
- **Do** — clickable 은 `as="button"` / `as="a"`.
- **Don't** — `<Box onClick>` 으로 클릭을 단다 (키보드 사용자가 접근 불가).

## Accessibility

- **Do** — 색에 텍스트나 아이콘을 함께 둔다 (`status="error"` + 메시지).
- **Don't** — 색만으로 의미를 전달한다.
- **Do** — 의미가 필요한 컨테이너는 `as="section"` · `as="main"` 등으로 준다.
- 자세한 접근성 규범은 [Foundations / Accessibility](../foundations/accessibility.md).

## Extending

- **Do** — 시스템으로 표현이 안 되면 layer 또는 토큰을 확장한다.
- **Don't** — 로컬 스타일이나 임시방편으로 우회한다 (절대 규칙 4).

## Next

- 근거 → [Philosophy](../overview/philosophy.md) · [Theory](../overview/theory.md)
- 접근성 → [Foundations / Accessibility](../foundations/accessibility.md)
