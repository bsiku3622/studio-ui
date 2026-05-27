# 브랜드 로고 — 전수 정본

2026-05-25 시점, Studio Baeks · Studio UI 의 모든 로고 자산을 한 자리에 모은 정본. 자산 / 사용 자리 / 색·폰트 토큰 / 변경 불가 규칙을 묶어 단일 참조 자리로 둔다. 라운드 기록(2026-05-23 ~ 24 의 시안들)은 같은 폴더의 다른 파일에 남아있다.

---

## 1. 로고 자산 카탈로그

브랜드 자산은 두 갈래다 — **시스템 컴포넌트(워드마크 2)** 와 **정적 SVG/PNG 자산(SB favicon · 배너 · OG)**. 두 갈래의 책임이 다르다.

### 1-1. 워드마크 atom 2 종 (시스템 컴포넌트)

| atom | 역할 | type 어휘 | 자리 |
|---|---|---|---|
| `StudioBaeksLogo` | 부모 브랜드 워드마크 (`Studio Baeks.`) | 없음 (단일 형태) | parent brand, footer copyright, brand chrome 왼쪽 |
| `StudioUILogo` | 디자인 시스템 워드마크 | `default` / `npm` / `npm-inline` | brand chrome 오른쪽, npm 페이지, hero |

두 atom 모두:

- `variant?: TextVariants` (default `h4`) — Text 와 *같은* 9 단 어휘. `tokens.text.variant[v].size` 재사용으로 자동 동기.
- `section?: ReactNode` — 마크 뒤 muted 라벨 자리. 같은 Bricolage tracking 으로 렌더되어 마크의 한 부분처럼 보인다.
- `as?: 'span' | 'a' | 'div'`.
- Layoutable (Box layout prop forward).

코드 자리:

```
workspace/packages/studio-ui/src/web/atoms/
  ├── StudioBaeksLogo.tsx        # 부모 워드마크
  ├── StudioUILogo.tsx           # 디자인 시스템 워드마크 (type 3)
  └── brandLogo.css.ts           # 공유 스타일 (BRAND 상수 · brandSize variants)
```

### 1-2. SB 1:1 마크 (favicon 자리만)

| 자산 | 자리 | 용도 |
|---|---|---|
| `app/public/favicon.svg` | 브라우저 탭/북마크 favicon | **유일한 사용 자리** — 다른 자리에서 인용하지 않는다 |

- 디자인 — S(terracotta) + B(ink) 라이어드 모노그램. fill-rule evenodd 로 B 내부 두 bowl 자리.
- source — 사용자가 figma 에서 hand-draw → SVG export (`reports/2026-05-24-11-49-user-svg.svg`).
- 색은 시스템 토큰으로 정규화 — `#C24434` → `oklch(0.56 0.165 30)` (시스템 accent.terracotta.s500), black → `#1a1a1a` (semantic fg).
- viewBox `0 0 512 512`, 정적 자산. atom 으로 wrap 하지 않는다 (사용 자리 = favicon 하나뿐).

### 1-3. 합성 자산 (PNG export)

| 자산 | 크기 | 자리 |
|---|---|---|
| `app/public/banner-readme.png` · `@2x.png` | 1280×400 · 2560×800 | root/package README hero |
| `app/public/og.png` · `@2x.png` | 1200×630 · 2400×1260 | `og:image` · `twitter:image` (소셜 카드) |

- source — `workspace/scripts/banner/{readme,og}.html` (V6 Light + Glow Dual 디자인, cream + dual terracotta glow).
- 생성 — `pnpm banners` 한 번에 4 자산 (Playwright 1.60, chromium). 디자인 바꾼 뒤 다시 돌리고 결과를 커밋.

---

## 2. 사용 자리 매핑

워드마크 atom 의 모든 사용 자리. 정적 자산은 README/index.html 만 인용한다.

### 2-1. `StudioUILogo`

| 자리 | 호출 | 의도 |
|---|---|---|
| `app/src/pages/_site/chrome.tsx` (SiteBrand) | `<StudioUILogo variant="h4" />` | 전 route 헤더 brand chrome. `Studio Baeks × Studio UI` lockup 의 오른쪽. |
| `app/src/pages/home/HomePage.tsx` (hero) | `<StudioUILogo variant="display" />` | 랜딩 hero 의 거대 마스트헤드. "Design Faster with [Studio UI.]" |
| `app/src/pages/home/HomePage.tsx` (footer 우측) | `<StudioUILogo type="npm-inline" variant="caption" />` | npm 패키지 형태 인접 표시. |

### 2-2. `StudioBaeksLogo`

| 자리 | 호출 | 의도 |
|---|---|---|
| `app/src/pages/_site/chrome.tsx` (SiteBrand 왼쪽) | `<StudioBaeksLogo variant="h4" />` | parent brand. lockup 의 왼쪽. |
| `app/src/pages/home/HomePage.tsx` (footer) | `<StudioBaeksLogo variant="caption" />` | `© 2026` 옆 copyright subject. |
| `app/src/pages/demo/DemoIndexPage.tsx` (footer) | `<StudioBaeksLogo variant="caption" />` | 같은 footer 패턴. |
| `app/src/pages/demo/apps/marketing/MarketingApp.tsx` (footer) | `<StudioBaeksLogo variant="caption" />` | 같은 footer 패턴. |
| `app/src/pages/lab/LabHomePage.tsx` (footer) | `<StudioBaeksLogo variant="caption" />` | 같은 footer 패턴. |
| `app/src/pages/explorer/ExplorerPage.tsx` (footer) | `<StudioBaeksLogo variant="caption" />` | 같은 footer 패턴. |

### 2-3. 정적 자산

| 자리 | 자산 |
|---|---|
| `README.md` (root) hero | `banner-readme@2x.png` (GitHub raw URL) |
| `workspace/packages/studio-ui/README.md` hero | `banner-readme@2x.png` (같은 자산) |
| `workspace/app/index.html` | `/favicon.svg` (link rel=icon) · `/og.png` (og:image · twitter:image) |

---

## 3. 변경 불가 규칙 (브랜드 spec)

워드마크 두 종은 *시스템 컴포넌트* 지만 일반 컴포넌트와 다른 규칙이 한 자리 있다 — **마크 디자인 자체는 app 의 어떤 prop 으로도 바꿀 수 없다**.

### 3-1. 폰트

- `tokens.font.display` = Bricolage Grotesque (variable).
- `font-variation-settings: "opsz" 96, "wdth" 100`.
- weight 800 (`Baeks` · `UI` · 마침표 · npm 전체).
- weight 450 (`Studio ` kind 자리, `section` 슬롯).

### 3-2. tracking · line-height

- 워드마크 (`Studio Baeks.` · `Studio UI.`) — `letter-spacing: -0.045em`.
- npm 형태 (`@studio-baeks/studio-ui.`) — `letter-spacing: -0.035em`.
- `line-height: 0.95` (모든 형태 공통).

### 3-3. 마침표 (`.`)

- terracotta 정원. CSS `<span>` 으로 직접 그린다 — Bricolage 의 `.` 글리프가 squircle 이라 통일된 정원 인상을 잃기 때문.
- 크기 `0.2em`, gap `0.03em`. baseline 정렬.
- 색은 항상 `tokens.color.accent.terracotta.s500` = `oklch(0.56 0.165 30)` — **app 의 `primaryColor` 와 무관**.

### 3-4. 색 자리

| 자리 | 토큰 |
|---|---|
| 워드마크 본문 | `tokens.color.semantic.fg` (= `#1a1a1a` light · `#ede8e0` dark) |
| `Studio ` kind | 같은 fg, weight 450 만 다름 |
| 마침표 | `tokens.color.accent.terracotta.s500` (고정) |
| `section` 슬롯 라벨 | `tokens.color.semantic.fgMuted` |
| npm scope · slash | `tokens.color.semantic.fgMuted` |

### 3-5. SB 1:1 마크

- S = `oklch(0.56 0.165 30)` (시스템 terracotta).
- B = `#1a1a1a` (semantic fg).
- viewBox 그대로 보존. 색 외 다른 수정 금지.
- 다른 자리에서 인용하지 않는다 — favicon 자리만.

---

## 4. atom 의 책임 / app 의 책임

| 책임 | 자리 |
|---|---|
| 마크 spec (폰트 · weight · tracking · 마침표 · 색) | `web/atoms/brandLogo.css.ts` (atom 내부) — 고정 |
| 크기 결정 (variant) | 호출자가 `variant` 로 선택 — Text 어휘 |
| 위치 / 정렬 / lockup 합성 | 호출자가 Layout prop · Inline 으로 결정 |
| `Studio Baeks × Studio UI` lockup | `app/src/pages/_site/chrome.tsx` (SiteBrand) — *site 의 책임*, atom 의 책임 아님 |
| favicon 자산 | `app/public/favicon.svg` — 정적, 시스템 외부 |

---

## 5. 후속 자리

- **darkmode SB 마크** — 현재 마크의 B 가 ink 라 dark 배경에서 잠긴다. dark mode browser chrome 대응이 필요해지면 `prefers-color-scheme: dark` 분기 또는 별도 dark 자산.
- **SB 마크의 다른 자리 사용** — 현재는 favicon 하나뿐. 만약 다른 자리 (avatar · app icon · 마케팅 그래픽 등) 에서 쓰게 되면 그때 별도 자산 또는 atom 으로 승격.

---

## 6. 작업 기록 (시안 round)

브랜드 작업의 시점 기록 — 같은 폴더의 reports 파일들:

- `2026-05-23-05-18-brand-marks-specimen.html` — 1차 시안 (editorial, 기각)
- `2026-05-23-05-30-brand-marks-logos.html` — Studio Baeks 로고 24
- `2026-05-23-05-40-brand-marks-studio-ui-logos.html` — Studio UI 로고 16
- `2026-05-23-05-47-brand-marks-finalists.html` — 01.C + 08.B weight/줄바꿈 변주
- `2026-05-23-05-51/05-54/05-59-...` — 마침표 정원 자리
- `2026-05-23-06-04~06-36-...` — 1:1 마크 시도 1라운드 (모두 기각)
- `2026-05-23-06-39-brand-marks-final.html` — 워드마크 3 확정 정본
- `2026-05-23-06-45/06-52/06-53-...readme-banner*` — README 배너 round 1~3 (V6 확정)
- `2026-05-23-07-00-brand-identity-confirmed.{md,html}` — 확정 정본 (2026-05-23 시점)
- `2026-05-23-17-14/17-28/17-36-...` — 1:1 마크 시도 2라운드 (potrace · inline edit · LLM hand-draw, 모두 기각)
- `2026-05-24-11-49-user-svg.svg` — 사용자가 figma 에서 hand-draw 한 최종 SB 마크 (정본 자산 `favicon.svg` 의 source)

---

## 변경 시 동기화 자리

브랜드 spec 또는 자산을 바꿀 때 함께 갱신:

- 이 보고서 (정본)
- `docs/library/atoms.md` — Brand 섹션
- `docs/foundations/editorial-identity.md` — Brand marks 섹션
- `docs/library/overview.md` — atom 총수 (현재 32)
- `CLAUDE.md` — Atoms 카탈로그 brand 분류
- `workspace/packages/studio-ui/src/web/smoke.test.tsx` — atom smoke
- `reports/2026-05-23-07-00-brand-identity-confirmed.md` — 확정 정본
