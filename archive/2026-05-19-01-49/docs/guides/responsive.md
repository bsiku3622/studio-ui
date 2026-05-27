# Responsive

Studio UI 는 모바일 · 태블릿 · 데스크탑을 한 시스템 으로 다룬다. 모바일 전용 패키지 (`@studio-ui/mobile`) 가 따로 있지 않고, 모바일 전용 컴포넌트 카탈로그도 별도로 두지 않는다. `@studio-ui/web` 한 묶음이 세 viewport 모두 책임진다. 이 문서는 그 한 시스템 이 viewport 별로 어떻게 적응하는가를 다룬다.

## Viewport parity — 어느 viewport 도 default 가 아니다

흔한 디자인 시스템은 desktop primary, mobile is responsive afterthought 또는 그 반대로 mobile-first, desktop is just bigger 중 하나를 기본으로 정한다. Studio UI 는 그 결정을 하지 않는다.

mobile · tablet · desktop 의 3 viewport 는 같은 1급 시민 이다. 어디서 시작하든 시스템은 자연스러운 자기 답을 갖는다. 학생용 모바일 앱과 SaaS 데스크탑 dashboard 가 같은 시스템 으로 답해야 한다는 것이 이 결정의 동기다.

CSS 메커니즘은 cascading `min-width` 라 작은 viewport 가 base, 큰 viewport 가 override 의 모양을 갖지만, 이는 구현 메커니즘 일 뿐 시스템의 정체성 이 아니다. 사용자는 어디서 시작해도 자기 값을 선언할 수 있다.

## Breakpoint 어휘 — 3 단

| breakpoint | 범위 | 의미 |
|---|---|---|
| `mobile` | `< 768px` | 스마트폰 (base — `@media` 없음) |
| `tablet` | `768 ~ 1279px` | iPad 등 |
| `desktop` | `≥ 1280px` | 노트북 · 데스크탑 (3-column dashboard 영역) |

값은 의미 중심으로 선택됐다.

- `768px` — iPad mini portrait 시작점. 모바일과 태블릿의 자연스러운 분기.
- `1280px` — 노트북 본격 영역. 3-column dashboard 가 자연스럽게 들어가는 폭.

호스트 앱이 임의의 breakpoint 값을 추가하거나 변경하는 것은 시스템 차원에서 막혀 있다. 더 미세한 분기가 필요하다면 디자인 차원의 의문 으로 다시 다룬다 — 보통은 컴포넌트의 자기 적응이 부족한 것이지, breakpoint 가 부족한 것이 아니다.

## 자연 적응의 네 갈래

Studio UI 가 viewport 에 적응하는 방식은 네 갈래 다.

| 메커니즘 | 누가 책임 | 사용자 결정 |
|---|---|---|
| **Heading-tier 텍스트 (display~h4) 의 `clamp()`** | 시스템 (Text 자체) | 없음 — variant 만 선택 |
| **Text body 의 viewport bump** | 시스템 (Text 자체) | 없음 — variant 만 선택 |
| **Viewport-agnostic 어휘 컴포넌트** | 시스템 (컴포넌트 자체) | 없음 — 쓰기만 함 |
| **Layout prop 의 `ResponsiveValue<T>`** | 사용자 | viewport 별 값 선언 |

앞의 셋은 자동 적응 — 사용자가 viewport 를 의식하지 않는다. 마지막 하나만 사용자가 viewport 별로 자기 결정을 선언하는 메커니즘이다.

### 1. Heading-tier 텍스트 (display~h4) 의 `clamp()`

`Text` 의 heading-tier variant (`display`·`h1`·`h2`·`h3`·`h4`) 는 `clamp(min, preferred, max)` CSS 함수로 viewport 폭에 따라 글자 크기가 단조 변이 한다. mobile 에서 작게 시작해 desktop 으로 가며 자연스럽게 커진다.

```tsx
<Text variant="h1" as="h1">대제목</Text>
// mobile = 24px, desktop = 32px (사이는 viewport 폭으로 단조 변이)
```

| variant | desktop max | mobile min |
|---|---|---|
| `display` | 40px | 32px |
| `h1` | 32px | 24px |
| `h2` | 24px | 20px |
| `h3` | 20px | 16px |

사용자가 viewport 별 다른 size 를 선언할 필요가 없다. 위계와 호흡 은 모든 viewport 에서 유지된다 — display 가 desktop 에서 가장 크면 mobile 에서도 가장 크다.

상세는 [Values § 7.6](../reference/values.md) 참조.

### 2. Text body 의 viewport bump

`<Text variant="body">` 는 viewport 별로 내부적으로 다른 크기를 갖는다.

| variant | mobile | tablet · desktop |
|---|---|---|
| `body` | 14px | 13px |

mobile 에서는 touchable 가독성 을 위해 한 단계 키운다. tablet 부터는 Notion 스러운 작업 도구의 호흡 으로 돌아간다 (본문 13px — 이 결정의 근거는 [Typography](../systems/shape.md) 의 "본문 13px 의 한 호흡" 참조).

`caption · overline · code` 등 다른 variant 는 fixed — 모든 viewport 에서 같은 크기.

### 3. Viewport-agnostic 어휘 컴포넌트

특정 컴포넌트는 어떤 viewport 에서도 자기 역할 을 갖도록 설계됐다. 사용자가 viewport 별 다른 처리를 하지 않아도 된다.

| 컴포넌트 | viewport 적응 |
|---|---|
| `Dock` | mobile 에서는 bottom dock, desktop 에서는 floating dock — 같은 어휘, 다른 위치 |
| `Sidebar` | desktop 펼침, mobile 자동 collapse + drawer 변이 (예정) |
| `DataTable` | mobile 에서 column 우선순위 기반 자동 hide (예정) |

이런 컴포넌트의 적응 방식 은 컴포넌트 문서에 명시된다.

### 4. Layout prop 의 `ResponsiveValue<T>`

앞의 셋이 다루지 않는 경우 — 내가 viewport 별로 다른 자기 결정을 내리고 싶을 때 — `ResponsiveValue<T>` 를 사용한다. `Box` 가 forward 하는 모든 layout prop 이 이를 받는다.

```ts
type ResponsiveValue<T> = T | Partial<Record<"mobile" | "tablet" | "desktop", T>>;
```

## ResponsiveValue 사용법

### 단일 값 — 모든 viewport 같음

```tsx
<Box width="full" />
// 모든 viewport: width: 100%
```

```tsx
<Stack gap="md" />
// 모든 viewport: gap = md
```

### 객체 값 — viewport 별 다른 값

```tsx
<Box width={{ mobile: "full", desktop: "lg" }} />
// mobile (< 768px) = full
// tablet (768~1279px) = full (cascading — mobile 값을 이어받음)
// desktop (≥ 1280px) = lg (override)
```

key 의 부재 와 명시 의 차이가 중요하다. `mobile: "full"` 만 적은 객체는 `{ mobile: "full" }` — tablet/desktop 은 cascading 으로 mobile 값을 이어받는다. 만약 tablet 부터 다른 값을 원하면 명시한다.

```tsx
<Box width={{ tablet: "lg" }} />
// mobile = 값 없음 (CSS default — Box 가 unset)
// tablet+ = lg
```

### 셋 다 명시 — viewport 별 명시적 선언

```tsx
<Stack gap={{ mobile: "sm", tablet: "md", desktop: "lg" }}>
  ...
</Stack>
```

각 viewport 마다 다른 값을 명시한다. cascading 은 명시되지 않은 key 가 작은 viewport 의 값을 이어받는 메커니즘이라, 모두 명시하면 cascading 이 작동하지 않는 것처럼 보인다 (이미 모든 단계에 자기 값이 있으니).

### 모든 Layout prop 이 받는다

`Box` 의 layout prop 은 전부 `ResponsiveValue` 다. 자기 크기 (`width · height · minWidth · maxWidth · minHeight`), 자기 위치 (`position · inset · insetTop..insetLeft · zIndex`), 자기 흐름 (`grow · shrink · selfAlign`), 자기 container (`clip · scroll`), 자기 출현 (`srOnly`).

```tsx
<Box
  width={{ mobile: "full", desktop: "lg" }}
  position={{ mobile: "static", desktop: "sticky" }}
  insetTop={{ desktop: "md" }}
  zIndex={{ desktop: "sticky" }}
  scroll={{ mobile: "y" }}
>
  ...
</Box>
```

## 자주 쓰이는 패턴

### 모바일 1 column → 데스크탑 grid

```tsx
<Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} rowGap="md" columnGap="md">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</Grid>
```

`Grid` 의 `columns · rows · rowGap · columnGap` 은 모두 `ResponsiveValue<T>` 다 (forward 는 여전히 안 됨 — Grid 자기 정체성). 단일 값 (`columns={3}`) 또는 viewport 객체 (`columns={{ mobile: 1, desktop: 4 }}`) 모두 받음. 같은 어휘가 Stack/Inline 의 `align · justify · wrap` 에도 적용된다.

### 모바일에서만 시각 숨김 — `srOnly`

mobile 에서는 글자만 보이고 desktop 에서는 아이콘 + 글자가 함께 보이는 경우.

```tsx
<Button>
  <SaveIcon />
  <Text srOnly={{ mobile: false, desktop: false }}>저장</Text>
</Button>
```

또는 desktop 에서만 부가 정보를 표시.

```tsx
<Text srOnly={{ mobile: true }}>
  현재 페이지: 대시보드
</Text>
// mobile = sr-only (스크린리더만)
// desktop = 시각 표시 + 스크린리더 모두
```

`srOnly` 는 시각 0 점유 + a11y tree 존속. 완전 부재 가 필요한 경우는 React 의 `{cond && ...}` 를 쓴다.

### 데스크탑 sticky 헤더

mobile 에서는 일반 헤더, desktop 에서는 sticky.

```tsx
<Box
  position={{ desktop: "sticky" }}
  insetTop={{ desktop: "md" }}
  zIndex={{ desktop: "sticky" }}
>
  <Text variant="h2" as="h2">제목</Text>
</Box>
```

### 모바일 컬럼 폭 가득 → 데스크탑 max-width

긴 본문이 desktop 에서 가독성 폭으로 제한되는 패턴.

```tsx
<Box
  width="full"
  maxWidth={{ desktop: "lg" }}
>
  <Text variant="body">...</Text>
</Box>
```

### 데스크탑 사이드바, 모바일 숨김

```tsx
<Inline gap="lg">
  <Box srOnly={{ mobile: true }} width="md">
    <Sidebar>...</Sidebar>
  </Box>
  <Box grow>
    <main>...</main>
  </Box>
</Inline>
```

> Sidebar 컴포넌트 자체의 viewport 적응 (mobile drawer 변이) 은 컴포넌트 차원의 과제. 위 패턴은 지금 당장 의 임시 방편.

## 흔한 함정

### 1. 단일 값과 객체 값의 base 차이

`width="lg"` 와 `width={{ mobile: "lg" }}` 는 같은 결과 다. 둘 다 모든 viewport 에서 lg — `mobile` 키는 base 라 `@media` 없이 emit 된다.

```tsx
// 같은 결과
<Box width="lg" />
<Box width={{ mobile: "lg" }} />
```

차이가 생기는 것은 override 가 있을 때:

```tsx
<Box width={{ mobile: "lg", desktop: "xl" }} />
// mobile · tablet = lg, desktop = xl
```

### 2. `tablet` 만 명시한 객체

```tsx
<Box width={{ tablet: "lg" }} />
// mobile = unset (Box 가 width 안 줌)
// tablet · desktop = lg (cascading)
```

mobile 에 명시적 base 가 필요한 경우는 mobile key 를 함께 적는다.

```tsx
<Box width={{ mobile: "full", tablet: "lg" }} />
```

### 3. ShapeSizes ladder 와 ResponsiveValue 의 직교

`size="md"` 자체는 컴포넌트의 형태 위계 — viewport 와 무관하다. 시스템이 의도적으로 App-level scale toggle 을 두지 않으므로, mobile 에서 자동으로 size 가 작아지지 않는다.

```tsx
<Button size="md">저장</Button>
// 모든 viewport 에서 같은 md 단계
```

mobile 에서 컴포넌트 자체가 작아져야 하는 경우 는 `size` prop 으로 직접 다른 단계를 선택한다. 이는 layout 결정이 아니라 `Box` 의 ResponsiveValue 영역 밖, 컴포넌트의 자기 결정 이다.

> 현재 `size` prop 은 ResponsiveValue 를 받지 않는다 — Shape 의 자기 정체성 이라 단일 값. viewport 별 다른 size 가 필요한 진짜 경우는 드물고, 보통은 layout 으로 적응 가능 하다.

### 4. Heading-tier 텍스트의 size 결정

`Text` 는 `size` prop 자체가 없다. variant 가 size 의 역할 을 한다. viewport 별 size 변이는 `clamp()` 가 자동으로 다룬다 — 사용자가 손댈 일 없음.

```tsx
<Text variant="h1" as="h1">제목</Text>
// 사용자는 variant 만 선택. clamp 가 viewport 적응 책임.
```

## 시스템 차원의 결정사

이 문서가 다루는 범위는 Studio UI 가 viewport 에 어떻게 적응하는가 다. 그 외의 결정사 — 이를테면 "왜 그 결정이었는가" — 는 다음에 있다.

- 왜 mobile 전용 패키지가 없는가 → [Theory § 3 (medium 정의)](../theory.md)
- 3 단 breakpoint 의 절대값 결정 근거 → [Values § 7.11](../reference/values.md)
- Heading clamp 와 body bump 의 결정 근거 → [Values § Typography](../reference/values.md)
- ResponsiveValue 의 emit pass → [Layout System § 4.5](../systems/layout.md)

## Next

- 글자의 viewport 적응 → [Typography](../systems/shape.md)
- Layout prop 전반 → [Layout](../systems/layout.md)
- 모양과 size → [Systems → Shape](../systems/shape.md)
- 시스템 deep dive → [Layout System](../systems/layout.md)
