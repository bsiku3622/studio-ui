---
title: Migration
section: Developer Docs
status: draft
absorbs:
  - "—"
tag: paired
---

# Migration

버전 간 이주 가이드다. 소비자용 요약 변경점은 [Tour Guide](../docs/overview/docs-structure.md)·repo 루트 `CHANGELOG.md` 에서도 노출된다 — 여기는 전체·기여자 관점이다.

## Version policy

repo 루트 `CHANGELOG.md` 가 버전별 변경의 정본이다. breaking change 는 토큰·API·레이어 소유권 변경 중 하나로 분류한다.

## Breaking change categories

| 종류 | 이주 |
|---|---|
| **토큰 값 변경** | `tokens` 객체 키가 같으면 코드 수정 없음(값만 바뀜). snapshot 갱신 필요. demo anchor 정합 확인 |
| **토큰 키/구조 변경** | `tokens.X.Y` 경로가 바뀌면 사용처 일괄 갱신. autocomplete 가 깨진 경로를 잡아준다 |
| **API/naming 변경** | resolver 시그니처·prop 이름 변경. [Theory](../docs/overview/theory.md) + 영향 Foundations 동기화 필수 |
| **레이어 소유권 변경** | 어느 레이어/시스템이 무엇을 책임지는지 이동. 가장 무거움 — issue 합의 선행 |

## CHANGELOG linkage

각 릴리스는 (1) 무엇이 바뀌었나 (2) 왜 (3) 카테고리 (4) 이주 단계를 CHANGELOG 에 적는다. 소비자가 보는 요약은 거기서 파생되고, 기여자용 상세 절차·근거는 이 문서가 잇는다.

## Polished migrations are rare

선택지를 줄이는 시스템이라 표면 API 가 작다 — breaking 의 대부분은 토큰 값 미세조정(코드 수정 0)이다. 키/소유권 변경은 드물고, 그때는 Theory 동기화가 같은 작업에 포함된다.

## Next

- [Contributing](./contributing.md)
