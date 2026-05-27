# What is Reports?

`/reports` 는 Studio UI 의 **작업 기록물** 자리다. 디자인 시스템 문서 ([`/docs`](/docs)) 와는 분리된, 별개의 앱이다.

## docs 와 무엇이 다른가

- **`/docs`** — 시스템이 *지금 무엇인가*. 항상 현재 상태와 일치하도록 유지되는 살아있는 문서 (philosophy · theory · systems · reference · components).
- **`/reports`** — 시스템이 *어떻게 지금이 되었는가*. 특정 시점의 결정·시도·롤백을 그날 그대로 남긴 기록. **시점 기록물이므로 나중에 고쳐 쓰지 않는다** — 고치면 기록으로서의 가치가 사라진다.

문서에서 "이 결정이 왜 이렇게 됐지?" 가 궁금할 때, 그 결정이 내려진 날의 보고서를 여기서 찾는다.

## 두 종류

| 종류 | 무엇 | 사이드바 |
|---|---|---|
| **날짜 보고서** | 그날의 작업·결정 기록 (`YYYY-MM-DD-topic`) | 날짜별 그룹, 최신 우선 |
| **Future Plans** | 아직 안 채워진 자리의 추적 (demo · test · release · app 재정리) | `Future Plans` 그룹 |

날짜 보고서는 끝난 일의 history, Future Plans 는 앞으로 채울 자리의 plan 이다. 둘 다 `1.0` publish 의 게이트가 아니다 — 시스템 본체 (`@studio-ui/core` · `@studio-ui/web`) 가 publish 의 본체이고, 여기 미작성 자리는 정직하게 *남은 자리* 로 명시될 뿐이다.

## 어떻게 추가되나

repo 루트 `reports/` 에 `.md` 를 저장하면 (`reports/plans/` 면 Future Plans) 사이드바에 **자동으로** 잡힌다. 수동 등록 절차는 없다. 작성 규칙은 `/write-report-docs` 스킬을 따른다.
