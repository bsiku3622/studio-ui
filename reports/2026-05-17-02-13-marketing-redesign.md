# PageFrame container 변경 + Landing·Marketing editorial 재설계

`2026-05-17-01-35-frame-migration.md` 후속. *Frame 마이그레이션 직후 *디자인 자체*
를 손본 기록. 외부 reference(Simulizer 랜딩) 의 editorial whitespace 어휘를
PageFrame 시스템에 흡수.

---

## 1. PageFrame container — body 가 직접 폭/거터 소유

이전: body padding 0, `<Section>` 이 full-bleed bg + container 를 소유.
변경: PageFrame body 가 **가운데 정렬 container + 넓은 거터 + 후한 세로
호흡**. header·body·footer 가 같은 폭에 정렬.

| | 이전 | 변경 |
|---|---|---|
| body padding | 0 | `paddingX=layout.xl(36px)` · `paddingY=section(96px)` |
| body 폭 | full-bleed | `max = sectionContainerMaxWidth(72rem) + 2×gutter`, 가운데 정렬 |
| header inner | `paddingX=layout.lg`, full-bleed | body 와 같은 container 폭 + gutter 에 정렬 |
| footer | bleed band + 내부 container | 같음 (container 폭만 새 값) |

근거 — reference 의 *editorial whitespace*: 컨텐츠 폭은 좁게(읽기 폭),
좌우 거터는 넓게(눈 호흡), 세로 호흡은 후하게(잡지 잡지). 기존
`<Section>` 어휘는 *full-bleed bg 전환* 을 시각 정체성으로 썼는데, reference
는 *bg 단일 + 거터로 정체성* 을 잡는다. 후자가 cream/editorial 정체성에
더 정합 — PageFrame 기본을 그쪽으로 옮김.

`<Section>` 컴포넌트는 *유지* — full-bleed bg 전환이 필요한 옛 marketing
어휘는 그대로 가능. 단, **신규 페이지는 PageFrame body 가 충분** — Section
을 굳이 쓰지 않는다.

## 2. 페이지 적응

기존 페이지가 *Section 으로 한번, PageFrame body 가 한번* container 를 두
번 적용해 거터/폭이 어긋남. 12 페이지 일괄 적응 :

- **lab 7 종** (A11y · Ai · Brand · Dev · Motion · Responsive · ThemeLab) —
  `<Section>` 래퍼 제거. `Section` import 도 같이 정리.
- **gallery 3 종** (Foundation · Components · StressTest) — 최상위
  `<Stack padding="lg">` 의 outer `padding` 제거. nested Stack 은 보존.

(Dashboard / 사용자가 제외 요청 / dev panel 류는 그대로.)

## 3. 재설계 — Landing · DemoIndex · Marketing

reference 의 editorial 어휘를 시스템 컴포넌트로 흡수 :

- **overline + display heading** — section 마다 `<Text variant="overline">`
  카테고리 라벨 + `<Text variant="h1"/display>` 큰 제목.
- **stat strip** — `<Box variant="outline" radius="lg" padding="lg">` 안
  `<Inline gap="lg">` + `<Divider orientation="vertical">` 로 칸 구분.
- **feature card grid** — `<Grid columns={{mobile:1,tablet:N,desktop:N}}>`
  + `<Card>` 안 `<Box color="primary" variant="tonal" radius="md">` 아이콘
  배지 + heading + muted body.
- **subtle CTA** — `<Box color="subtle" variant="solid" radius="lg" padding="xl">`
  + 가운데 정렬.
- **PageFrame slot 적극 활용** — `brand` · `nav` · `header`(우측 CTA) ·
  `footer` 모두 채움. 컨텐츠는 `<Stack gap="xl">` 한 줄.

페이지별 :

- **LandingPage** — hero(텍스트 + window-chrome 미리보기 Card) · stat strip
  (시스템·컴포넌트·절대 규칙) · 원칙 카드 3 · 5 시스템 리스트(divider 구분) ·
  CTA + footer.
- **DemoIndexPage** — overline+display 히어로 · 16 데모 카드(accent 컬러
  태그 + arrow icon). 카드는 `<Box as="button">` (raw HTML 의 *허용된* 자리).
- **MarketingPage** — Studio Press 컨텐츠 보존, 시각만 새 어휘로 재구성.
  hero(2/3 분할: copy + spine Card) · stat strip · features grid 3×2 ·
  pricing(featured = primary tonal + elevated shadow) · testimonials grid 3 ·
  FAQ 2-col(intro + Accordion) · CTA · footer. 모바일 헤더는 Sign-in 숨기고
  Start free 만(오버플로 0).

기존 `<Section>` 합성, raw `var(...)` border, `BORDER`/`CONTAINER_MAX`
상수 모두 폐기 — 절대 규칙 1·2 흡수.

## 4. 검증

- web/demo **typecheck ✓** · **build ✓**
- Playwright 14 라우트 · 1440/390 :
  - 데스크톱 오버플로 0, 런타임 에러 0.
  - 모바일 오버플로 2 건(`/demo/responsive`·`/demo/mobile`) — *데모 컨텐츠*
    자체(이전부터 존재). `/demo/marketing` 헤더 오버플로 1 건은 이번에 수정.

## 5. 남은 자리

- 데모 컨텐츠(모바일 responsive) — `frame-migration.md` §6 과 동일.
- `<Section>` 컴포넌트 — *Frame 마이그레이션 이후 신규 페이지는 사용 안 함.
  남겨둔 이유는 full-bleed bg 전환이 진짜 필요한 자리 대비. 사용처가 모두
  사라지면 다음 라운드에서 폐기 검토.
