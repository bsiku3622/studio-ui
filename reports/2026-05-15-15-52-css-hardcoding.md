# css.ts 하드코딩 정리 — 2026-05-15

`workspace/packages/web/src/**/*.css.ts` 53 개 파일의 하드코딩을 조사하고 제거했다.
1 차로 기존 토큰에 치환 가능한 것을 바꾸고, 2 차로 토큰이 없던 자리는 토큰을 신설해
치환했다. 이 문서는 (1) 1 차 치환, (2) 2 차 토큰 신설 + 치환, (3) 의도적으로 남긴
비-토큰 리터럴을 정리한다.

---

## 1. 1 차 — 기존 토큰으로 치환

| 파일 | 변경 전 | 변경 후 |
|---|---|---|
| `atoms/Badge.css.ts` | `fontWeight: 600` | `tokens.text.overline.weight` |
| `molecules/Calendar.css.ts` | `fontWeight: 600` · `letterSpacing: "0.08em"` | `tokens.text.overline.weight` · `tokens.text.overline.tracking` |
| `components/Table.css.ts` | `fontWeight: 600` | `tokens.text.overline.weight` |
| `components/TableOfContents.css.ts` | `fontWeight: 600` · `letterSpacing: "0.08em"` | `tokens.text.overline.weight` · `tokens.text.overline.tracking` |
| `components/TableOfContents.css.ts` | `borderLeftWidth: "2px"` | `tokens.shapes.constants.focusRingWidth` |
| `components/Modal.css.ts` | `zIndex: 100` | `tokens.layout.z.modal` |

근거:

- **overline weight/tracking** — 네 컴포넌트 모두 이미 `text.overline.size` 를 쓰고 있고
  `fontWeight: 600` · `letterSpacing: "0.08em"` 은 `TEXT_VALUES.overline` 의 `weight` ·
  `tracking` 값과 정확히 일치.
- **TOC 활성 border** — `Tabs.css.ts` 가 활성 indicator 두께를 이미
  `tokens.shapes.constants.focusRingWidth` (2px) 로 쓰고 있어 동일 토큰으로 통일.
- **Modal zIndex** — z-tier 시스템은 "literal number 노출 안 함" 을 명시. `zIndex: 100`
  은 명백한 위반이었다. **z-index 값이 100 → 40 으로 바뀐다.** tier 순서상 `toast`(50) 가
  `modal`(40) 위라, 기존 100 은 toast 를 modal 아래로 가리던 버그성 동작이었고 치환으로
  정상화됐다.

---

## 2. 2 차 — 토큰 신설 + 치환

토큰이 없던 자리는 토큰을 신설하고 `theory.md`/`values.md`/시스템 문서를 동기화했다.

### 2-1. `SHAPE_CONSTANTS.overlayBlur` (신설)

`shapes-values.ts` 에 `overlayBlur: "2px"` 추가. overlay backdrop 의 `backdrop-filter`
blur 반경 — 4 개 컴포넌트가 같은 값을 중복하던 자리.

치환: `LoadingOverlay` · `Drawer` · `Modal` · `CommandPalette` 의
`backdropFilter: "blur(2px)"` → `` blur(${tokens.shapes.constants.overlayBlur}) ``.

### 2-2. `motionLoopDurationTokens` (신설)

`core/motions.ts` 에 루프 전용 duration 축 신설 — transition duration (instant~slow)
과 별도 축. `spin: "900ms"` · `pulse: "1400ms"`.

치환: `Spinner` 의 `0.9s` → `tokens.motion.loop.spin`, `Skeleton` 의 `1.4s` →
`tokens.motion.loop.pulse`.

### 2-3. `motion.enter.offset/scale` · `motion.press.offset` (신설)

`MotionToken` 에 optional `offset` · `scale` 추가. `enter` 는 `offset: "0.5rem"` ·
`scale: "0.98"`, `press` 는 `offset: "1px"`. enter 애니메이션 scale 은 사용자 결정에
따라 `0.98` 로 통일 (Popover 0.96 → 0.98).

치환:
- `Toast` keyframe `translateY(8px)` → `` translateY(${tokens.motion.enter.offset}) ``
- `Modal` keyframe `translateY(8px) scale(0.98)` → enter offset/scale 토큰
- `CommandPalette` keyframe `translateY(-8px) scale(0.98)` →
  `` translateY(calc(-1 * ${tokens.motion.enter.offset})) scale(${...enter.scale}) ``
- `Popover` keyframe `scale(0.96)` → `` scale(${tokens.motion.enter.scale}) `` (0.96 → 0.98)
- `Button` `:active` `translateY(1px)` → `` translateY(${tokens.motion.press.offset}) ``

### 2-4. `TEXT_TRACKING` 축 (신설)

`text-values.ts` 에 chrome 라벨 letterSpacing 축 신설 — variant 내장 tracking 과 직교.
`tight: "0.02em"` · `wide: "0.06em"`.

치환: `Badge` · `Kbd` `letterSpacing: "0.02em"` → `tokens.text.tracking.tight`,
`Table` `"0.06em"` → `tokens.text.tracking.wide`.

### 2-5. `LAYOUT_CHROME` 추가

`layout-values.ts` 의 `LAYOUT_CHROME` 에 `sectionContainerMaxWidth: "72rem"` ·
`tooltipMaxWidth: "20rem"` 추가.

치환: `Section` `maxWidth: "72rem"` → `tokens.layout.chrome.sectionContainerMaxWidth`,
`Tooltip` `maxWidth: "20rem"` → `tokens.layout.chrome.tooltipMaxWidth`.

### 2-6. `ATOM_INTRINSIC.radioDot` (신설)

`shapes-values.ts` 에 `radioDot: "0.5rem"` 추가. `Dot` atom 의 `dot` 과 값은 같으나
의미상 별도 자리 (결합 방지).

치환: `Radio` 의 inner dot `width/height: "0.5rem"` → `tokens.shapes.atom.radioDot`.

### 동기화한 문서

- `build/values.md` — § 4.3 overlayBlur, § 4.4 radioDot, § 5.3 TEXT_TRACKING(신설),
  § 6.3 loop duration(신설) · § 6.4 motion offset/scale, § 7.9 layout chrome 2 항.
- `build/systems/motion.md` — loop primitive · `MotionToken` offset/scale · 토큰 수
  14 → 16 · layer 표 · 다이어그램.
- `build/systems/shape.md` — Typography Axis 에 `TEXT_TRACKING` 항.
- `theory.md` — 영향 없음 (5 시스템 quint 구조 차원의 변경이 아님).

---

## 3. 의도적으로 남긴 비-토큰 리터럴 (정상)

아래는 *디자인 토큰이 아니라* CSS 구조값 또는 의도적 리터럴이라 그대로 둔다:

- **구조 리터럴** — `width/height: "100%"`, `borderRadius: "50%"`, `flexShrink: 0`,
  `borderWidth: 0`, `opacity: 0/1`, `lineHeight: 1`, `inset: 0`, keyframe `%`,
  `translateX(-50%)`, Drawer 의 `translateX/Y(±100%)` (화면 밖 시작점) 등.
- **viewport units** — overlay 의 `90vw` · `85vh` · `10vh` · `50vh`, TableOfContents
  의 `calc(100vh - ...)`. 화면 비율 기준 배치라 rem 토큰과 무관.
- **`atoms/Code.css.ts`** `fontSize: "0.9em"` · `paddingY: "0.125em"` — inline code 는
  *주변 텍스트에 상대적*이어야 하므로 `em` 이 의도. rem 절대 토큰으로 바꾸면 안 됨.
- **`atoms/Skeleton.css.ts`** keyframe `opacity: 0.55` (pulse 최저점) — 루프 keyframe
  내부의 시각 깊이값. 단일 사용처라 토큰화 이득이 없어 keyframe 리터럴로 둠.
- **`molecules/Calendar.css.ts`** `opacity: 0.6` (outside-month 흐림) — 단일 사용처
  dimming. dimming opacity 토큰군이 생기면 그때 편입.
- **mask gradient 의 `black`/`transparent`** (`TableOfContents`) — mask 알파 채널값이지
  실제 색이 아님.

---

## 4. 범위 메모

- `styles/theme.css.ts` 는 토큰을 *emit 하는* 자리라 조사 대상에서 제외.
- `tokens/*-values.ts` 가 들고 있는 리터럴 (`SHADOW_VALUES` 의 `rgba(...)` 등) 은 토큰
  정의 파일 자체(= single source) 이므로 하드코딩이 아님.
- 검증 — `pnpm build` · `pnpm typecheck` · `pnpm test` (98 tests) · `pnpm lint` 모두 통과.
