---
title: Your First Screen
section: Get Started
status: draft
---

# Your First Screen

## Goal

Studio UI 로 어드민 대시보드 한 화면을 처음부터 끝까지 조립한다. `AppFrame` 으로 nav chrome 을 잡고, `Stack · Inline · Grid` 로 본문을 배치하고, `Card · StatCard · Button · Text` 가 자기 자리에 앉는 합성 방식을 한 번에 본다.

이 페이지를 끝내면 컴포넌트가 *데이터를 받고 자기 모양을 알아서 그린다* 는 합성 모델이 손에 잡힌다.

## Prereqs

- [Install](./install.md) 완료 — `@studio-baeks/studio-ui/styles.css` import.
- [Provider Setup](./provider-setup.md) 완료 — `<StudioUIProvider>` 가 앱 루트에 있다.

## The target screen

만들 화면은 표준 어드민 대시보드 한 장이다.

- 왼쪽 지속 사이드바 — 4 개 nav 항목
- 본문 상단 — 페이지 제목 좌측, 액션 버튼 우측
- 본문 중단 — 통계 카드 3 개 가로 배치
- 본문 하단 — 콘텐츠 카드

구조를 트리로 적으면 다음과 같다.

```
AppFrame                                  (local nav = 사이드바 IA)
└── Stack (gap="lg")
    ├── Inline (justify="between")        (제목 + 버튼)
    ├── Grid  (columns={3})               (StatCard × 3)
    └── Card                              (본문)
```

## Step-by-step

### 1. nav 데이터를 정의한다

nav 는 JSX 가 아니라 데이터다. `{ id, label }` 배열을 만든다.

```tsx
const NAV = [
  { id: 'dashboard', label: '대시보드' },
  { id: 'users', label: '사용자' },
  { id: 'orders', label: '주문' },
  { id: 'settings', label: '설정' },
];
```

### 2. AppFrame 으로 chrome 을 잡는다

`AppFrame` 은 지속 nav chrome 을 가진 App 아키타입 템플릿이다. `local` 에 nav 데이터를 넘기면 시스템이 desktop 사이드바와 mobile 드로어를 각각 알아서 그린다.

```tsx
<AppFrame local={{ items: NAV, active, onChange: setActive }}>
  {/* 본문 */}
</AppFrame>
```

`local` 은 이 앱 안 IA, `global` 은 앱 사이 이동, `account` 는 유저 자리다. 3 카테고리의 차이는 [Use AppShell](./use-appshell.md) 이 자세히 다룬다.

### 3. 본문을 합성한다

본문은 `Stack` 으로 세로 흐름을 잡고, 각 줄에 `Inline · Grid · Card` 를 둔다.

```tsx
import { useState } from 'react';
import {
  AppFrame, Stack, Inline, Grid,
  Text, Button, Card, StatCard,
} from '@studio-baeks/studio-ui';

const NAV = [
  { id: 'dashboard', label: '대시보드' },
  { id: 'users', label: '사용자' },
  { id: 'orders', label: '주문' },
  { id: 'settings', label: '설정' },
];

export function DashboardScreen() {
  const [active, setActive] = useState('dashboard');

  return (
    <AppFrame local={{ items: NAV, active, onChange: setActive }}>
      <Stack gap="lg">
        <Inline justify="between" align="center">
          <Text variant="h2" as="h1">대시보드</Text>
          <Button color="primary">새로 만들기</Button>
        </Inline>

        <Grid columns={3} columnGap="md" rowGap="md">
          <StatCard label="오늘 가입" value="124" delta="+12%" trend="up" />
          <StatCard label="활성 사용자" value="3,421" delta="+2.1%" trend="up" />
          <StatCard label="에러" value="3" />
        </Grid>

        <Card>
          <Stack gap="md">
            <Text variant="h4" as="h2">최근 활동</Text>
            <Text variant="body">여기에 활동 목록이 들어간다.</Text>
          </Stack>
        </Card>
      </Stack>
    </AppFrame>
  );
}
```

이 컴포넌트를 [Provider Setup](./provider-setup.md) 에서 잡은 `<StudioUIProvider>` 아래에 두면 즉시 동작한다.

## Component by component

### AppFrame — chrome 의 data IA

`AppFrame` 은 사이드바 폭 · 본문 padding · 헤더 자리를 시스템이 잡는다. 호스트가 정하는 것은 *어떤 nav 데이터가 어디로 가는지* 뿐이다. desktop 에서는 사이드바, mobile 에서는 드로어로 같은 `NAV` 배열이 자동 분기한다. viewport 별로 따로 적지 않는다.

### Inline · Stack — 흐름의 두 방향

`Stack` 은 세로 흐름, `Inline` 은 가로 흐름을 다룬다. 둘 다 `gap` 으로 사이를 띄운다. `Inline justify="between"` 은 양 끝 정렬, `align="center"` 는 세로 중앙 정렬이다. `Inline` 의 기본 `align` 은 `center`, `Stack` 은 CSS 기본값을 따른다.

### Text — 위계와 의미의 분리

`Text` 의 `variant` 는 *시각 위계* (크기 · 굵기 · 행간), `as` 는 *의미 태그* 다. 둘은 직교한다. `variant="h2" as="h1"` 은 *시각은 h2 의 스케일, 문서 구조는 h1* 이라는 뜻이다. 이 분리가 page 안 H1 의 유일성과 시각 톤을 동시에 지킨다.

### Grid — 균등 격자

`Grid columns={3}` 은 동일 비율 3 열이다. 숫자는 `repeat(N, minmax(0, 1fr))` 로 풀린다. 컬럼 간격은 `columnGap`, 행 간격은 `rowGap`. Stack 의 `gap` 과 의미가 같지만 두 축을 독립 제어할 수 있다.

### StatCard — domain Molecule

`StatCard` 는 `label · value · delta · trend · subtext` 를 받는 통계 카드 Molecule 이다. `trend` 는 `"up" | "down" | "flat"` 셋 중 하나이며, delta 의 색이 자동으로 매핑된다: up → sage, down → rust, flat → stone. 색 약속의 근거는 [Foundations / Color](../foundations/color.md) 에 있다.

### Card — 자족적인 컨테이너

`Card` 는 padding · radius · shadow · 배경을 한 번에 결정한다. 기본 `padding="md"`, `elevation="sm"`. 안쪽은 자유롭게 `Stack` · `Inline` 으로 흐름을 잡는다.

## Verification

- 데스크톱 viewport (≥ 1280px) 에서 사이드바가 왼쪽에 고정으로 보인다.
- mobile viewport (< 768px) 에서 사이드바가 사라지고 드로어 토글이 생긴다.
- nav 항목 클릭이 `active` 상태를 갱신한다. 현재 항목이 강조된다.
- 통계 카드 3 개의 높이가 같다, delta 색이 trend 에 따라 달라진다.

## Next steps

- [Use AppShell](./use-appshell.md)
- [Library](../library/overview.md)
- [Foundations](../foundations/color.md)
