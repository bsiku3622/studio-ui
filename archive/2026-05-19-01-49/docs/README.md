# Studio UI

Studio UI 는 Studio Baeks 의 디자인 시스템이다. Studio Baeks 가 만드는 여러 웹 앱을 한 시각 언어로 묶기 위해, 컴포넌트 71 개와 그것들이 따르는 규칙, 그리고 색·크기·움직임 토큰까지를 한 묶음으로 제공한다.

시각 정체성은 두 단어로 요약된다 — **cream** (차가운 흰색 대신 종이결의 따뜻한 크림, 다크 모드도 검정이 아닌 온기 있는 짙은 회색) 과 **editorial** (한 권의 잡지처럼, 강조는 드물고 분명하게). 도구·문서·대시보드·폼이 많은 SaaS 같이 *읽고 일하는* 화면에서 특히 잘 읽힌다.

핵심 약속은 두 가지다.

1. **모든 시각 결정은 토큰에서 온다.** raw hex·임의 spacing·ad-hoc sizing 은 금지된다. 컴포넌트가 값을 만들지 않는다.
2. **선택지를 최소로 줄인다.** 한 컴포넌트의 결정은 `color`·`size`·`variant`·`status` 같은 *의미* prop 뿐이다. padding·radius·fontSize 같은 *형태* 값은 `size` 한 prop 으로 시스템이 일괄 결정한다.

자세한 배경은 **[Philosophy](./philosophy.md)** 에, 그 약속이 코드에 어떻게 박혀 있는지는 **[Theory](./theory.md)** 에 있다. 이 둘이 시스템의 두 대문이다.

---

## 두 갈래로 읽는다

### 가져다 쓰는 사람

`pnpm add @studio-ui/web` 으로 설치해 화면을 조립한다.

1. **[Start → Install](./start/install.md)** — 설치부터 첫 컴포넌트까지
2. **[Start → Provider](./start/provider.md)** — 앱 단위 설정 (다크모드·primary·status)
3. **[Start → First Screen](./start/first-screen.md)** — AppFrame 한 화면을 처음부터 끝까지
4. **[Components](./components/README.md)** — 71 컴포넌트 카탈로그 + Primitive 상세
5. **[Guides → Theming](./guides/theming.md) · [Responsive](./guides/responsive.md)** — 자주 부딪히는 실전 패턴

### 깊이 이해하려는 사람

시스템에 기여하거나 결정의 배경을 알고 싶을 때.

1. **[Philosophy](./philosophy.md)** — 왜 이런 약속을 했나
2. **[Theory](./theory.md)** — 5 시스템 · 6 레이어 · 절대 규칙 5 · 토큰 아키텍처
3. **[Systems](./systems/color.md)** — [Color](./systems/color.md) · [Shape](./systems/shape.md) · [Motion](./systems/motion.md) · [Interaction](./systems/interaction.md) · [Layout](./systems/layout.md) 의 deep dive
4. **[Reference](./reference/values.md)** — [Values](./reference/values.md) (모든 수치) · [Spec](./reference/spec.md) (구현 청사진) · [Naming](./reference/naming.md) · [Stacks](./reference/stacks.md) · [Overlay Positioning](./reference/overlay-positioning.md)
5. **[Learning](./learning.md)** — 결정의 *왜* 를 풀어 쓴 교육 노트
6. **[Contributing](./contributing.md)** — 컴포넌트·토큰을 추가하는 절차

두 갈래는 같은 시스템의 *쓰는 면* 과 *만든 면* 이다. 사용 중 결정의 배경이 궁금해지면 깊은 쪽으로 자연스럽게 이어진다.

---

## 알아둘 점

- **시각 정체성은 cream/editorial 로 굳어 있다.** primary 8 색 변경·다크모드 토글은 지원하지만, 정체성을 끄거나 다른 시스템으로 통째로 갈아끼우는 것은 지원하지 않는다.
- **모션은 인터랙션 응답에 한정된다.** hover·focus·modal enter/exit 는 시스템이 제공하지만, 캐릭터 애니메이션이나 컨텐츠 transition 은 별도 라이브러리 (framer-motion 등) 의 영역이다.
- **작업 기록물은 `docs/` 밖 repo 루트 `reports/`** 에 있다 (별개 `/reports` 앱). 날짜별 시점 기록이므로 문서가 아닌 history 로 다룬다. `reports/plans/*.md` 는 향후 채워질 자리 (demo·test·release·app 재정리) 의 추적 (`/reports` 앱의 *Future Plans* 그룹).

## 빠른 진입

- 처음 → [Philosophy](./philosophy.md)
- 즉시 설치 → [Start → Install](./start/install.md)
- 카탈로그 → [Components](./components/README.md)
- 결정의 배경 → [Theory](./theory.md)
