# 2026-05-14 — Popover: scroll lag 과 clip escape

이 글은 Popover 의 positioning 아키텍처 가 이번에 어떻게 바뀌었는가 와 그 결정이 가져오는 trade-off 를 정리한다. 같은 backing 을 쓰는 Select · MultiSelect · Dropdown · DatePicker · Tooltip 모두에 동시 영향.

> *동작과 한계의 user-facing 정리는 [Foundations → Overlay Positioning](../foundations/overlay-positioning.md). 이 글은 결정의 history (시도 → 롤백 → 최종).*

---

## 0. TL;DR

| 항목 | 이전 | 이후 |
|---|---|---|
| Portal target | `document.body` | **trigger 의 closest scroll parent** (overflow auto/scroll/overlay) |
| Position | `position: fixed` (viewport 기준) | `position: absolute` (scroll parent 기준) |
| Scroll handling | JS — `window` capture scroll listener → setState → render | **0 (없음)** — popup 이 scroll parent 의 content 안에 자리 잡아 compositor 가 native 이동 |
| Resize handling | window resize listener | 없음 (좌표가 scroll parent offset 기준이라 viewport 변화 무관) |
| 좌표 계산 | trigger viewport rect | trigger viewport rect → scroll parent 기준 offset 변환 (1 회, open 시점) |
| Auto-flip | 없음 (preferred side/align 그대로) | **side · align 둘 다 viewport collision 시 반대편 flip** (양쪽 다 부족이면 preferred 유지) |
| Outside-click | root + content 양쪽 체크 | 동일 (content 가 root DOM 밖이라) |

해결한 점:
- **Scroll lag** — 빠르게 스크롤할 때 popup 이 trigger 보다 100~200px 처지던 현상 (브라우저의 scroll event delivery 지연)
- **Clipping** — Card 등의 `overflow: hidden` 부모 안에서 popup 이 잘리던 현상
- **Auto-flip** (별도 추가) — viewport edge 부근의 trigger 에서 popup 이 잘리거나 시야 밖으로 나가던 현상. side · align 모두 collision-aware

새로 생긴 trade-off (= 4. 알려진 문제 항목):
- scroll parent 의 자기 overflow (예: `<main>` 의 `overflowX: hidden`) 에는 여전히 잘림
- scroll parent 에 `position: relative` 강제 부여 (static 일 때만, body 제외)
- 첫 마운트 2-pass 렌더 (size 측정용 hidden → 진짜 위치로 재렌더)

---

## 1. 시작 — 문제 두 개

### 1.1 Scroll lag

ComponentsPage 의 Select popup 을 열고 페이지를 스크롤하면 popup 이 trigger 와 분리 되는 현상. 영상 캡처상:

- 느린 마우스 휠도 처지고, 빠른 trackpad swipe 면 200px 까지 처짐
- 스크롤이 멈추면 popup 이 정좌표로 catchup
- "Apple-like easing" 같이 motion 이 trailing 하는 인상

원인 진단:
- 이전 코드는 `window.addEventListener("scroll", recompute, true)` 의 capture phase 로 nested scroll container 의 scroll 을 잡고, `setPos()` 로 React 재렌더 → popup 좌표 갱신.
- **브라우저 (특히 macOS Safari/Chrome) 가 scroll event 를 coalesce/지연 전달** 한다. content 는 compositor 가 즉시 시각 갱신했는데 JS handler 는 늦게 호출됨. React 의 setState batch + render scheduling 까지 더해지면 100~200ms 의 lag 누적.
- rAF 루프로 매 프레임 polling 해도 같은 문제 — getBoundingClientRect 는 JS 가 호출되는 시점의 값 이라, JS 호출이 늦으면 좌표도 늦음.

### 1.2 Clipping

popup 이 부모의 `overflow: hidden` 에 잘리는 현상. ComponentsPage 의 `Section` 이 children 을 `<Card>` 로 감싸고, Card 의 default 가 `clip={true}` (Box 의 `overflow: hidden`). popup 이 Card 의 모서리에서 잘림.

CSS 만으로 한 자식이 부모의 overflow 를 opt-out 하는 방법은 없다 — `position: fixed` 가 통과하긴 하지만 viewport 좌표라 scroll lag 재발. **DOM 위치 자체를 부모 밖으로 옮기는 것 (portal)** 만이 유일한 escape 방법.

---

## 2. 시도와 롤백

이번 iteration 에서 작은 fix 부터 아키텍처 전환 까지 단계적으로 진행. 각각 트레이드오프가 다름.

### 시도 A. rAF + 직접 DOM mutation (React 우회)

- `setState(pos)` 대신 `requestAnimationFrame` 안에서 `content.style.top/left` 직접 mutation.
- **결과**: lag 완화 안 됨 (브라우저 scroll event delivery 의 문제라 JS 가 아무리 빨라도 의미 없음).

### 시도 B. rAF 루프 + scroll event 의존 제거

- popup 열린 동안 `requestAnimationFrame` 루프 계속 돌리며 매 프레임 `getBoundingClientRect` 재측정.
- **결과**: 여전히 같은 문제 — scroll event 가 안 와도 매 프레임 trigger 의 viewport 좌표 자체가 늦게 갱신됨.

### 시도 C. inline + absolute (popup 이 popoverRoot 의 자식)

- portal 자체를 빼고 popup 을 popoverRoot 의 자식으로 inline 렌더. `position: absolute`, root 의 offsetSize 기준 좌표.
- **결과**: scroll lag **완전 해결** (compositor 가 native 이동). 다만 clipping 발생 — Card 의 `overflow: hidden` 안에 갇힘.

### 최종 D. portal to scroll parent + absolute (현재 방식)

- popup 을 trigger 의 closest scroll parent (overflow auto/scroll/overlay 인 ancestor) 로 portal.
- `position: absolute`, scroll parent 기준 좌표 (viewport delta + scrollParent.scrollTop/Left).
- **결과**: scroll lag 0 (popup 이 scroll parent 의 scrollable content 안에 자리 잡아 native 이동) + clip escape (Card 의 자식이 아니라 main 의 자식).

---

## 3. 무엇이 바뀌었나 — 코드 변경

### `workspace/packages/web/src/molecules/Popover.tsx`

상단 정책 코멘트 (line 1-18) 가 새 아키텍처를 반영하여 재작성됨.

#### 새로 추가된 함수: `findScrollParent`

```ts
const findScrollParent = (el: HTMLElement): HTMLElement => {
  let cur: HTMLElement | null = el.parentElement;
  while (cur) {
    const cs = getComputedStyle(cur);
    const overflow = `${cs.overflow}${cs.overflowY}${cs.overflowX}`;
    if (/(auto|scroll|overlay)/.test(overflow)) return cur;
    cur = cur.parentElement;
  }
  return document.body;
};
```

trigger 부터 DOM 위로 올라가며 overflow auto/scroll/overlay 인 첫 ancestor 를 반환. 없으면 `document.body` 가 fallback (body 자체가 scroll 인 단순 페이지).

#### `computePosition` — viewport → scroll parent 기준으로 변환

```ts
const relTop = tr.top - sr.top + scrollParent.scrollTop;
const relLeft = tr.left - sr.left + scrollParent.scrollLeft;
```

trigger 의 viewport 좌표를 scroll parent 기준의 absolute 좌표로 변환. side/align 별 분기는 기존과 동일하되 모든 좌표가 `relTop/relLeft` 기준.

#### `PopoverContent` — 2-pass 렌더

1. **첫 렌더 (scroll parent 아직 모름)** — 임시로 `document.body` 에 hidden 으로 portal. ref 를 통해 content 의 size 측정 가능한 상태 확보.
2. **`updatePos`** — `findScrollParent` 호출 + 좌표 계산 + `setScrollParent` + `setPos`.
3. **두 번째 렌더** — 진짜 scroll parent 로 portal 재이동 + 정좌표 + visible.

#### `scroll parent` 의 `position: relative` 강제

```ts
if (sp !== document.body && getComputedStyle(sp).position === "static") {
  sp.style.position = "relative";
}
```

absolute 좌표는 positioned ancestor 기준이라, scroll parent 가 static 이면 좌표가 의도와 어긋남. body 는 static 이라도 좌표 0,0 = viewport 0,0 이라 문제 없으므로 제외. 나머지는 inline style 로 `relative` 부여.

#### Outside-click

content 가 root 의 DOM 밖 (portal) 이라 root + content 양쪽 체크. inline 렌더하던 시도 C 에서 root 한 번 체크로 단순화했던 것을 되돌림.

---

## 4. 알려진 문제

이 결정으로 새로 생긴 trade-off 들. 발견 시 즉시 롤백 또는 별도 fix 검토.

### 4.1 Scroll parent 자체의 overflow 에는 여전히 잘림 (auto-flip 으로 거의 해소)

scroll parent 가 `<main>` (AppShell) 인 경우, main 의 `overflowX: hidden` 은 그대로. popup 이 main 의 좌/우 edge 를 넘으면 잘림.

이 자리는 **auto-flip 추가 (2026-05-14)** 로 실 발생 빈도가 거의 0 으로 떨어짐. `computePosition` 안의 `resolveSide` / `resolveAlign` 이 preferred `side`/`align` 이 viewport 에서 잘리는 경우 반대편으로 자동 flip — 예 : 우측 edge 의 trigger 가 `side: "right"` 면 `left` 로, 하단 trigger 의 `side: "bottom"` 이면 `top` 으로. 양쪽 다 부족이면 preferred 유지 (그 자리에서 그나마 보이게).

남는 residual :

- **popup 폭 자체가 scroll parent 의 가용 폭보다 넓은 경우** — flip 으로 풀 수 없는 사이즈 문제. Tooltip 의 매우 긴 텍스트가 좁은 container 안에 있는 드문 케이스.
- **trigger 가 scroll parent 의 edge 에 정확히 붙은 경우** — flip 한 반대편도 부족이라 preferred 유지 → 잘림. 이 경우 trigger 자리를 디자인으로 조정해야 함.

### 4.2 Scroll parent 에 `position: relative` side-effect 부여

호스트 앱이 `<main>` 또는 어떤 scroll container 의 position 을 명시적으로 static 으로 둔 경우, Popover 가 처음 열릴 때 그 결정을 덮어씀.

- **layout 영향**: `position: relative` 자체는 offset 0,0 — 다른 element 의 위치 안 바꿈.
- **잠재적 영향**: 호스트 앱의 absolute 좌표 자식이 scroll parent 기준 으로 갑자기 좌표가 변경됨. 드물지만 가능.
- **현재 상태**: Studio UI 의 AppShell main 은 default 가 static 이지만 다른 absolute 자식이 거의 없어 실질 영향 없음.

### 4.3 Nested scroll parent

trigger 가 두 단계 이상의 nested scroll container 안에 있는 경우 (예: main 안의 sidebar 안의 list). 현재는 가장 가까운 scroll parent 하나만 잡음. 그 scroll parent 가 바깥 scroll parent 안에서 스크롤 되면 어떻게 되는가?

- popup 은 가장 안쪽 scroll parent 의 자식.
- 안쪽 container 가 스크롤 → popup 이 trigger 와 함께 자연 이동 (의도대로 OK).
- 바깥 container 가 스크롤 → 안쪽 container 전체 (popup 포함) 가 함께 이동 (역시 OK).
- **결론**: 의도대로 작동. 다만 검증되지 않음 — 실제 nested scroll 환경에서 확인 필요.

### 4.4 첫 마운트 시 2-pass 렌더

- 첫 렌더: body 로 portal, hidden.
- useLayoutEffect: scroll parent 결정 + 좌표 계산.
- 두 번째 렌더: scroll parent 로 portal 재이동.

DOM 차원에서 popup 이 한 번 body 에 mount 됐다가 곧바로 scroll parent 로 이동. React 의 createPortal target 변경 시 DOM 노드 자체는 재마운트됨 (브라우저가 이전 위치에서 제거 + 새 위치에 삽입). 비용은 한 번만 (open 시점) 이라 무시할 수준.

- **잠재적 영향**: animation `keyframes` 가 `fadeIn` 으로 정의돼 있는데, 두 번 mount 되면 애니메이션이 두 번 발화 될 가능성. 시각적으로는 거의 안 보이지만 (첫 mount 는 hidden) 확인 필요.

### 4.5 Scroll parent 에 `transform` 이 있는 경우

이건 현재 문제 아님. position:absolute 는 transform ancestor 영향 안 받음 (transform 은 fixed 만 영향). 다만 언급 — 향후 portal 전략 바꿀 때 의식.

### 4.6 SSR

`document.body` 참조가 SSR 환경에서 안전한지 — `typeof document === "undefined"` guard 있음. 그러나 useLayoutEffect 는 SSR 시 warning. 첫 렌더가 body portal 로 시작하므로 hydration 단계에서 mismatch 가능. 데모는 SPA 라 영향 없지만 SSR 환경은 미검증.

### 4.7 호스트 앱이 popup 을 별도의 scroll container 밖 으로 빼고 싶을 때

현재는 가장 가까운 scroll parent 로 portal 함. 호스트가 전체 viewport 에 popup 띄우고 싶은 경우 (예: Modal 안 trigger 의 popup 을 Modal 밖에) 는 현재 불가능. 필요 시 prop 추가 (`escapeTo?: "scrollParent" | "viewport"`) 검토.

---

## 5. 롤백 방법

현재 방식이 어떤 문제를 일으키면 시도 C (inline + absolute, clipping 감수) 또는 시도 A 이전 (portal + fixed, scroll lag 감수) 으로 되돌릴 수 있다.

- **시도 C 로 (scroll lag 0, Card 잘림 감수)**: `Popover.tsx` 의 `findScrollParent` · 2-pass 렌더 · scroll parent state 제거. content 를 popoverRoot 의 자식으로 inline 렌더. computePosition 을 root.offsetSize 기준으로 환원.
- **이전 portal+fixed 로 (clip escape, scroll lag 감수)**: git 으로 `Popover.tsx` 전체 revert. `createPortal(document.body)` + `position: fixed` + window scroll capture listener 로 복원.

---

## 6. 사용처 영향

같은 Popover 를 backing 으로 쓰는 컴포넌트 — 모두 이번 변경에 따라옴.

- `Select`, `MultiSelect`, `Dropdown`, `DatePicker`, `Tooltip`

별도 portal 을 쓰는 컴포넌트 (이번 변경 무관) — `Modal`, `Drawer`, `CommandPalette`, `ToastProvider`. 각자 자기 portal 구현.

---

## 7. 검증

dev 서버 (`pnpm dev` from `workspace/`) 에서 다음 확인:

- `/components` — Select / MultiSelect / DatePicker / Dropdown 의 popup 이 Card 의 모서리를 escape 하는가, 그리고 빠른 trackpad 스크롤에도 처짐 없이 따라오는가.
- Tooltip 위치 — 일반 페이지에서 정확한가.
- `<main>` 외 다른 scroll container 가 있는 페이지가 있다면 거기서도 확인.

문제 발견 시 위 4번 항목 참조하여 원인 분류 → 5번의 롤백 방법 또는 별도 fix.
