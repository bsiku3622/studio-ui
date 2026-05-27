---
title: Contributing
section: Overview
status: draft
---

# Contributing

Studio UI 에 기여하는 사람을 위한 진입로다. 무엇을 기여할 수 있는지, 시작 전에 무엇을 확인해야 하는지, 전체 절차는 어디에 있는지를 안내한다.

## What you can contribute

기여는 보통 세 가지 중 하나다.

- **Tokens** — 값의 미세 조정 또는 새 토큰의 추가.
- **Components** — 새 Atom · Molecule · Component · Template.
- **Documentation** — 일반 Docs 또는 Developer Docs.

## Before you start

어느 쪽이든 두 가지를 먼저 확인한다.

1. **이론과 충돌하는가.** [Theory](./theory.md) 의 5 시스템 · 6 레이어 · 절대 규칙 5 중 하나라도 흔드는 변경이라면, PR 전에 합의를 먼저 만든다. 이론을 흔드는 변경은 PR 보다 토론이 먼저다.
2. **이미 시스템 안에 답이 있는가.** 새 토큰이나 컴포넌트가 필요해 보이는 순간, 기존 조합으로 풀리지 않는지부터 확인한다. 시스템의 가치는 선택지를 줄이는 데서 온다. 새 자리를 늘리는 방향은 그 가치에 역행한다.

배경이 필요하면 [Philosophy](./philosophy.md) 에서 *왜 이렇게 설계됐는가* 를, [Theory](./theory.md) 에서 *어떤 모델로 굳어졌는가* 를 본다.

## The full process

변경 카테고리별 절차, 코드 체크리스트, 레이어 · 패키지 경계, resolver 순수성, PR · 리뷰 기준, 테스트 명령은 **Developer Docs** 가 정본이다. 일반 Docs 는 *쓰는 사람* 의 자리, Developer Docs 는 *고치는 사람* 의 자리로 갈라져 있다.

→ [`/developer-docs`](/developer-docs)

## Next

- [Developer Docs](/developer-docs)
- [Theory](./theory.md)
- [Tour Guide](./tour-guide.md)
