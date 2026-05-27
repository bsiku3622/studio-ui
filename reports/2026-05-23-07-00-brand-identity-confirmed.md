# Brand Identity — 확정본

2026-05-23 브랜드 아이덴티티 작업의 결과 정본. 워드마크 3 + README 배너 + 1:1 SB 마크가 확정됐다.

이 문서는 *확정된 자리* 의 정본이다. 작업 과정의 시안들(round 1~12)은 같은 날짜의 다른 `reports/2026-05-23-*` 파일에 시점 기록으로 남아있다.

---

## 1. 브랜드 구조 — 2 layer

- **Studio Baeks** — umbrella 브랜드. 웹 서비스 제작 스튜디오. 본인 product 중심(+ 외주). 미래 모든 프로젝트의 부모.
- **Studio UI** — Studio Baeks 의 첫 번째 디자인 시스템. 부모의 시각 정체성을 그대로 입는다 (Studio Baeks 의 디자인 = Studio UI).
- npm 패키지명 `@studio-baeks/studio-ui` 가 이 부모-자식 hierarchy 와 일치 (의도적). 미래 키트도 `@studio-baeks/<kit>` 패턴.
- 외주용 디자인 시스템은 별도 — Studio UI(최소 선택)와 정반대 철학(극한 커스터마이즈)이라 같은 시각 정체성을 공유하지 않는다. 별개 자리.

---

## 2. 확정 워드마크 3

세 마크 모두 **Bricolage Grotesque** 한 타입페이스 위. weight 와 줄바꿈만 다르다. 끝의 마침표 `.` 는 *진짜 글자 마침표* 이고 weight 800 을 상속해 터라코타 정원으로 찍힌다.

### 2.1 Studio Baeks. (부모)

```
Studio Baeks●     ● = terracotta period
```

- 모든 글자 weight **800**

### 2.2 Studio UI. (디자인 시스템)

```
Studio UI●        Studio = weight 450, UI + period = weight 800
```

- `Studio` 는 weight **450** (kind), `UI` 와 마침표는 **800** (name)
- weight 대비가 "Studio = 분류 / UI = 이름" 의 위계를 만든다

### 2.3 @studio-baeks/studio-ui. (npm 패키지)

두 형식 — 자리 폭에 따라 골라 쓴다. 사양은 동일, line break 만 다르다.

**기본 · 2 줄** (slash 뒤 줄바꿈) — npm 페이지·README hero 처럼 세로 여유 있는 자리:

```
@studio-baeks/    ← scope + slash : faint gray
studio-ui●        ← package name : ink, terracotta period
```

**inline · 한 줄** — 좁고 긴 자리(badge 옆·코드 인접·본문 inline):

```
@studio-baeks/studio-ui●
```

- 두 형식 공통 — 전체 lowercase, weight **800**
- scope(`@studio-baeks`) · slash(`/`) 는 faint gray `#a8a29e`
- package name(`studio-ui`)은 ink, 마침표는 terracotta

---

## 3. 공통 토큰 (시스템 정본에서 sampling)

마크는 Studio UI 디자인 시스템의 실제 토큰값을 쓴다 (`packages/studio-ui/src/core/tokens/`).

| 항목 | 값 | 출처 |
|---|---|---|
| 폰트 (display) | Bricolage Grotesque | `tokens/fonts.ts` (display) |
| opsz / wdth | 96 / 100 | variable axis |
| weight — 800 | name · period · npm 전체 | |
| weight — 450 | "Studio" (UI 마크의 kind) | |
| letter-spacing — 워드마크 | −0.045em | |
| letter-spacing — npm | −0.035em | |
| line-height | 0.95 | |
| terracotta (light) | `oklch(0.56 0.165 30)` | accent slot 500, `tokens/accent-slots.ts` |
| terracotta (dark) | `oklch(0.66 0.158 30)` | dark slot 500 |
| ink | `#1a1a1a` | semantic fg, `tokens/colors-semantic.ts` |
| cream (canvas) | `#faf9f7` | surface canvas |
| faint (scope/slash) | `#a8a29e` | |

### 마침표(period) 정원 — 구현 노트

Bricolage 의 `.` 글리프는 *squircle*(둥근 사각형)이라 정원이 안 나온다. 마크에서는 CSS 원으로 직접 그린다:

```css
.dot {
  display: inline-block;
  width: 0.2em;
  height: 0.2em;
  background: var(--terra);      /* oklch(0.56 0.165 30) */
  border-radius: 50%;
  margin-left: 0.03em;
  vertical-align: baseline;
}
```

`em` 단위라 글자 크기에 비례. `vertical-align: baseline` 으로 마침표처럼 baseline 에 앉는다.

---

## 4. README 배너 (확정)

확정 시안 — `reports/2026-05-23-06-53-brand-marks-readme-banner-v3.html` 의 **V6 (Light · Glow Dual)**.

### 구성

- 비율 **3.2 : 1** (≈ 1280 × 400) — GitHub README 폭
- 세 워드마크를 **중앙 정렬** lockup 으로 가로 배치, 사이에 **짧은 hairline 구분선**

```
Studio Baeks●   │   Studio UI●   │   @studio-baeks/
                                      studio-ui●
```

- 좌우 **넓은 안전 여백** (`padding: 0 9cqw`), 중앙정렬이라 좌우 대칭
- 구분선 — `width: 1px`, height `6.2cqw`, `align-self: center` (마크보다 약간 큰 짧은 hairline)
- 배경 — cream 바탕 + **terracotta glow 2 개** (좌상단 + 우하단 대각 대칭), 각 **10%** 농도

```css
.banner-bg {
  background:
    radial-gradient(90% 150% at 6% 8%,  color-mix(in oklch, var(--terra) 10%, transparent) 0%, transparent 52%),
    radial-gradient(90% 150% at 94% 92%, color-mix(in oklch, var(--terra) 10%, transparent) 0%, transparent 52%),
    var(--cream);
}
```

- 마크 크기 (container query 단위) — 워드마크 `4.6cqw`, npm `3cqw`, 구분선 `6.2cqw`

### export 자리

- `1280 × 400` (1x) 또는 `2560 × 800` (2x retina) PNG/SVG 로 export
- 다크 모드 README 자리가 필요하면 V5(Dark · Glow) 를 짝으로

---

## 5. 사용 자리

| 마크 | 쓰는 곳 | 안 쓰는 곳 |
|---|---|---|
| **Studio Baeks.** | 스튜디오 사이트 · product footer/attribution · SNS profile · 명함 · email signature | UI 컴포넌트 안에 직접 |
| **Studio UI.** | studio-ui.bsiku.dev · docs · explorer · demo · app navbar/footer · OG image · 마케팅 | npm 페이지 hero |
| **@studio-baeks/studio-ui.** | npm 페이지 · README hero · install snippet 인접 · API reference · code 자리 | 소셜·마케팅 |

---

## 6. 구현 상태 (2026-05-23 적용)

- **시스템 atom 2 종 추가** — `StudioBaeksLogo` · `StudioUILogo(type=default|npm|npm-inline)`. atoms 30→32. `variant` 는 Text 어휘 흡수(크기 토큰 재사용), 마크 스펙 고정. `web/atoms/brandLogo.css.ts` 공유.
- **app 적용** — `SiteBrand` (전 route 헤더) → `StudioUILogo`. landing footer → npm-inline.
- **README 배너 export 인프라** — `workspace/scripts/banner/{readme,og,export.mjs}` (Playwright 1.60). `pnpm banners` 한 번에 1× + 2× 4 자산. root/package README hero · og:image 자리.
- **1:1 SB 마크** (`app/public/brand-mark.svg` + `favicon.svg`) — 사용자가 figma 에서 hand-draw. S(terracotta) + B(ink) 라이어드 모노그램. terracotta = 시스템 토큰 oklch(0.56 0.165 30), ink = #1a1a1a. fill-rule evenodd 로 B 내부 두 bowl 자리. 정본 자리 = `brand-mark.svg`, favicon 은 같은 자산 복사본.
- **index.html** — favicon link + theme-color(토큰값) + og:image · twitter:card 메타. Bricolage weight 전 범위 로드(로고 "Studio" 450 자리).

## 7. 후속 자리

- **darkmode SB 마크** — 현재 마크의 B 가 ink 라 dark 배경에서 잠김. dark mode browser chrome 대응이 필요해지면 `prefers-color-scheme: dark` 분기로 B 를 cream 으로 swap 한 변종 또는 별도 dark 자산 자리.
- **SB 마크 atom 화** — 현재 자산은 정적 SVG 파일만. 컴포넌트로 컨트롤 (`<StudioBaeksMark size variant />`) 필요해지면 atoms 자리에 추가 (atoms 32→33).

---

## 8. 작업 기록 (시안 round)

이번 브랜딩 작업의 시점 기록 — 같은 날짜 reports 파일들:

- `2026-05-23-05-18-brand-marks-specimen.html` — 1차 시안 (editorial, 기각)
- `2026-05-23-05-30-brand-marks-logos.html` — Studio Baeks 로고 24
- `2026-05-23-05-40-brand-marks-studio-ui-logos.html` — Studio UI 로고 16
- `2026-05-23-05-47-brand-marks-finalists.html` — 01.C + 08.B weight/줄바꿈 변주
- `2026-05-23-05-51-...dot-sizing.html` · `05-54-...period-fix.html` · `05-59-...circle-dot.html` — 마침표 정원 자리
- `2026-05-23-06-04-...responsive-system.html` · `06-07/06-23/06-36-...` — 1:1 마크 시도 (보류)
- `2026-05-23-06-39-brand-marks-final.html` — 워드마크 3 확정 정본
- `2026-05-23-06-45/06-52/06-53-...readme-banner*` — README 배너 round 1~3 (V6 확정)
- `2026-05-23-17-14-brand-mark-square-svg.html` · `17-28-brand-mark-edit.html` · `17-36-brand-mark-handdraw.html` — SB 1:1 마크 시안 (potrace · inline edit · LLM hand-draw — 모두 폐기)
- `2026-05-24-11-49-user-svg.svg` — 사용자가 figma 에서 hand-draw 한 최종 SB 마크 (정본 자산 `app/public/brand-mark.svg` 의 source)
