# Docs 전면 리라이팅 · audience 기준 재정리

사용자 docs(`docs/`) 30개 파일을 성숙한 디자인 시스템 문서 수준으로 전면 리라이팅하고, 그 위에서 사용자 docs와 Developer Docs의 경계를 audience 기준으로 다시 그은 작업 기록이다. README 정리, prescriptive voice 제거, em-dash 정돈, Next 섹션 단순화, 사이드바 비접힘, Developer Docs 보강·링크 교정까지 한 세션에서 이어졌다.

## 배경

기존 docs는 초안(`status: draft`) 상태로, 문장·문단·섹션·페이지 차원의 완성도가 고르지 않았다. 목표는 단순 교정이 아니라 Stripe · Radix · shadcn · Material · Polaris · MDN 같은 성숙한 공식 문서의 밀도와 흐름을 갖춘 한국어 디자인 시스템 문서로 끌어올리는 것이었다. 사실 정본은 코드이며, docs가 코드와 충돌하면 코드를 따른다.

## 진행 방식

리라이팅은 컨텍스트 보호를 위해 에이전트 병렬 구조로 진행했다.

1. **코드 SSOT 분석** — `packages/core` · `packages/web`의 토큰 · 컴포넌트 · resolver를 전수 조사해 `reports/2026-05-21-16-37-docs-rewrite-code-truth.md`로 정리. 모든 수치 · API · 카운트의 사실 정본.
2. **스타일 가이드 합성** — 웹 리서치로 mature docs의 voice · IA · 문단 리듬 · 용어 규약을 distill해 `reports/2026-05-21-16-32-docs-rewrite-style-guide.md`로 작성.
3. **5개 그룹 병렬 리라이팅** — overview · foundations · tokens · library · get-started를 각각 하나의 에이전트가 맡되, 5개 모두 동일 프롬프트 · 동일 SSOT 참조 · 동일 17항 체크리스트로 실행해 톤·용어 일관성을 확보.

> scaffolding 2종(`2026-05-21-16-37-docs-rewrite-code-truth.md` · `2026-05-21-16-32-docs-rewrite-style-guide.md`)은 `reports/`에 그대로 둔다. 차후 docs 작업의 참고 자료다.

## 한 일

### 1. docs 30개 전면 리라이팅

1982줄 → 3204줄. 각 페이지를 개념 → 의도 → 동작 → 고려사항 → 사용 맥락 흐름으로 재구성하고, Mental Model 섹션을 도입했다. 코드 기반 사실 정정 다수:

- `tokens.shapes.icon` → `tokens.shapes.dot` (실제 이름)
- `FontKeys` 3종(`sans · mono · display`), `display`만 editorial face
- Accent slot 7단(100–700), slot 300 = tonal border 전용
- `body` 14px(`0.875rem`)
- Status 5종(`default` 포함)
- `primaryColor` 타입 = `PaletteColors`, `useToast` = `show / dismiss / dismissAll`
- 존재하지 않는 `appScale` · `Heading` 흔적 제거

### 2. prescriptive voice 제거

"X 할 수 있지만 Y 하면 Z 가 깨진다" 류의 독자 설교 voice를 전부 시스템 기술(descriptive)로 전환. Best Practices · Common Pitfalls · Common Mistakes · Pitfalls 섹션 14개를 삭제했다. `do-and-dont.md`만 의도된 prescriptive 페이지로 보존.

### 3. mid-sentence em-dash 정돈

371 → 230개. 문장 흐름을 끊는 em-dash 141개를 마침표 · 콜론 · 괄호 · 연결어미로 교체. bullet 라벨(`**X** — Y`) · 표 셀 부론 · 표 placeholder · 헤딩 라벨 · 레이어 enumeration 같은 구조적 용도는 보존.

### 4. README · Next 정리

- README의 `## Two reading paths`(중복 안내)와 `## Quick links`를 제거. `Sections`가 진입점을 이미 제공하므로 `정체성 → Sections → Additional Informations` 구조로 단순화.
- `Additional surfaces` → `Additional Informations`로 개명.
- 모든 `## Next` 섹션 항목을 설명 prefix 없이 링크만 남김 (`- [Link](path)`). 19개 파일 약 50줄.

### 5. audience 기준 사용자 docs ↔ Developer Docs 분리

판별 기준: **"소스를 안 여는 소비자가 시스템을 잘 쓰려고 알아야 하나?"** → 그렇다면 사용자 docs, 아니면(내부 메커니즘 · 강제 장치 · 기여 절차) Developer Docs에 두고 사용자 docs에는 포인터만 남긴다.

`theory.md`(모델 SSOT)에서 다음을 제거하고 DD로 위임:

- 강제 메커니즘 단락(eslint `no-restricted-syntax` 등) → 한 줄 포인터
- `.css.ts` 구조 소유 "따름정리"
- `style` escape-hatch의 lint 정적추적 · 리뷰 몫 디테일 (소비자 경계만 유지)
- `Theory sync` 섹션 전체(기여 절차)
- L0–L3 codegen "기계적 강제" 표현

규칙 1–4의 사용 규율은 유지. `interaction.md`의 resolver · `.css.ts` · selector emit 메커니즘은 행동 설명으로, `motion.md` · `tokens/*`의 빌드 인라인 · 번들 trivia · "emit" 내부 용어는 관찰 가능한 동작 진술로 정리.

### 6. 사이드바 비접힘

`/docs` · `/reports` · `/developer-docs` · `/archive` 4개 앱의 `AppFrame` 8개 인스턴스에 `sidebarFoldable={false}` 추가. active 항목 재클릭 시 사이드바가 빈 rail로 접히던 문제 해소. `tsc --noEmit` 통과 + 시각 검증 완료.

### 7. Developer Docs 보강 · 링크 교정

DD 16개 파일에서 codegen · resolver · Theory sync 커버리지를 확인. 빠진 부분(규칙 강제 메커니즘 통합 진술)을 실제 `eslint.config.js` 검증 후 `architecture.md`에 `## Rule enforcement` 섹션으로 추가 — 규칙 1·2·3(`no-restricted-syntax`) · 규칙 5(`no-restricted-imports`) · 규칙 4(리뷰) 매트릭스 + `style` prop escape-hatch lint 한계.

사용자 docs의 "Developer Docs / Tokens · Build System · Theming · Installation" 링크 9곳이 `../overview/tour-guide.md`로 우회하던 것을 실제 DD deep link(`/developer-docs/tokens` 등)로 교정. 모든 타깃이 실존 파일로 resolve됨을 확인.

## 결과

- 사용자 docs 30개: 일관된 voice · 용어 · IA. 사실은 코드 SSOT 기준.
- 사용자 docs는 *개념 · 모델 · 사용 규율*, Developer Docs는 *메커니즘 · 강제 · 기여*의 정본으로 분리되고 서로 cross-link.
- DD 포인터가 더 이상 빈/우회 링크가 아니다.
- 4개 앱 사이드바 비접힘.

## 남은 일

- 현재 모든 변경 uncommitted — git commit 필요.
- 모든 docs `status: draft` → published 전환 여부는 사용자 결정.

## 관련 자료

- 코드 SSOT — [`reports/2026-05-21-16-37-docs-rewrite-code-truth.md`](./2026-05-21-16-37-docs-rewrite-code-truth.md)
- 스타일 가이드 — [`reports/2026-05-21-16-32-docs-rewrite-style-guide.md`](./2026-05-21-16-32-docs-rewrite-style-guide.md)
