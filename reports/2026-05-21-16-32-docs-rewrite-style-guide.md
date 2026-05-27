---
title: Studio UI Docs Rewrite — Style Guide
section: Reports
status: binding
---

# Studio UI Docs Rewrite — Style Guide

이 문서는 Studio UI public docs 를 다시 쓰는 에이전트가 글을 쓰는 동안 그대로 참조하는 규약이다. 규칙은 단정형이며, 예시는 한국어로만 둔다. 기존 docs (`docs/overview/philosophy.md`, `docs/overview/theory.md`) 가 이미 잘하고 있는 것을 규칙으로 굳히고, 흔들리는 자리만 새로 잡는다.

## 1. Voice & tone

1. **평서문 (다/이다) 통일.** 존댓말·반말 섞지 않는다. 기존 docs 전체가 평서문이다.
   - 좋음: `Studio UI 는 첫 번째 디자인 시스템이다.`
   - 나쁨: `Studio UI 는 첫 번째 디자인 시스템입니다.`

2. **"you / 당신 / 여러분" 쓰지 않는다.** 독자를 부르지 않고 사실을 진술한다. 행동 지시가 필요하면 명령형 ("~한다", "~하지 않는다").
   - 좋음: `padding 값을 새로 만들지 않는다.`
   - 나쁨: `당신은 padding 값을 직접 만들면 안 됩니다.`

3. **기술 용어는 영어 원형 유지.** `token · primitive · variant · Provider · Box · OKLCH · rem` 같은 시스템 어휘는 음역하지 않는다. 영어와 한국어 사이 조사는 자연스럽게 붙인다 (`Box 가`, `Token 을`).
   - 좋음: `Provider 는 isDark 와 primaryColor 를 1 회 결정한다.`
   - 나쁨: `프로바이더는 이즈다크와 프라이머리컬러를 한 번 결정한다.`

4. **추상 부사·형용사 금지.** "적절히 · 효율적으로 · 강력하게 · 유연하게" 같은 비어 있는 말을 쓰지 않는다. 대신 수치, 경계, 메커니즘을 적는다.
   - 좋음: `Button 의 default size 는 md 다.`
   - 나쁨: `Button 의 size 는 적절히 선택할 수 있다.`

5. **결정 → 이유 순서.** 결론을 먼저 쓰고 근거를 뒤에 붙인다. 기존 docs 의 핵심 리듬이다.
   - 좋음: `이 정체성은 끌 수 없다. PPT 처럼 medium 이 다르면 별도 패키지가 자기 정체성을 가져야 하기 때문이다.`

6. **명령형은 시스템이 강제하는 자리에만.** 절대 규칙·금지·체크리스트는 명령형. 설명·개념·맥락은 단정 평서문.
   - 명령형 예: `raw hex 를 직접 주입하지 않는다.`
   - 평서문 예: `토큰은 4 layer 로 쌓인다.`

7. **번역투 차단.** `~에 의해 · ~될 수 있다 · ~에 대해서는 · ~을 가진다 · ~을 사용하여` 를 의식적으로 피한다.
   - 좋음: `Box 가 className 을 적용한다.`
   - 나쁨: `className 은 Box 에 의해 적용될 수 있다.`

8. **확신은 표현하되 자랑하지 않는다.** "이것이 정본이다", "그 외 자리는 없다" 같은 단호한 문장은 쓴다. "강력한 · 혁신적인 · 차세대" 같은 marketing 어휘는 쓰지 않는다.

9. **한 줄 aside 는 허용된다.** 문단의 끝이나 사이에, 한 줄로 결론을 응축하는 잡지 표제식 문장은 Editorial 정체성의 일부다. 남용하지 않는다 — 페이지당 1~2 회.
   - 예: `이 식 안에서 정할 것은 컴포넌트마다 위 prop 뿐이다.`

10. **느낌표·물음표 금지.** 헤딩에도 본문에도. 물음표는 인용된 발화 안에서만.

11. **디자인 의도는 "왜" 한 문장으로 굳힌다.** 길게 설명하지 않는다. 의도를 한 문장으로 못 쓰면 의도가 흐릿한 것이다.
   - 좋음: `결정의 자유도를 줄인 만큼 일관성을 얻는다.`

12. **자기 참조 메타 문장 금지.** "이 페이지에서는 ~ 을 다룬다" 같은 안내 대신, 첫 문단이 곧 본론이 되도록 쓴다.

## 2. Sentence-level rules

- **주술 호응 확인.** 주어가 길어질 때 술어와 어긋나기 쉽다.
  - 좋음: `토큰은 4 layer 로 쌓인다.`
  - 나쁨: `토큰의 구조는 4 layer 로 쌓여 있는 모습으로 되어 있다.`

- **조사 정확하게.** `를/을 · 가/이 · 는/은 · 와/과` 받침 규칙. 영어 단어 뒤 조사도 *영어 발음 기준 받침* (`Box 를`, `Stack 을`, `variant 가`, `Provider 는`).

- **한 문장 한 개념.** 두 개 이상의 결정을 한 문장에 묶지 않는다. "그리고 · 또한 · 한편" 으로 이어지면 끊는다.
  - 좋음: `Color 토큰은 core 에 있다. Shape 토큰은 web 에 있다.`
  - 나쁨: `Color 토큰은 core 에 있고, Shape 토큰은 web 에 있으며, Motion 은 core 에서, Layout 은 web 에서 다룬다.`

- **호흡.** 평균 25~60자. 35자 미만 단문이 3연속이면 답답하고, 80자 초과가 3연속이면 숨막힌다. 단문과 중문을 섞는다.

- **수동태 피한다.** `~된다 · ~되어진다 · ~에 의해 결정된다` 대신 능동.
  - 좋음: `Provider 가 isDark 를 결정한다.`
  - 나쁨: `isDark 는 Provider 에 의해 결정된다.`

- **지시어 명확화.** `이 · 그 · 해당 · 위의` 가 가리키는 대상이 한 문장 안에서 일의적이어야 한다. 모호하면 명사를 다시 쓴다.
  - 나쁨: `이것은 그것의 결과다.` (무엇이 무엇의?)
  - 좋음: `Provider 는 이 두 값을 한 번만 결정한다.`

- **쉼표 절제.** 한 문장에 쉼표 3 개 이상이면 끊을 자리다. 나열은 `·` 또는 줄바꿈 bullet 으로.
  - 좋음: `색 · 간격 · 모서리 · 시간 — 모든 시각 값은 한 곳에 정의된다.`
  - 나쁨: `색과, 간격과, 모서리, 그리고 시간 등, 모든 시각 값은, 한 곳에 정의된다.`

- **부사 점검.** `매우 · 정말 · 아주 · 굉장히 · 대단히` 는 거의 항상 삭제 가능하다.

- **용어 일관성.** 한 페이지 안에서 `토큰 / 토큰 객체 / 토큰값` 을 섞지 않는다. glossary 의 정본 표기 한 가지만 쓴다.

- **숫자·코드 표기.** prop 값, 토큰 키, 컴포넌트 이름은 backtick (`` ` ``). 수치는 단위 붙여서 (`32px`, `1rem`, `768px`).

## 3. Paragraph rhythm

- **문단 길이 2~5 문장.** 6 문장 넘어가면 끊는다. 1 문장 문단은 강조용으로만, 페이지당 2~3 회.
- **새 문단 = 새 결정 / 새 관점.** 같은 결정을 부연하는 문장은 같은 문단.
- **선호 내부 흐름** — `핵심 결론 → 왜 이렇게 굳혔나 → 어떻게 작동하나 → 어디까지 / 어디 밖인가 → 인접 결정으로의 연결`. 모든 문단이 다섯 자리를 다 채울 필요는 없다. 자리만 이 순서.
- **bullet 으로 떨어지는 항목은 문단으로 잇지 않는다.** 3 항목 이상 평행하면 bullet.

좋은 4 문장 문단 예시:

> 컴포넌트 prop 은 의미와 형태로 가른다. 의미는 사용하는 사람이 정한다 — `color · variant · status` 가 자리다. 형태는 시스템이 `size` 하나로 일괄 결정한다 — padding · radius · fontSize 가 거기에 묶인다. 결정의 자유도를 줄인 만큼 일관성을 얻는다.

(결론 → 어떻게 갈라지나 → 어떤 자리가 어디로 → 의도. 호흡이 짧고 길고 짧고 짧다.)

## 4. Section ordering & IA

페이지 유형마다 정해진 흐름을 따른다. 모든 자리를 채울 필요는 없지만 순서는 지킨다.

### Foundations 페이지 (Color · Shape · Motion · Interaction · Layout)

1. **Philosophy** — 이 시스템이 *왜* 별개의 시스템인가. 한 문단.
2. **Mental model** — 이 시스템이 다루는 것 / 다루지 않는 것의 경계. 표 또는 짧은 bullet.
3. **System** — 시스템 내부 구조 (예: Color 의 surface vs accent vs status 구분, layer L0~L3).
4. **Tokens 참조** — 수치 정본은 `docs/tokens/` 에 있다. 여기서는 anchor 상수만 인라인하고 정본 링크.
5. **Best practices / Pitfalls** — 자주 깨지는 자리. do/don't 짝.

### Library 페이지 (Primitives · Atoms · Molecules · Components · Templates)

1. **What is this layer** — 한 문장 정의 + raw HTML 허용 여부.
2. **When to use** — 다음 레이어로 넘어가는 경계.
3. **Anatomy** — 구성 부품 (해당되면). prose 안에 트리.
4. **API surface** — prop 표. variant · size · color 같은 시스템 prop 은 glossary 표기.
5. **Composition examples** — 실재 API 만. 2~4 개.
6. **Common pitfalls** — 잘못 쓰면 시스템 규칙을 깨는 자리.

### Get-started 페이지 (Install · Provider Setup · Your First Screen · Use AppShell · Do/Don't)

1. **Goal** — 이 페이지를 끝내면 무엇이 작동하나. 1~2 문장.
2. **Prereqs** — 필요한 의존, 버전, 환경.
3. **Step-by-step** — 번호 매긴 단계. 각 단계는 명령형 한 줄 + 코드 블록 + 결과 한 줄.
4. **Verification** — 어떻게 보이면 성공인가.
5. **Next** — 이어지는 페이지로 링크.

## 5. Headings

- **H1 한 개.** 페이지 최상단, frontmatter 의 `title` 과 동일.
- **H2 가 주 구조.** "Sections" 라고 부르는 자리.
- **H3 는 하위 개념.** H2 안에서만.
- **H4 이상 금지.** 단, reference 표나 prop 카탈로그처럼 평면 나열이 명백한 자리에서만 H4 허용.
- **헤딩은 명사구 또는 짧은 서술어.** 문장도 질문도 아니다.
  - 좋음: `## Token layers (L0–L3)`
  - 좋음: `## The five hard rules`
  - 나쁨: `## 토큰은 어떻게 쌓이는가?`
  - 나쁨: `## 토큰을 정의해봅시다`
- **한 페이지 내 헤딩 표기 일관.** 영어 / 한국어 섞을 수 있지만 같은 레벨에서는 같은 언어를 유지한다.

## 6. Code blocks & prose-code interleaving

- **개념이 먼저, 코드는 뒤.** 코드 블록 직전에 *이 코드가 무엇을 보여주는가* 한 문장이 있어야 한다. 이미 본문이 충분히 설정한 자리에서는 생략 가능.
- **import 경로는 published 형식.** `@studio-ui/web`, `@studio-ui/core`. 상대 경로 (`../../atoms/Button`) 금지.
- **실재 API 만.** `reports/2026-05-21-16-37-docs-rewrite-code-truth.md` 가 확인한 prop 만 예시에 등장한다. 없는 prop · 가공 prop 을 만들지 않는다.
- **주석 짧게.** 한국어 주석 허용. 한 줄 5~15 자 안.
- **언어 태그.** ``` ```tsx ``` / ``` ```ts ``` / ``` ```bash ``` / ``` ```css ```. 빈 fence 금지.
- **출력·결과 블록.** 명령 결과나 토큰 정의는 별도 fence 로 분리.
- **인라인 코드.** prop 이름·값·파일 경로·CSS 변수명은 backtick.

## 7. Lists, tables, callouts

- **Bullet vs prose.**
  - 평행한 3 항목 이상 → bullet.
  - 2 항목 또는 인과·순서 관계 → prose.
- **Table.** 3 개 이상의 항목을 2 개 이상의 축으로 비교할 때. 1 축 비교는 bullet.
- **Callout / blockquote.** `>` 인용 블록은 *정본 정의 · 절대 규칙 · 시스템 차원의 한 줄 명제* 에 한해. 페이지당 1~2 회 이하.
- **Emoji 금지.** ⚠️ 💡 ✅ ❌ 같은 emoji callout 쓰지 않는다. 필요하면 평문 `Note:` 또는 인용 블록.
- **Do/Don't 패턴.** 짝이 명확할 때만. 좋음 / 나쁨 2 줄로 짧게.

## 8. Terminology glossary (binding)

같은 페이지·다른 페이지 사이에서 동일 개념의 표기를 다음으로 고정한다. 기존 docs 가 이미 따르고 있으면 그대로, 흔들리면 아래 표기로 통일한다.

| 개념 | 정본 표기 | 비고 |
|---|---|---|
| 디자인 시스템 | `디자인 시스템` | 띄어쓰기 유지 |
| Studio UI | `Studio UI` | 두 단어 |
| Studio Baeks | `Studio Baeks` | |
| Modern Editorial & Quiet Cream | `Modern Editorial & Quiet Cream` | 대소문자 · `&` · 띄어쓰기 고정. 정체성 이름. |
| Beautiful DX | `Beautiful DX` | 경험적 정체성 이름 |
| 토큰 | `토큰` | "토큰값 · 토큰 객체 · 토큰들" 금지. 복수는 문맥으로. |
| 레이어 | `레이어` | "층 · 계층" 금지 |
| 패키지 | `패키지` | "팩키지" 금지 |
| Primitive | `Primitive` | 영어. 한글 음역 금지. 복수는 `Primitives`. |
| Atom | `Atom` / `Atoms` | |
| Molecule | `Molecule` / `Molecules` | |
| Component | `Component` / `Components` | 레이어 이름일 때 대문자. 일반 "컴포넌트" 는 한국어 그대로. |
| Template | `Template` / `Templates` | |
| Provider | `Provider` | |
| StudioUIProvider | `StudioUIProvider` | 한 단어 |
| ToastProvider | `ToastProvider` | |
| Box · Stack · Inline · Grid · Text | 각각 그대로 | 5 Primitives |
| variant | `variant` | 영어 소문자 |
| color | `color` | prop 이름일 때 소문자 |
| status | `status` | |
| size | `size` | |
| solid · tonal · plain · outline · ghost | 그대로 영어 소문자 | variant 5 단 |
| terracotta · rust · mustard · sage · mauve · teal · sky · stone | 영어 소문자 | accent 8 색 |
| canvas · subtle · elevated · overlay | 영어 소문자 | surface 4 자리 |
| primary | `primary` | alias |
| OKLCH | `OKLCH` | 대문자 |
| rem | `rem` | 소문자. `REM` 금지. |
| isDark | `isDark` | camelCase |
| primaryColor | `primaryColor` | |
| 정본 | `정본` | "SSOT" 는 첫 등장 시 `정본 (SSOT)` 한 번만 병기, 이후 `정본`. 기존 docs theory.md 의 표기. |
| 절대 규칙 5 | `절대 규칙 5` | 띄어쓰기 유지 |
| ShapeSizes ladder | `ShapeSizes ladder` | 영어 그대로 |
| medium | `medium` | 영어 소문자. "미디엄" 금지. |
| viewport | `viewport` | 영어 소문자 |
| viewport parity | `viewport parity` | |
| mobile · tablet · desktop | 영어 소문자 | breakpoint 이름 |
| codegen | `codegen` | 한 단어 |
| resolver | `resolver` | 소문자 |
| className | `className` | camelCase |
| dark mode | `dark 모드` | "다크모드" 한 단어 금지. 기존 docs 표기. |
| light mode | `light 모드` | |

기존 docs 의 혼용을 만나면:
- `SSOT` 단독 → `정본` 으로 통일 (theory.md 가 `정본(SSOT)` 형식).
- `토큰값 / 토큰 객체` → `토큰` 으로 통일.
- 한글 음역 (`프리미티브 · 박스 · 프로바이더`) → 영어 원형.

## 9. Anti-patterns (do not produce)

다음 패턴은 발견 즉시 다시 쓴다.

- **AI 접속사 남발.** "Furthermore · Additionally · Moreover · 더 나아가 · 또한 · 게다가" 가 한 페이지에 3 회 이상이면 문단 구조가 잘못된 것이다.
  - 나쁨: `또한, 토큰은 한 곳에 정의된다. 게다가, 컴포넌트는 그 값을 참조한다.`
  - 좋음: `토큰은 한 곳에 정의된다. 컴포넌트는 그 값을 참조한다.`

- **빈 verbiage.** "위에서 설명한 바와 같이 · 앞서 언급했듯이 · 잘 알려진 것처럼" — 모두 삭제.
  - 나쁨: `앞서 설명한 바와 같이, Provider 는 1 회 결정한다.`
  - 좋음: `Provider 는 1 회 결정한다.`

- **자기 참조 메타.** "이 페이지에서는 ~ 을 다룬다 · 본 문서는 ~ 을 설명한다."
  - 나쁨: `이 문서는 Color 시스템을 설명합니다.`
  - 좋음: (바로 본론) `Color 시스템은 색의 정의·의미·변형·모드 전환을 맡는다.`

- **마무리 문장.** "이상으로 Color 를 살펴보았다 · 지금까지 X 를 알아봤다." 마지막 문단은 결론 또는 인접 페이지 링크로.
  - 나쁨: `지금까지 토큰 구조에 대해 알아보았다.`
  - 좋음: (마지막 줄 = Next 링크) `이어지는 내용 → [Color Tokens](../tokens/color.md).`

- **수동·번역투.** "~에 의해 결정될 수 있다 · ~에 대해 고려되어야 한다."
  - 나쁨: `색은 Provider 에 의해 결정될 수 있다.`
  - 좋음: `Provider 가 색을 결정한다.`

- **인사·환영.** "환영합니다 · 안녕하세요 · Studio UI 에 오신 것을 환영합니다."

- **자기 칭찬.** "강력한 · 혁신적인 · 차세대 · 최첨단 · 직관적인 · 우아한." 형용사 강조 대신 사실 진술.
  - 나쁨: `우아하고 직관적인 API 를 제공한다.`
  - 좋음: `prop 은 의미와 형태로 가른다.`

- **불필요한 비유.** "마치 ~ 처럼 · ~ 와 같이." 시스템 정체성을 비유로 풀어내는 한 줄 (`한 권의 잡지처럼`) 은 허용. 매 문단의 비유는 금지.

- **"~ 할 수 있습니다" 가능형 남발.** 가능을 강조하지 않는다. 사실을 적는다.
  - 나쁨: `size prop 으로 크기를 조절할 수 있다.`
  - 좋음: `size 가 padding · radius · fontSize 를 함께 결정한다.`

- **의미 없는 transition.** "그렇다면 · 이제 · 그래서" 가 매 문단 첫머리에 붙으면 삭제.

- **불릿 안 풀어쓴 verbatim 반복.** 본문에 적은 내용을 bullet 으로 다시 같은 표현으로 적지 않는다. bullet 은 *축약 또는 새 자리*.

## 10. Editorial identity cues

산문으로 "Modern Editorial & Quiet Cream" 정체성을 전한다.

- **절제.** 한 문장에 한 결정. 부사·형용사 적게.
- **자신감, 자랑 없이.** "X 가 정본이다 · X 외 자리는 없다" 같은 단호한 평서문은 쓴다. "최고의 · 가장 강력한" 은 쓰지 않는다.
- **한 줄 aside.** 문단 끝의 1 줄 응축 문장 — 잡지 표제처럼. 페이지당 1~2 회.
- **사실 진술 > 형용사 강조.** `Button 의 default size 는 md 다` 가 `Button 은 우아하게 설계된 크기를 가진다` 보다 강하다.
- **느낌표·물음표 0.**
- **marketing 어휘 금지.** "powerful · amazing · 혁신적 · 강력한 · 차세대 · 게임체인저."
- **`·` 구분자 적극.** 평행 나열은 쉼표·괄호보다 가운뎃점이 Editorial 한 호흡에 맞다. 기존 docs 의 시그니처 표기.

## 11. Frontmatter & file conventions

- **frontmatter 보존.** 기존 페이지의 YAML 그대로 유지. 필드는 `title · section · status` 3 종이 표준. 다른 필드는 임의로 추가하지 않는다.
- **H1 위치.** frontmatter 직후 한 줄 빈 줄, 그 다음 H1. H1 텍스트 = `title` 값과 동일. 위치 바꾸지 않는다.
- **status 값.** `draft · published` 외 값을 임의 생성하지 않는다. 기존 페이지의 값을 그대로 둔다. 본 rewrite 가 상태를 바꿔야 하면 별도 작업 항목.
- **파일명·경로.** 기존 그대로. 새 파일을 만들지 않는다. rewrite 는 내부 본문만.
- **링크 표기.** 같은 docs 내부는 상대경로 (`../foundations/color.md`). 앱 라우트는 절대경로 (`/developer-docs`, `/reports`). 외부 URL 은 fully qualified.

## 12. Checklist for rewriting agents

페이지 하나를 끝낼 때마다 아래를 위에서 아래로 확인한다.

1. frontmatter 의 `title · section · status` 가 원본과 동일하다.
2. H1 이 frontmatter `title` 과 정확히 일치한다.
3. H1 한 개, H4 이상 없음 (reference 표 예외).
4. 모든 헤딩이 명사구 또는 짧은 서술어다 — 문장·질문 없음.
5. 모든 문장이 평서문 (다/이다) 으로 끝난다 — 존댓말 없음, "you / 당신" 없음.
6. 주어 누락 문장 0, 주술 호응 어긋난 문장 0.
7. 번역투 (`~에 의해 · ~될 수 있다 · ~을 가진다 · ~에 대해서는`) 0.
8. 추상 부사·marketing 형용사 (`적절히 · 효율적 · 강력한 · 우아한 · 혁신적`) 0.
9. 자기 참조 메타 문장 (`이 페이지에서는…`), 마무리 문장 (`이상으로…`), 인사 (`환영합니다`) 0.
10. 느낌표 0, 물음표 0, emoji callout 0.
11. 모든 시스템 용어가 §8 glossary 표기와 일치 — 음역·혼용 없음.
12. 코드 예시의 모든 prop·import 경로가 `01-code-truth.md` 와 일치 (실재 API 만).
13. 페이지 첫 문단을 읽으면 페이지의 목적이 한 번에 잡힌다.
14. 페이지 마지막 줄이 다음으로 가는 링크 (Next · 인접 페이지) 다.
15. 수치 정본을 인라인하지 않았다 — anchor 상수만, 정본은 `docs/tokens/` 링크.
16. 문단 길이가 2~5 문장 안에 있다 — 6 문장 이상 문단 없음.
17. 한 페이지 내 동일 개념 표기가 일관 — `토큰 / 토큰값 / 토큰 객체` 혼용 없음.
