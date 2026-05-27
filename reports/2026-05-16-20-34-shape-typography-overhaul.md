# 2026-05-16 — Shape · Typography Overhaul

이 세션은 토큰 시스템의 두 갈래 — **Shape 마이그레이션 마무리** 와 **Typography 성숙화** — 를 끝내고, 그 위에 **Shape ratio bucket 재설계**, **radius 비대칭 split**, **Avatar/Dot 흡수** 까지 얹은 뒤, 코드와 5개 문서를 완전히 동기화한 기록이다. 작업 순서대로 *무엇을* · *왜* · *어떻게* 를 남긴다.

---

## 0. 한 장 요약

| 단계 | 결과 |
|---|---|
| API 경계 정리 | `tokens/index.ts` — `AvatarSize` export 제거, `ShapeIntent`·`TextTracking` 추가, resolver 헬퍼(`isResponsiveObject`·`eachBreakpoint`) 비공개화 |
| Phase 1 — Shape 소비자 마이그레이션 | ~191 줄 5 카테고리 mechanical 변환 (paddingInline·flat padding/height·radius nested·layout ladder) |
| Phase 2 — Typography 구조 리팩터 | `text.ts` 3축 재구성 · Heading→Text 흡수 · weight 토큰화 · body responsive 시스템화 |
| ratio bucket 재설계 | loose/tight/standalone 3 bucket — intent 가 bucket 결정. 전 ladder 값 재계산 |
| radius 비대칭 split | interaction 단일 6px · layout 3단 (10/14/18) |
| Avatar/Dot 흡수 | Avatar→height.interaction · Dot+icon→`dot` axis 통합. standalone 은 shadow 만 남음 |
| 문서 동기화 | theory · shape · spec · values · tokens-architecture report 5종 현재 구조 sync |

검증: 매 단계 `pnpm typecheck`(3 패키지) · `pnpm build` · `pnpm lint`(no-warnings) · `pnpm test`(98) 전부 통과.

---

## 1. 토큰 공개 API 경계 정리

세션 시작 시 두 가지 불균형 지적에서 출발:

1. **`isResponsiveObject`/`eachBreakpoint` 가 public** — resolver 내부 헬퍼인데 `tokens/index.ts` 가 외부 노출. 가드(`typeof === "object"`)가 느슨하지만, `ResponsiveValue<T>` 의 `T` 가 항상 string union/boolean 이라는 시스템 invariant 가 false positive 를 막아준다 → **가드는 그대로, export 만 제거** (silent-misuse 표면 차단).
2. **type export 불균형** — `AvatarSize` 는 노출, 같은 급 `ShapeIntent`·`TextTracking` 은 비노출.

**결정 (비대칭 방향):**
- **시스템 축 타입은 더 노출** — `ShapeIntent`·`TextTracking` 추가 (Shape·Text 시스템의 공개 vocabulary).
- **atom intrinsic 타입은 덜 노출** — `AvatarSize` export 제거. atom intrinsic 을 public API 로 안정화하면 미래 흡수가 BC break. 컴포넌트 size prop type 은 `AvatarProps['size']` 로 접근 가능하니 손실 없음. `Avatar.tsx` 의 import 경로를 `../tokens` → `../tokens/shapes` 로 직접화.

**Why:** 마이그레이션 전일수록 루트 공개면을 일관되게 잡아야 소비자가 내부 경로 import 나 수동 union 복제를 안 한다.

---

## 2. Phase 1 — Shape 토큰 소비자 마이그레이션 (~191 줄)

이전 세션에서 `tokens/shapes.ts`·`layout.ts` 구조는 바뀌었으나 소비자 ~191 줄이 stale (빌드 실패 자리). 37 파일 5 카테고리 mechanical 변환:

| 변환 | 줄 |
|---|---|
| `shapes.paddingInline.<size>` → `padding.<size>.interaction` | 44 |
| `shapes.padding.<size>` (flat) → `padding.<size>.layout` | 79 |
| `shapes.height.<size>` (flat) → `height.<size>.interaction` | 30 |
| `shapes.radius.{layout,interaction}.<size>` → `radius.<size>` | 28 |
| `layout.{width,height}.<xs..xl>` → `shapes.{width,height}.<size>.layout` | 10 |

**의도 판정:** flat `padding.<size>` 사용처를 전수 확인 — 전부 container/positioning 자리라 일괄 `.layout` 매핑이 visual parity 유지. flat `height.<size>` 도 전부 chrome 자리라 `.interaction`.

수동 보정 2 자리 (bracket notation — perl 정규식이 못 잡음): `DataTable.tsx` `width[w]`, `FoundationPage.tsx` `height[s]`.

---

## 3. Phase 2 — Typography 구조 리팩터

### 3.1 진단 — Shape 대비 미성숙 9 자리

Shape 가 의식적 구조화(intent split·address 통일·override 5종 명시)를 거친 반면 Text 는: 변형 어휘가 Heading/Text 컴포넌트로 갈라짐 · clamp chain hand-coded · body responsive 가 theme.css.ts hardcode · tracking namespace 가 variant 와 평행 · weight 가 컴포넌트 hardcode · chrome text 묶음 분산 · default fg/transform 표현 부재 등.

### 3.2 결정 — 1차 세 자리 + 2·3차

사용자와 합의:
1. **Heading→Text 통합** — 8 variant 단일 어휘. 시각 위계(`variant`) ⟂ 의미 태그(`as` — span·p·label·div·h1~h6). `level` prop 폐기 (as 흡수).
2. **tracking namespace 분리** — `text.{variant}` flat → `text.variant.{name}` segment 추가. `text.weight`·`text.tracking` 와 평행.
3. **weight 토큰화** — `TEXT_WEIGHT = {normal:400…bold:700}`. 컴포넌트 hardcode 매핑 제거.
4. **clamp/responsive 시스템화** — `TEXT_VARIANT_BASE`(mobile base) + `TEXT_VARIANT_RESPONSIVE`(viewport override 가 필요한 variant만, CSS var 없이 theme.css.ts 가 `@media` 직접 emit).
5. **chrome text(shape.fontSize)는 별도 축 유지** — interactive 묶음 (Button paddingX 와 함께 변함). text variant 의 컨텐츠 위계와 다른 결정 단위.

### 3.3 구현

- `text.ts` 재구성 — `TEXT_VARIANT_BASE`/`TEXT_VARIANT_RESPONSIVE`/`TEXT_WEIGHT`/`TEXT_TRACKING`/`TEXT_TRANSFORM`/`TEXT_DEFAULT_FG`.
- `tokens.text` = `{ variant, weight, tracking }` 3 축.
- `theme.css.ts` Pass 1 (`text-variant-*`·`text-weight-*` emit) + Pass 4 (variant class + `TEXT_VARIANT_RESPONSIVE` 순회로 @media 자동 emit, body hardcode 제거).
- `Text.tsx` 재작성 (8 variant 흡수, `as` 확장, `tokens.text.weight[weight]` 인라인), `Heading.tsx` 삭제.
- `<Heading>` 호출 32 파일 ~190 자리를 perl slurp 으로 `<Text … as="h{level}">` 변환, import 정리.
- export 정리 — `TextWeight` 추가, `Heading*` 제거.

---

## 4. Typography 값 — chrome text ladder

FoundationPage 데모에서 `fontSize` xs=6px 가 "텍스트가 아니다" + 스텝 비대칭(6→10→13 / 13→20→29) 발견.

**측정 결과 ratio 두 패밀리가 이미 잠재** — 대부분 rung ×1.5, fontSize 만 ×1.12.

**결정:** chrome text min=11, md=13 anchor 동결, "13 고정 · 좁게" → **`11/12/13/15/17`**. chrome text 는 *인터랙티브 글자* 라 text variant 처럼 극적으로 안 커진다 (11~17 좁은 위계).

---

## 5. Shape ratio bucket 재설계 (핵심)

FoundationPage 시각화에서 "ladder 극단 대비가 너무 크다" 직감. 사용자가 ratio 를 2종으로 좁히자고 제안 → `/discuss`.

### 5.1 용어 확정

| bucket | rung | xs→xl span | 성격 |
|---|---|---|---|
| **loose** | ×1.5 | ×5 | 극단이 실제로 쓰이는 축 |
| **tight** | ×1.12 | ×1.57 | 5단이 미세 위계인 축 |
| **standalone** | hand-set | — | ratio 안 맞는 자기 값 |

### 5.2 핵심 결정 — ratio 는 intent 의 함수

`/discuss` 에서 정리: ratio 가 axis 가 아니라 **intent** 를 따라간다 — `interaction → tight`, `layout → loose`. intent split 축(height·width·padding)은 자동 결정, flat 축만 성격 배정 (fontSize·dot → tight chrome, gap → loose 큰 변동). anchor(md)는 컴포넌트 default 동결. layout-size 축(height·width.layout)은 default 없어 endpoint-driven.

### 5.3 최종 ladder 값

```
                  xs    sm   md◀anchor  lg    xl    bucket
height.interaction 26    28   32        36    40    tight
height.layout      64    96  144       216   320    loose (endpoint)
width.layout       72   108  160       240   360    loose (endpoint)
padding.interaction 10   11   12        13    15    tight
padding.layout      8    12   16        24    36    loose
gap                 8    12   16        24    36    loose
fontSize           11    12   13        15    17    tight
dot                13    14   16        18    20    tight
```

**`height.interaction` 16/24/32/48/72 → 26/28/32/36/40** — 괴물값 소멸, "큰 CTA 도 40px" 의 calm 인격. 사용자가 본 "차이 너무 큼" 문제 해결.

---

## 6. radius — 비대칭 split

`/discuss` 후속. radius 는 size 비례가 *interaction 에선 안 보이고 layout 에선 보인다* (절대값 4~18px, 작아서 chrome 차이 비가시).

**결정 (비대칭):**
- **`radius.interaction` = 단일 6px** — chrome 범위 size 차이 비가시 → ladder 제거 (최소 선택).
- **`radius.layout` = 3단** — `sm 10 / md 14 / lg 18`. 큰 surface 일수록 radius 가 커야 "한 호흡" 곡선 유지.

`SHAPE_RADIUS = { interaction: "0.375rem", layout: {sm,md,lg} }` — mixed tree. `walkValues`/`buildVarTree` 가 string leaf + nested 자동 처리 → `--shape-radius-interaction` · `--shape-radius-layout-{sm,md,lg}`. Box `radius` prop = `radius.layout` (`RadiusLayoutSize`). 소비자 의미 분류 remap: interactive→interaction 단일, container→layout.{단계}.

---

## 7. Avatar · Dot — standalone 흡수

"standalone 자리 최소화" 원칙의 연장.

- **Avatar** — `AVATAR_VALUES` 삭제 → `height.interaction` (5단 26~40px). `AvatarSize = ShapeSizes`.
- **Dot** — `DOT_VALUES` 삭제. `icon` axis → **`dot`** rename (사용자가 "입에 붙는" 이름으로 `dot` 선택). `dot` axis 가 Icon·Dot·Spinner·ProgressRing·IconButton 공용 (tight 13~20px). Badge 내부 dot → `dot.xs`.

**결과:** standalone bucket 이 `shadow` 하나만 남음 — 최소화 목표 달성.

---

## 8. 문서 동기화 (5종)

코드↔이론 동기화. 사용자가 "shape docs 전체 sync" 명시 — radius 뿐 아니라 restructure 전체가 stale 이었음.

| 문서 | 변경 |
|---|---|
| `values.md` | fontSize·height·width·padding·radius·dot 표 전면 갱신. radius 비대칭 절. §4.5 "자기 ladder 없음" 절 삭제(부재 문서화 = noise) |
| `systems/shape.md` | **전면 재작성** — 옛 5축 framing → ratio bucket·intent split·flat·radius 비대칭·Avatar/Dot 흡수·Text 8변형·파일명·Width/Height Layout 이관 |
| `spec.md` | radius mixed tree·paddingInline 제거·text.variant·emit pass 주석 갱신 |
| `theory.md` | §3 Shape 책임 어휘·Heading 폐기·Primitives 6→5·§7 수치(22→26·48→40) + **intent split / ratio bucket "왜" 2절 신규** |
| `tokens-architecture` report | §7 Shape 전면 재작성·§8 Text 보강·요약/tokens/사용패턴/미해결 갱신 |

FoundationPage 데모도 동기화 — Shape 카드에 loose/tight/flat 배지, radius 데모 박스 36→64px (lg 곡선 가시화), Avatar/Dot 행 제거 후 Dot axis 통합 행.

---

## 9. 미해결 / 결정 보류

- **`interaction`/`layout` intent 어휘** — 사용자가 "꽤 마음에 든다"며 **당분간 확정 유지**. 가칭 아님. 단 5문서에 "naming 확정 시 재동기화" 단서 박힘 — 정말 바꿀 때만 함께 갱신.
- **atom intrinsic 흡수** — radioDot·toggleWidth·spinnerBorderWidth·badgePaddingX 점진 흡수 후보 (shapes.ts §7.7 주석).
- **chrome text 묶음 확장** — 현재 fontSize 만. 향후 weight·lineHeight·tracking 까지 chrome text 묶음 후보 (Shape 성숙화 의제).
- **h4 자리** — h4(14~15px)가 body(13~14px)와 거의 겹쳐 위계 한 칸 값을 못 함. 값 결정 미착수 (구조만 완료).

---

## 10. 검증 종합

매 단계 green:

- `pnpm typecheck` — core·web·demo 3 패키지 통과
- `pnpm build` — core·web·demo 빌드 통과
- `pnpm lint` — `--max-warnings 0` 통과
- `pnpm test` — core 20 + web 78 = **98 테스트 통과**

코드 변경 0줄인 문서 단계도 빌드 영향 없음 확인. dev 서버는 검증용 백그라운드 (산출물 아님).
