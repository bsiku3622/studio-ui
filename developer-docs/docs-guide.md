---
title: Docs Guide
section: Developer Docs
status: draft
absorbs:
  - "—"
tag: eng-only
---

# Docs Guide

문서 작성·동기화 규약의 정본이다. 일반 Docs 와 Developer Docs 의 경계가 흔들릴 때 이 문서가 기준이다.

## Weak SSOT

일반 Docs ↔ Developer Docs 가 어긋나면 **Developer Docs 가 최종 기준**이다. 중복은 허용하되 권위는 한 곳이다. 약한 SSOT 라는 것은 — 중복을 기계적으로 제거하지는 않지만, 충돌 시 누가 옳은지가 미리 정해져 있다는 뜻이다.

## Mechanical boundary rule

두 트랙에 걸친 문서(Theming·Accessibility·Tokens 등)는 첫머리에 고정 블록을 둔다.

> **여기서 다루지 않는 것** — … → [상대 트랙 링크]

각 문서의 경계 예시쌍을 여기 표로 등재한다.

| 토픽 | 일반 Docs (사용) | Developer Docs (구현) |
|---|---|---|
| Theming | 다크·primary·status 운용 | var alias 메커니즘·새 slot 추가 |
| Accessibility | 키보드·ARIA·색 규범 | ARIA 계약·자동 검사·회귀 게이트 |
| Tokens | 값·근거·`tokens` 사용법 | L0~L3 codegen·palette 격리·emit |
| Contributing | 가벼운 입구 | 카테고리별 전체 절차·체크리스트 |
| Migration | 소비자용 요약 변경점 | 전체·기여자 관점 이주 |

## recap + link rule

다른 문서의 모델을 다시 언급할 때는 결론 한 줄과 정본 링크만 둔다. 두 번째 완결 설명(다시 가르치기)을 두지 않는다. 적용 사례 — [Library / Layers](../docs/library/layers.md) 는 6 레이어를 한 줄 recap 하고 [Theory](../docs/overview/theory.md) 로 보낸다.

## Numbers rule (#2-A)

Foundations 문서는 개념을 지탱하는 anchor 상수만 본문에 두고 "정본 Tokens" 각주를 단다. 표·ladder 전체 나열은 [Tokens](../docs/tokens/README.md) 에만 둔다. 이 규칙 확정으로 repo 의 `CLAUDE.md` 절대규칙 문구가 이미 이론 동기화로 갱신됐다 ("수치는 정본 `docs/tokens/` 한 곳, Foundations 는 anchor 만 + 각주").

## Theory sync

모델·어휘·소유권·토큰 구조가 바뀌면 같은 작업에서 동기화한다 — [Theory](../docs/overview/theory.md) + 영향 받는 [Foundations](../docs/foundations/color.md) + [Tokens](../docs/tokens/README.md) + (해당 시) `CLAUDE.md` 절대규칙. 코드와 이론이 따로 놀면 이론이 죽고, 일관성을 강제하는 유일한 합의가 사라진다.

## Archive on IA change

IA 를 개편할 때는 그 직전 docs 트리 전체를 `archive/<YYYY-MM-DD-HH-MM>/docs/` 로 박제한 뒤 새 구조로 간다. archive 는 시점 기록이 아니라 버전 박제이므로 이후 수정하지 않는다 (`/archive` 앱이 버전별로 렌더).
