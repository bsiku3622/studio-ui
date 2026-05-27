# Docs Tree Redesign · Reports Split · Markdown Design

`docs/` 전면 재개편 + `reports/` 분리 + 로더 자동 감지 + Primitives 통합 + 문서 렌더 디자인 손질. 한 세션의 작업 기록.

## 1. docs/ 전면 재개편

낡은 구조의 핵심 문제는 **stale 2-track 중복** 이었다. `foundations/` (사용자 트랙) 와 `build/systems/` (메인테이너 트랙) 가 같은 5 시스템을 두 번 다루면서, 사용자 트랙이 source of truth 와 모순됐다 — `foundations/motion.md` 가 존재하지 않는 role(`quick/smooth`)을 발명, `info: teal` (실제 `sky`), 삭제된 `Heading` primitive 문서화. 거기에 `components/`·`patterns/` README 가 **dead link ~85 개** 를 가리켰고, `build/` 중첩이 `CLAUDE.md` 의 `docs/theory.md` 경로 전부를 깨뜨렸다.

### 새 구조

```
docs/
  README.md          전체 지도 (두 갈래 진입로)
  philosophy.md  ★   대문: 왜
  theory.md      ★   대문: 헌장 (build/ 에서 최상위로 — CLAUDE.md 경로와 일치)
  start/             install · provider · first-screen
  guides/            theming · responsive  (stale 수정된 실전 가이드)
  systems/           color · shape · motion · interaction · layout  (단일 source)
  reference/         values · spec · naming · stacks · overlay-positioning
  components/         README (현실 기반 카탈로그) + primitives.md
  contributing.md · learning.md
```

- **결정**: 사용자가 "낡은 구조 전면 재개편, theory·philosophy 만 대문으로 사수, 토큰 자유" 를 승인. 2-track 중복 제거 → `systems/` 단일 source. `build/` 평탄화로 `CLAUDE.md` 의 `docs/*` 참조가 *맞게* 됨.
- **처냄**: stale `foundations/` 5 파일, 100% phantom `patterns/`, 의미 없어진 `build/README`·`plans/{README,docs-site}`, 중복 `introduction/overview`.
- **트림**: `components/README` 의 dead link ~70 개 → 카탈로그는 정확하니 유지하되 미작성 페이지를 "개별 페이지 (계획)" 한 섹션으로 명시.
- **내용 수정**: `info: teal → sky`, `<Heading>` → `<Text variant as>` 전반, 전 상호링크 재배선 + 무결성 검증 (non-report broken link 0), `Build →`/`Foundations →` 라벨 정규화.
- `theory/spec/values/systems/*` 본문은 *기술 정확성 보존* 위해 재배치·링크수정·라벨정리만 (charter 임의 재서술 시 코드와 desync 위험).
- **CLAUDE.md**: `### docs 진입점` 을 새 구조로 동기화, 깨진 포인터(`values.md`·`components.md` 체크리스트) 경로 정정. 시스템 규칙은 불변.

## 2. reports/ 를 docs/ 밖으로 + plans 구조

- `docs/reports/` → repo 루트 `reports/` 로 이동 (별개 `/reports` 앱과 결 분리, docs 로더 글로브 단순화).
- plan 트리아지: 해결/대체된 것 삭제 (`plans/README`·`docs-site`), 살아있는 것은 `reports/` 흡수.
- 이후 `reports/plan-*.md` → **`reports/plans/*.md`** 로 재정리 (`plan-` 접두사 제거): `app-restructure` · `demos` · `release` · `tests`. 날짜 보고서는 `reports/` flat 유지.
- `reports/README.md` 신설 — 제목 **"What is Reports?"**, `/reports` 진입 인덱스 (docs=*지금 무엇인가* / reports=*어떻게 지금이 되었나*).

## 3. 로더 — 폴더 기반 자동 감지

수작업으로 모든 slug 를 나열하던 인덱스를 **폴더 = 섹션** 자동 도출로 전환. 손으로 유지하는 건 *섹션 순서/제목* 만.

- **`docs/loader.ts`** — glob 은 원래도 자동(`import.meta.glob`)이었으나 `DOCS_GROUPS` 가 전 slug 하드코딩(전부 stale)이었음. `SECTION_ORDER` (폴더 목록) 만 수동, 나머지는 `sectionKey()` 로 폴더별 자동 그룹핑. 미정의 폴더는 맨 뒤 자동 append. 새 `.md`/폴더 자동 등장. `DEFAULT_SLUG=""` (README 지도).
- **`reports/loader.ts`** — recursive glob (`reports/**/*.md`). 세 종류 자동 구분: `README.md`→인덱스(slug `""`, 사이드바 최상단, 진입 default), `*.md`→날짜 그룹(최신 우선), `plans/*.md`→**"Future Plans"** 그룹 (구 "Undated" 대체). `ReportMeta.isPlan` 추가.
- 두 로더의 export 모양(`{title,slugs[]}`)은 불변 → `DocsApp`/`ReportsApp` 소비처 변경 0. `vite.config` `fs.allow` 가 이미 repo 루트 포함 → 무수정.

## 4. Primitives 5 → 1 페이지 통합

`components/primitives/{box,stack,inline,grid,text}.md` 5 개 → **`components/primitives.md`** 한 페이지. 단순 stapling 이 아니라: 중복 선택가이드 3 개 → 상단 「언제 무엇을」 표 1 개, 5 곳 Accessibility 보일러플레이트 → 끝 공통 원칙 1 개, 페이지 내 cross-link 제거. Text variant 의 stale(3 개만 표기)을 실제 8 variant 로 정정 (수치는 Systems/Reference 위임). 사이드바에 "Primitives" 한 줄로.

## 5. SKILL.md 갱신

`/write-report-docs` 를 현재 워크플로에 맞춤 — 저장 위치 `docs/report` → repo 루트 `reports/`, 날짜 보고서 vs `reports/plans/` 두 갈래 표, "Docs App 수동 연결" → 자동 감지(로더 glob) 명시.

## 6. 문서 렌더 디자인 손질 (`MarkdownRenderer.css.ts`)

전부 `.docsProse` 스코프 한정 — Studio UI 컴포넌트 본체·다른 데모엔 영향 0. 셀렉터 specificity (`.docsProse td` (0,1,1) > 컴포넌트 단일 클래스 (0,1,0)) 로 안전 override.

| 자리 | 결정 | 값 |
|---|---|---|
| 표 글자 | 데이터 테이블이 아닌 본문 보조 → caption | `caption`(13px), 본문은 16px |
| 표 형태 | 한 덩어리 surface 로 | 1px border + `radius.layout.sm`(10) + `overflow:hidden` |
| 표 padding | compact 시도했다 과해서 되돌림 | 컴포넌트 기본 유지 |
| 코드블록 위아래 | `padding.md.layout`(16px·loose) 가 본문에서 과함 → 절반 | `padding.xs.layout`(8px), 두 `<pre>` 동시 |

원칙: 컴포넌트(Table·CodeBlock)는 데이터/데모 자리 기준이 *맞으므로* 건드리지 않고, long-form 본문 자리에서만 prose 스코프로 한 호흡 물러나게 함.

### 6.1 TOC active bar 직선화 (`TableOfContents.css.ts`)

위 셋과 달리 이건 *컴포넌트 패키지* 변경 (`packages/web`). TOC 항목은 `Link` atom 이고 `Link.css.ts` 의 `radius.interaction`(6px) 때문에 왼쪽 active `border-left`(2px primary) 막대 끝이 둥글게 렌더됐다 (사용자가 직선 요구). `tocList` 안 anchor 한정으로 `border-radius: 0` — descendant selector (0,1,1) > Link 단일 클래스 (0,1,0) 로 확실히 override, **TOC 에만** 적용해 다른 Link 사용처의 6px chrome radius(의도된 형태)는 보존. 컴포넌트 본체 default 를 흔들지 않고 한 자리만 닫는, prose-scope 원칙의 패키지판.

## 검증

매 단계 `pnpm --filter @studio-ui/app` typecheck + build 통과. 링크 무결성: non-report 전 파일 broken link 0. 로더 자동 감지: 빌드 chunk 목록으로 확인 (docs·plans·reports·primitives 각 chunk 생성).

## 짝 자리

- `docs/` (재개편된 본체) · `reports/plans/*.md` (흡수된 plan)
- `CLAUDE.md` (구조·진입점 동기화) · `.claude/skills/write-report-docs/SKILL.md` (워크플로 갱신)
- `reports/2026-05-17-14-25-site-restructure.md` (직전 site 재정리 — 이 작업의 docs 측 후속)
