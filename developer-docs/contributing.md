---
title: Contributing
section: Developer Docs
status: draft
absorbs:
  - archive/2026-05-19-01-49/docs/contributing.md
  - archive/2026-05-19-01-49/docs/reference/naming.md
tag: paired
---

# Contributing (Full)

기여의 전체 절차다. 가벼운 입구는 [Overview / Contributing](../docs/overview/contributing.md) 이 맡는다.

## Before you start

1. **이론과 충돌하는가** — [Theory](../docs/overview/theory.md) 의 5 시스템·6 레이어·절대 규칙 5 중 하나라도 흔드는 변경이면 PR 전에 issue 합의를 먼저 만든다.
2. **이미 시스템 안에 답이 있는가** — 기존 토큰·컴포넌트 조합으로 풀리지 않는지 먼저 본다. 시스템의 가치는 선택지를 줄이는 데서 온다.

## Change categories

| 카테고리 | 만지는 곳 |
|---|---|
| A — 토큰 값 미세조정 | `tokens/*-values.ts` + accent-slots. theme.css.ts 자동. snapshot 갱신 + demo anchor 확인 |
| B — 새 토큰 | VALUES 파일 + 필요시 타입 확장. walker 자동 emit. snapshot 갱신 |
| C — 새 컴포넌트 | `{layer}/{Name}.tsx`(+`.css.ts` if atom) · barrel · public re-export · Playground registry · 카탈로그 갱신 |
| D — 새 시스템/레이어 | 권장 안 함. 수가 의도적으로 굳혀져 있다 — Theory 결정을 흔드는 변경이라 issue 합의 선행 |

레이어 결정: root 에 raw HTML 1 회 → Atom / Primitive·Atom 조합 → Molecule / 복잡한 상태 → Components / 레이아웃 전용 → Template.

## Naming conventions (contributors)

모델 어휘(loose·tight·intent split 등)의 정본은 [Theory](../docs/overview/theory.md) 다. 기여자가 코드에서 지키는 명명 규약:

- **타입** — PascalCase + suffix: `~~Colors`·`~~Variants`·`~~Types`·`~~Slots`·`~~Keys`·`~~Sizes`·`~~Intents`·`~~Levels`·`~~Roles`·`~~Profile`·`~~Token`·`~~Seed`·`~~State`.
- **const** — VALUES 트리/CONSTANTS 는 UPPER_SNAKE(`SHAPE_VALUES`·`ATOM_INTRINSIC`), 런타임 import 되는 Tokens 객체는 camelCase(`semanticColorTokens`·`motionTokens`). 예외: `palette` 자체는 suffix 없음.
- **함수** — `resolve~Class()`(단수, 한 클래스) / `resolve~Classnames()`(복수, base+modifier). helper 는 `kebab`·`pathToCssVar`·`walkValues`·`buildVarTree`. predicate 는 `is~`.
- **CSS** — var `--studio-ui-{namespace}-{kebab path}`, class `.studio-ui-{scope}-{id}[-{modifier}]`. namespace 는 path 첫 토큰. light/dark 는 이름에 안 들어간다 (selector 가 분기).
- **파일** — `.css.ts` 는 vanilla-extract 컨벤션(TS in, CSS out). `internal/` 은 외부 import 금지.

## Pre-PR checklist

- raw hex·`var()` literal·inline style 없음 — `tokens` 객체만
- Molecule 이상 raw HTML 없음 / Atom 은 root 1 회
- `web → core` 만, 역방향 없음
- resolver 순수 (closure·global·DOM 없음)
- Provider 가 값 안 만듦 (var 포인터·attribute 만, DOM wrapper·context 없음)
- 수치 정본은 [Tokens](../docs/tokens/README.md) 한 곳. Foundations 는 anchor 상수만 + 정본 각주 (#2-A)
- API/naming/소유권 바뀌면 [Theory](../docs/overview/theory.md) + 영향 Foundations + (해당 시) CLAUDE 절대규칙 동기

## PR body

(1) 무엇이 (2) 왜 (3) 카테고리 A/B/C/D (4) 체크리스트 결과 (5) 동기화된 문서 (6) 시각 확인 스크린샷(해당 시).

## Next

- [Internal APIs](./internal-apis.md)
