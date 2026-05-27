# Contributing

이 문서는 Studio UI에 기여하는 절차를 다룬다. 컴포넌트 추가, 토큰 확장, 새 시스템 결정 같은 작업 시 따라야 할 단계와 검증 항목을 정리한다.

내부 설계 자체는 [Theory](./theory.md), 시스템별 결정은 [Systems](./systems/color.md), 구현 청사진은 [Spec](./reference/spec.md), 모든 수치는 [Values](./reference/values.md) 에 있다.

---

## 1. 시작 전 확인

기여를 시작하기 전에 다음 두 가지를 먼저 확인한다.

1. **이론과 충돌하는가** — [Theory](./theory.md) 의 5 시스템 분할, 6 레이어 계층, 5 절대 규칙 중 어느 하나라도 흔드는 변경인가? 그렇다면 PR 전에 issue로 합의를 먼저 만든다.
2. **이미 시스템 안에 답이 있는가** — 새 토큰이나 새 컴포넌트가 필요해 보일 때, 기존 토큰과 컴포넌트의 조합으로 해결되지 않는지 먼저 확인한다. 시스템의 가치는 선택지를 줄이는 것 에서 온다.

이 둘이 통과되면 다음 단계로 진행한다.

---

## 2. 변경 카테고리

기여는 다음 카테고리 중 하나에 속한다.

### Category A — 토큰 값의 미세 조정

예: 특정 slot의 OKLCH 값을 demo dashboard anchor 에 맞춰 정밀 보정. height md를 32px에서 다른 값으로 변경.

만지는 파일은 [Values](./reference/values.md) + 해당 시스템의 VALUES 파일 (`tokens/shapes-values.ts` 등) 이다. theme.css.ts는 자동으로 따라간다 (walker가 잡는다).

검증은 다음과 같다.

- snapshot test 갱신 — `pnpm test -- --update`
- 시각 회귀 확인 — demo 앱으로 확인
- demo dashboard 페이지의 anchor 가 흔들리지 않는지

### Category B — 새 토큰 추가

예: 새 surface level, 새 status, 새 atom intrinsic 값.

만지는 파일은 [Spec § 11](./reference/spec.md) 의 "확장 시 변경 지점" 표를 따른다. 카테고리에 따라 다르지만 대부분 다음 패턴이다.

1. VALUES 파일 (`tokens/*-values.ts`) 에 값 추가
2. 필요한 경우 타입 확장 (예: `SemanticColors` union에 추가)
3. theme.css.ts가 walker로 자동 emit
4. `tokens` 객체에 자동 노출 (buildVarTree로 derive)
5. snapshot test 갱신

[Values](./reference/values.md) 의 § 8 검증 체크를 통과해야 한다.

### Category C — 새 컴포넌트

예: Toggle atom, Tooltip molecule, Drawer component.

만지는 파일은 다음과 같다.

1. `packages/web/src/{layer}/{Name}.tsx` — React 컴포넌트
2. `packages/web/src/{layer}/{Name}.css.ts` — 정적 CSS (atom인 경우만)
3. `packages/web/src/{layer}/index.ts` — barrel export
4. `packages/web/src/index.ts` — public re-export
5. `app/src/pages/explorer/registry/...` — 새 컴포넌트의 Explorer registry entry
6. `docs/components/{layer}/{name}.md` — 사용자 docs (anatomy, props, examples, accessibility)
7. `docs/components/README.md` — 카탈로그 갱신

레이어 결정은 [Philosophy § Layer 계층](./philosophy.md) 을 따른다. 기준은 다음과 같다.

- raw HTML을 root에 한 번 쓰면 → Atom
- Primitive와 Atom 조합 → Molecule
- 복잡한 상태 (open/close, focus trap 등) 가 있으면 → Component
- 레이아웃 전용 (자식이 컨텐츠) → Template

### Category D — 새 시스템 또는 새 레이어

예: 6 번째 시스템 추가, 7 번째 레이어 추가.

이 카테고리는 권장되지 않는다. 시스템 / 레이어의 수는 의도적으로 굳혀져 있다. 정말 필요하다면 [Theory](./theory.md) 의 quint 결정과 6 레이어 결정을 흔드는 것이므로, issue 단계에서 충분한 합의가 필요하다.

---

## 3. 코드 작성 시 체크리스트

PR 작성 전 다음을 확인한다.

### 절대 규칙 5 준수

- [ ] raw hex가 코드에 등장하지 않는가 — `tokens.color.X.Y` 만 사용
- [ ] `var(...)` literal 문자열을 직접 쓰지 않았는가 — `tokens` 객체 참조만
- [ ] inline style로 토큰 값을 주입하지 않았는가
- [ ] Molecule 이상에서 raw HTML (`div`, `span`, `p`, `button`, `input`) 을 직접 렌더하지 않았는가
- [ ] palette / accent-slots를 import하지 않았는가 (codegen 외부에서)

### 레이어 경계

- [ ] Primitive는 raw HTML을 렌더한다
- [ ] Atom은 자기 root에 raw HTML을 1 회 허용한다
- [ ] Molecule은 Primitive와 Atom으로만 합성한다
- [ ] Component는 Molecule과 Atom으로 합성하며, 복잡한 상태를 소유할 수 있다
- [ ] Template은 레이아웃 전용이며, 컨텐츠를 직접 소유하지 않는다

### 패키지 경계

- [ ] `web → core` 방향만 import한다
- [ ] `core → web` 역방향 import가 없다
- [ ] medium-agnostic한 결정만 `core` 에 들어간다 (color, motion, font, system)
- [ ] medium-specific한 결정은 `web` 에 들어간다 (shape, text, layout, 컴포넌트)

### Resolver 순수성

- [ ] resolver는 외부 상태를 참조하지 않는다 (closure, global, DOM 없음)
- [ ] 같은 입력에 대해 같은 출력을 반환한다
- [ ] React state, context, side effect를 쓰지 않는다

### Provider 책임

- [ ] Provider는 값을 만들지 않는다. var 포인터를 재지정하거나 `<html>` attribute만 토글한다
- [ ] DOM wrapper element를 만들지 않는다
- [ ] React context를 통해 자식에게 주입하지 않는다

---

## 4. 문서 갱신

코드 변경 시 다음 문서를 함께 갱신한다.

| 변경 | 갱신 대상 |
|---|---|
| API, naming, 레이어 소유권 변경 | [Theory](./theory.md) + 영향 받는 시스템 문서 |
| 수치 변경 | [Values](./reference/values.md) (시스템 문서에는 수치를 중복 적지 않는다) |
| 컴포넌트 카탈로그 변경 | [Components README](./components/README.md), [Spec § 11](./reference/spec.md) |
| 새 패키지 / 도구 결정 | [Stacks](./reference/stacks.md) |
| 토큰 구조 변경 | [Theory § 5](./theory.md), 해당 시스템 문서, [Spec § 4](./reference/spec.md) |

코드와 이론이 따로 놀면 이론이 죽는다. 결국 누구도 보지 않는 헌장이 되어, 일관성을 강제하는 유일한 합의가 사라진다.

---

## 5. 테스트

변경 후 다음 테스트를 실행한다.

```bash
cd workspace
pnpm typecheck     # TS strict mode
pnpm lint          # ESLint (palette 격리 포함)
pnpm test          # vitest (snapshot + property test)
pnpm build         # 전 패키지 빌드 성공 확인
```

전 단계가 통과해야 PR이 머지된다.

추가로 시각 검증이 필요하면 다음을 사용한다.

```bash
pnpm --filter @studio-ui/app dev          # 사이트 — Explorer · 데모 · docs
```

---

## 6. PR 작성 시

PR 본문에 다음을 포함한다.

1. **무엇이 바뀌었는가** — 변경의 요약 (1-2 줄)
2. **왜 바뀌었는가** — 변경의 동기 (시스템 약속과의 관계, 사용자 요구 등)
3. **카테고리** — 위 § 2의 A/B/C/D 중 어느 것인지
4. **체크리스트** — § 3의 체크리스트 결과
5. **갱신된 문서** — § 4 표에 따른 동기화 결과
6. **시각 확인** (해당하는 경우) — demo 앱의 스크린샷

---

## 7. Code Review 기준

리뷰어는 다음 관점에서 변경을 본다.

- **시스템 약속 준수** — 절대 규칙 5, 레이어 경계, 패키지 경계
- **최소 선택 원칙** — 추가된 prop이나 옵션이 정말 필요한가. 시스템이 일괄 결정할 수 있는 것은 아닌가
- **이론 동기화** — 변경이 [Theory](./theory.md) 와 충돌하지 않는가, 충돌한다면 theory도 함께 갱신됐는가
- **수치 중복** — [Values](./reference/values.md) 외에 수치가 박혀 있지 않은가
- **자동 검증** — snapshot, lint, typecheck가 통과하는가

---

## 8. 자주 묻는 질문

### Q. 새 컴포넌트가 atom인지 molecule인지 헷갈린다

판단 기준은 다음과 같다.

- root에 raw HTML 태그를 한 번 쓰면 atom이다 (`<button>`, `<input>`, `<a>` 등)
- 다른 컴포넌트 (Primitive, Atom) 의 조합으로만 만들어지면 molecule 이상이다
- 복잡한 상태 (open/close, focus trap, keyboard navigation) 가 있으면 component다

확신이 안 서면 issue로 합의를 만든다.

### Q. 토큰 없이 css 값을 임시로 박아도 되나

안 된다. 절대 규칙 1, 2가 차단한다. 토큰이 없으면 [Values](./reference/values.md) 에 토큰을 먼저 추가한다.

### Q. Provider에 새 prop을 추가하고 싶다

Provider는 앱 단위 한 번 결정 만 다룬다. 컴포넌트 단위의 결정은 컴포넌트 prop으로, 사용자별 결정은 호스트 앱이 다룬다. Provider prop 추가는 신중하게 한다.

### Q. 기존 토큰 값을 바꾸고 싶다

Category A (미세 조정) 또는 Category B (구조 변경) 에 해당한다. demo dashboard anchor 와의 정합성을 먼저 확인하고, snapshot test가 어떻게 흔들리는지 확인한 뒤 PR한다.

---

## 9. 도움 받기

막힐 때는 다음 순서로 확인한다.

1. [Theory](./theory.md) — 시스템 전체의 약속과 결정
2. 해당 [Systems](./systems/color.md) 문서 — 시스템별 자세한 결정
3. [Spec](./reference/spec.md) — 구현 청사진
4. [Values](./reference/values.md) — 모든 수치
5. [Learning](./learning.md) — 디자인 결정의 왜

위로도 답이 안 나오면 issue를 연다.
