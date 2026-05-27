---
title: Testing
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/reference/spec.md
tag: eng-only
---

# Testing

각 검증은 기계적 규칙을 코드로 표현한다 — 사람의 리뷰가 매번 잡지 않아도 된다.

## Test layers

| 검증 대상 | 도구 | 방식 |
|---|---|---|
| globals.css 결정성 | vitest snapshot | theme.css.ts 평가 결과를 `__snapshots__/style.css.snap` 으로 잠근다. accent slot 변경 시에만 갱신 |
| resolver 순수성 | vitest property test (fast-check) | 임의 입력 N 회 × 두 번 호출 → 같은 출력 |
| palette/accent-slots 격리 | ESLint `no-restricted-imports` | codegen 외부의 값 import 차단 |
| Provider 부수효과 | @testing-library/react | mount 후 `<html>.dataset.theme`·`<html>.style` 이 prop 과 일치하는지 |
| CSS var 이름 정합 | vitest + 정규식 | 모든 var 가 namespace 정규식에 매칭되는지 |
| 토큰 값/타입 분리 | ESLint `no-restricted-imports` | resolver·provider·primitives 의 토큰 값 import 차단 (motion 만 예외) |
| tokens 객체 ↔ globals.css path 일치 | vitest unit | 같은 path 배열이 양쪽에서 같은 이름을 만드는지 |
| interaction className | vitest unit | `resolveInteractionClass` 4 케이스 |
| composite a11y/keyboard | @testing-library/react + user-event (jsdom) | Tabs·Menu·Dropdown·Tooltip 의 ARIA 연결(aria-controls/labelledby/describedby/expanded)·roving tabindex·방향키 이동 |

## Commands

```bash
cd workspace
pnpm typecheck   # TS strict
pnpm lint        # ESLint (palette 격리 포함)
pnpm test        # vitest (snapshot + property)
pnpm build       # 전 패키지 빌드 성공
```

전 단계 통과가 PR 머지 게이트다. 시각 검증은 `pnpm --filter @studio-ui/app dev` 의 데모·Playground·`/lab` 으로 한다.

## Status and plan

테스트 자리의 진척 추적은 `reports/plans/tests.md` (`/reports` 앱 *Future Plans*)에 있다. 미작성 자리는 정직하게 *남은 자리*로 명시되며, 시스템 본체 `studio-ui` 가 publish 의 본체다 — 테스트 미완이 publish 게이트는 아니나, 회귀 방지 핵심(snapshot·property·격리)은 우선순위가 높다.

## Next

- [Migration](./migration.md)
