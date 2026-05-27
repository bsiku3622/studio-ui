# Tests Plans

Studio UI 의 *컴포넌트 단위 테스트* 자리를 추적한다. 이미 채워진 *resolver / token 단위 테스트* 와 짝을 이룬다.

배포 직전이 아니라 *시스템이 변하는 동안* 회귀를 잡는 자리. 그 전까지는 demo 앱의 시각 검증 + TypeScript strict 가 안전망의 주력.

---

## 현재 상태 (2026-05-14)

### 채워진 자리 — resolver / token 단위 테스트

| 파일 | tests |
|---|---|
| `packages/web/src/resolvers/flex.test.ts` | 17 |
| `packages/web/src/resolvers/grid.test.ts` | 16 |
| `packages/web/src/resolvers/layout.test.ts` | 24 |
| `packages/web/src/resolvers/shape.test.ts` | 6 |
| `packages/web/src/resolvers/text.test.ts` | 2 |
| `packages/web/src/tokens/breakpoints.test.ts` | 13 |
| **합계** | **78** |

resolver 는 props → className/style 의 *순수 함수*. 컴포넌트 자체가 *그 className 을 DOM 에 붙이는지, 인터랙션이 작동하는지* 는 별도 자리.

### 비어있는 자리 — 컴포넌트 단위 테스트

다음 65 컴포넌트 모두 단위 테스트 0 :

- Primitives 6 — `Box · Stack · Inline · Grid · Text · Heading`
- Atoms 26 — interactive (6) · form (6) · marker (13) · utility (1)
- Molecules 20 — container/stat (5) · form (3) · navigation (4) · overlay (6) · date (2)
- Components 14 — overlay (4) · layout chrome (4) · data (3) · form/code (3)
- Templates 5 — `AppShell · Section · DashboardLayout · DocsLayout · AuthLayout`

---

## 무엇을 검증할 것인가 — 4 갈래

각 컴포넌트마다 *어디까지* 검증할지가 결정 지점. 갈래 1-2 는 모든 컴포넌트에, 갈래 3-4 는 stateful/복잡한 자리에만.

| 갈래 | 무엇 | 비용 | 가치 |
|---|---|---|---|
| **1. Render smoke** | `render(<Component />)` 가 throw 안 함, 기대 root tag 가 DOM 에 있음 | 매우 낮음 | 회귀 baseline |
| **2. Props → DOM** | `color="terracotta"` → expected `data-*` / className. `disabled` → `disabled` 속성 | 낮음 | resolver-컴포넌트 bridge |
| **3. A11y** | `<Button>` 이 `role="button"`, `<Field error="...">` 가 `aria-invalid` + `aria-describedby` link, label↔input id 연결 | 중간 | sighted test 가 못 잡는 자리 |
| **4. Interaction** | click/keyboard/focus 흐름. ESC → 닫힘, arrow keys → focus 이동, controlled/uncontrolled 분기 | 높음 | 가장 회귀 잘 일어나는 자리 |

**무엇을 안 할 것인가**
- 시각 렌더링 (픽셀/CSS) — demo 앱 + 사람 눈의 자리
- CSS 토큰 값 — token 테스트의 자리
- 시스템 invariant (레이어 / 패키지 경계) — lint / TypeScript 의 자리

---

## Coverage 전략 — 옵션 C (Smoke 전체 + Deep 선택적)

세 옵션 검토 후 결정 :

- **옵션 A — Layer-by-layer** : Primitives → … → Templates. 구조와 일치하지만 첫 자리가 무거움
- **옵션 B — Risk-first** : Popover · Modal · Form · Select · DatePicker 부터. confidence unbalanced
- **옵션 C — Smoke 전체 + Deep 선택적** : 모든 컴포넌트에 갈래 1 baseline 먼저. 그다음 복잡 컴포넌트에 갈래 3-4 추가 ✅ 채택

이유 : 디자인 시스템 0.0.1 단계 — API 변동 중. *전체 회귀 baseline* 이 가장 가치.

---

## 작성 paging 계획

총 4 turn 예상.

| Turn | 내용 | 자리 |
|---|---|---|
| 1 | 스택 설치 + setup (`@testing-library/react` · `@testing-library/user-event` · `@testing-library/jest-dom` · `jsdom` environment + setupFile) + Primitives 6 render smoke + Box 핵심 prop forward 검증 | 6 |
| 2 | Atoms 26 smoke + interactive atoms 의 핵심 prop (color · variant · status · size · disabled) 검증 | 26 |
| 3 | Molecules 20 smoke + Components 14 smoke + Templates 5 smoke | 39 |
| 4 | Deep test — Popover · Modal · Drawer · Form · Select · Tabs · DatePicker (controlled 상태 · keyboard · outside-click · esc) | 7 |

**총 ~65 컴포넌트 + 7 deep test 자리**.

---

## 페이지 표준 구조 — `*.test.tsx`

각 컴포넌트 테스트 파일은 다음 구조를 따른다.

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ComponentName } from "./ComponentName";

describe("ComponentName", () => {
  it("renders without crashing", () => {
    render(<ComponentName />);
    expect(screen.getBy...).toBeInTheDocument();
  });

  // 갈래 2: props → DOM
  it("applies color/variant/status props", () => { ... });

  // 갈래 3: a11y
  it("has correct role and aria attributes", () => { ... });

  // 갈래 4: interaction (해당하는 자리만)
  it("invokes onChange on click", async () => { ... });
});
```

컴포넌트 옆에 둔다 (`ComponentName.tsx` 옆 `ComponentName.test.tsx`). vitest 의 default glob 이 잡음.

---

## 짝 자리

- `demos.md` · `docs-site.md` (이 디렉토리) — 시각 데모 · 문서 페이지의 *향후 채워질 자리*. 이 파일과 같은 패턴.
- 시각 검증 = demo 앱 (`apps/demo/`). 단위 테스트와 *겹치지 않는 다른 가치*. → [Foundations](../../foundations/) 의 *behavior vs appearance* 관점 참고.
- CI 통합 — [`docs/build/plans/`] 의 향후 자리 (GitHub Actions 가 단위 테스트 실행).

---

## publish 자리와의 관계

이 자리들이 모두 채워질 필요는 *없다*. `1.0.0` cut 의 조건은 *systemically coherent + documented enough to use without source-reading*. 단위 테스트는 *지속적 회귀 안전망* 이지 publish 게이트가 아님. 미작성 자리는 [`CHANGELOG.md`](../../../CHANGELOG.md) 의 *Known limitations* 자리로 정직하게 명시.
