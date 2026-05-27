# Editorial Typography · Marketing Redesign

cream/editorial 정체성을 *실제로* 구현하기 위한 한 세션. display 서체 도입에서
시작해 마케팅 페이지 전면 재설계, 그 과정에서 드러난 시스템 결함 교정,
reports 인프라 정비까지 이어졌다. 결정의 *왜* 와 시도→번복의 자국을 남긴다.

---

## 1. 출발 — 심미성 평가

디자인 시스템의 심미성을 평가한 결과, 색·모션·토큰 일관성은 상위권이나
**“editorial 을 표방하지만 실제는 따뜻한 SaaS”** 가 최대 약점으로 드러났다.
핵심 원인: display 에 정체성 서체가 없음 — body·display 가 모두 Pretendard
(한국판 Inter 격) 라 *목소리 대비* 가 0. 가장 효과적 레버 = **display 계열에
인격 있는 서체 도입**.

## 2. display 서체 — 탐색과 결정

`/discuss` 로 방향을 좁히려 했으나 추상 논의로는 수렴 안 됨 → **하드코딩 시안**
으로 전환 (사용자가 시각으로 판단). 4 라운드 시안:

1. A=Gmarket Bold · B=Gmarket Light · C=serif · D=옛 lime/violet 에너지
2. serif 거대 스케일 face 3 종 (Fraunces·Instrument·Newsreader)
3. Pretendard treatment(thin/heavy) vs Bricolage(dual sans) 갈래
4. **영문 distinctive face + 한글 Pretendard 구조 고정** 후 face 비교 → **P0 Bricolage Grotesque 낙찰**

결정의 자국:

- **구조 확정** — display = 영문 Bricolage + 한글 Pretendard 자동 fallback
  (Bricolage 한글 글리프 없음). 의도된 dual 인격. serif(C) 는 거대 스케일에서
  전부 “별로” 로 폐기.
- **스케일** — A/B 급 거대 (clamp 상한 ≈ 112px). values §1/§8 의 “display ≤ 96px”
  하드 규칙과 충돌 → *이론 우선* 원칙대로 우회 대신 규칙 자체를 112px 로
  rationale 과 함께 상향.
- **scope 1 차** — `TEXT_DISPLAY_FONT_VARIANTS = {display, h1}`.
- **scope 축소 (후속)** — `{display}` 만으로 좁힘. ‘Studio UI Reports’ 등 영문
  h1·로고성 제목이 거대 Bricolage 로 떠 과함. editorial face 는 *페이지당 단
  하나의 거대 순간* 으로 희소화 (최소 선택). `MarkdownRenderer` heading 매핑을
  한 단 down-shift (md h1 → variant h1, …) 해 문서 제목에서 display face 제거.

구현: `core/tokens/fonts.ts` `FontKeys`+`display` · `web/tokens/text.ts`
`TEXT_DISPLAY_FONT_VARIANTS` · `web/styles/theme.css.ts` Pass 4 ·
`app/index.html` Bricolage `<link>` · theory §2 · values §3.5/§5.1/§8 동기화.

## 3. PageFrame / Section 이론 정합

마케팅 재설계 착수 중 **코드가 이론과 drift** 발견: theory·`PageFrameProps`
주석은 “PageFrame = Section 시퀀스의 부모, 본문 padding 0” 인데
`PageFrame.css.ts` 의 `pageBodyInner` 가 maxWidth+gutter+96px padding 을
*더하고* 있어 `<Section>` full-bleed 가 컨테이너에 갇혔다.

우회(negative margin 해킹) 는 절대 규칙 4 위반 → **bare 化**: `pageBodyInner`
삭제, body 는 `pageBody` flex 만. blast radius = 비-Section 소비자 8 종
(DemoIndex · lab 7) → children 을 `<Section paddingY="section">` 로 wrap
(정식 사용법, StressTest 는 로컬 `Section` 충돌로 `Section as PageSection`).

→ 계약 확정: **모든 PageFrame 컨텐츠는 `<Section>` 으로 감싼다.**

## 4. 마케팅 페이지 editorial 재설계

`HomePage`(/) · `MarketingApp`(/demo/marketing) 을 Section 시퀀스로 전면
재설계. 콘셉트 “The Manual” — 시스템을 인쇄된 editorial 객체로.

반복 피드백을 거치며 수렴한 미적 원칙:

- **극명한 대비** — 한 섹션의 유일한 큰/굵은 요소는 거대 Bricolage `display`
  하나. 설명·라벨은 전부 작고 가벼운 `body muted`. (구 `variant="h2"`
  subhead 가 무겁고 못생겼다는 피드백 → 폐기.)
- **bicolor masthead** — 거대 display 안에서 영문은 fg, 한글 절은 **primary
  accent (terracotta)**. 영문 한 줄 → 한글 한 줄 (`<br/>` 강제, mid-syllable
  wrap 방지).
- **카피** — “약속” 등 클리셰 전면 제거, 단정·기술적 톤. 깨진 bilingual 조각
  (“Three”+“약속.”) → 완성된 한 구절. Manifesto(개발자 내부 철학) 는
  *사용자 가치* (“Why Studio UI” — 정하는 건 넷 · 테마 한 번 · 접근성 기본값)
  로 전환 — 랜딩 독자는 adopter 지 maintainer 가 아니다.
- Specimen 의 거대 단어가 좁은 12-칼럼 칸에서 카드와 겹침 → 풀폭 세로 배치.

## 5. Text accent color prop (시스템 확장)

bicolor masthead 의 한글 accent 를 위해 — Text 엔 색 override 가 `muted`
뿐이었고, 절대 규칙상 inline 토큰색 금지. *우회 대신 확장*: `Text.css.ts`
`textColor` styleVariants (Link 의 `linkColor` 패턴 미러, accent slot 500) +
Text `color?: AccentColors` prop (`muted` 와 직교, color 우선). docs/systems
/shape.md §4.2 동기화.

display lineHeight 도 1.05 → **1.15** 상향 (112px 2 줄 bicolor 가 겹치던 문제;
단일 출처 `text.ts` + values §5.1).

## 6. reports 인프라 정비

- **네이밍** — `YYYY-MM-DD-Title` → `YYYY-MM-DD-HH-MM-Title` (24h, 분).
  파일명 `:` 는 URL/fs 위험 → 저장은 `HH-MM`, 표시만 `HH:MM` 작은 메타.
  기존 21 개 .md 는 fs birthtime 기준 일괄 rename + 상호 .md 링크·
  `TITLE_OVERRIDES` 일괄 재작성 (잔존 구형 링크 0 검증). 레거시 맵 폐기.
- **html 열람** — `/reports` 가 `.md` + `.html` 둘 다 감지. `.md` =
  MarkdownRenderer, `.html`(독립 문서) = **iframe `srcDoc` 격리 렌더**.
  display 시안 4 개 html 도 birthtime rename → 같은 규칙. `loader.ts` 에
  `kind: "md" | "html"` 추가, 시간 + `HTML` 메타 노출.

## 7. 미해결 / 남긴 것

- `values.md §5.1` 선재 drift (문서 “7 variant·body 13px·display w700” vs
  코드 “8 variant·h4·body 16px·display w800”) — 이번에 바꾼 행만 동기화,
  나머지는 별도 작업으로 남김.
- 마케팅 페이지의 시각 검증은 사용자 라이브 확인에 의존 (반복 폴리시 진행 중).
- iframe 높이는 `100dvh - 10rem` + 내부 스크롤 — auto-fit 요구 시 후속.

---

*관련 결정 맥락은 메모리 `project-display-font-direction` ·
`project-frame-family` 에 누적.*
