# 시각 캐릭터 방향 — 대시보드 시안 3종 (Open Field · Dense Terminal · Brutalist)

2026-05-29. studio-ui 가 "특색 없고 전형적인 AI 디자인" → "너무 둥글다" → "그래도 애매하다" 로 이어진
피드백의 종착점을 잡기 위한 시안. **동일한 대시보드(같은 데이터)** 를 세 캐릭터로 표현해 직접 비교한다.
순수 HTML + 시스템 파생 토큰.

> 시점 기록물. 결정이 내려지면 그 결정만 docs/theory 에 반영하고 이 문서는 그대로 둔다.

---

## 통제 변인 — 셋 다 같은 데이터

비교가 성립하도록 세 시안은 **완전히 같은 admin overview 데이터**를 그린다. 다른 것은 *오직 표현(레이아웃·밀도·타입 스케일·형태 언어)*.

- greeting: 좋은 아침, 박. · 2026-05-18
- KPI 4: 고객 **214** (+18) · MRR **$588,628** (+6.2%) · 활성 **98** (44 trial) · 이탈률 **13.6%** (−0.4%)
- alert: 결제 실패 **3건** · 카드 만료 추정 · 24h 자동 재시도
- 성장 추이: 12-week revenue (동일 곡선)
- 플랜 분포: Free 16%·34 / Pro 28%·60 / Scale 30%·64 / Enterprise 26%·56
- 최근 주문 6: Atlas $99 paid · Verse $480 failed · Bricolage $145 pending · Pretendard $145 failed · Maru $145 paid · Cream $99 refunded
- 활동 5: Jules(Scale) · Northwind(결제) · Maya(초대) · Cobalt(trial) · Ferndale(취소)

---

## 왜 아직 "애매"했나 — ppt-system 과의 구조 격차

`studio-ui-ppt-system` 실제 슬라이드를 렌더해 비교한 결과, 차이는 색·radius 가 아니라 **구조 철학**이었다.

| 축 | ppt-system | studio-ui (현재) |
|---|---|---|
| 구조 | 열린 field 에 타이포만 — 박스 거의 없음 | 모든 것을 bordered 패널/카드에 담음 |
| 타입 스케일 | 극단적 — 거대 제목 ≫ 작은 본문 | 중간 제목 + 중간 본문 |
| 강조 | 핵심 단어에 terracotta 인라인, 단호하게 | 약한 badge · muted |
| chrome | 4모서리 mono 메타 | breadcrumb |
| 여백 | 자신감 있게 넓음 / 또는 단호히 빽빽 | 균일 (리듬 없음) |

"애매" = 콘텐츠를 전부 박스에 가두고 타입 스케일이 소심했던 것. 해법은 토큰 미세조정이 아니라 **하나의 강한 캐릭터로 커밋**하는 것. 세 시안은 그 커밋의 후보다.

---

## 시안 A — Open Editorial Field

라이브: [`…-character-A-open-field.html`](./2026-05-29-15-41-character-A-open-field.html)

![시안 A](./2026-05-29-15-41-character-A-open-field.png)

박스를 걷어내고 콘텐츠를 cream field 위에 직접 세운다. 거대 greeting(76px Bricolage), 박스 없는 KPI(큰 숫자 + 세로 hairline), 4모서리 mono 메타, 차트는 field 위 굵은 terracotta 라인, 리스트는 terracotta em-dash(─) 행. 여백이 많고 잡지 같다.

- **성격**: 자신감·editorial·여백. 가장 ppt 답고 우아함.
- **토큰 영향**: display 스케일 한 단(72px+) · em-dash 마커 · "open field" 레이아웃(박스→hairline+space). Card 의존을 줄임.
- **리스크**: 테이블·폼 많은 빽빽한 운영 화면엔 여백이 사치. 요약·KPI 화면에 최적.

---

## 시안 B — Dense Terminal

라이브: [`…-character-B-dense-terminal.html`](./2026-05-29-15-41-character-B-dense-terminal.html)

![시안 B](./2026-05-29-15-41-character-B-dense-terminal.png)

밀도 극대화. status bar + KPI ribbon + dense table + 활동 LOG. tabular-nums 우측 정렬, hairline grid, zebra, ● LIVE 펄스. "애매한 중간 밀도"를 정반대로 — Bloomberg·Stripe 의 운영 밀도를 warm cream 으로.

- **성격**: 정보 밀도·전문가용·스캔성. 화면당 정보량 최대.
- **토큰 영향**: compact 밀도 ladder(padding 한 단 아래) · tabular-nums · 강한 hairline grid · mono 본문.
- **리스크**: 마케팅·온보딩엔 차갑다. 운영 admin·데이터 앱엔 최적.

---

## 시안 C — Brutalist Editorial

라이브: [`…-character-C-brutalist.html`](./2026-05-29-15-41-character-C-brutalist.html)

![시안 C](./2026-05-29-15-41-character-C-brutalist.png)

stark 고대비. 2px 검정 보더 + 하드 오프셋 그림자(`5px 5px 0`), radius 0, 솔리드 검정 섹션 탭, 솔리드 terracotta 강조 블록(MRP·alert). 거대 Bricolage 800. 가장 대담하고 기억에 남는다.

- **성격**: 단호·고대비·인쇄 포스터. 한 번 보면 안 잊힘.
- **토큰 영향**: 하드 오프셋 그림자 토큰 · borderWidth 2px 옵션 · radius 0 변형 · solid accent 블록. 기존 shadow ladder(soft) 와 별개의 "hard" 계열 추가.
- **리스크**: 강도가 세 장시간 업무 화면엔 피로할 수 있음. 브랜드·랜딩·핵심 화면에 강하다.

---

## 권고

- **얼굴(home · docs · 쇼케이스)** → **A(Open Field)** 또는 **C(Brutalist)** 로 강하게 커밋. ppt 와 한 목소리.
- **운영 대시보드** → 본질이 data-dense 이므로 **B(Dense Terminal)** 가 정직. 단 A 의 시그니처(거대 greeting · 코너 mono 메타 · terracotta 인라인)를 헤더·KPI 에 얹어 한 가족으로 묶는다.
- 핵심은 면마다 캐릭터를 **단호히** 정하는 것. "모든 화면 한 밀도" 가 애매함의 원인이었다.

**다음 결정**: 어느 시안을 실제 시스템(토큰·컴포넌트·데모)에 반영할지. 정해지면 해당 토큰(display 스케일 · em-dash · compact 밀도 · hard shadow)을 정본 `docs/tokens/` 에 추가하고 데모를 그 캐릭터로 재작성한다.
