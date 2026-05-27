---
title: Your First Screen
section: Get Started
status: draft
---

# Your First Screen

Studio UI 로 한 페이지를 처음부터 끝까지 조립한다. AppFrame 템플릿, 사이드바 네비게이션, 본문, 그 안의 Card · Button 까지 — 실제 어드민 화면에 가까운 예제로 합성 방식을 보여준다. [Install](./install.md) 과 [Provider Setup](./provider-setup.md) 이 끝난 상태를 전제로 한다.

## The target screen

- 왼쪽 사이드바: 네비게이션
- 상단: 페이지 제목 + 액션 버튼
- 본문: 통계 카드 3 개 가로 배치, 그 아래 콘텐츠 카드

```
AppFrame  (local nav = 사이드바 IA)
└── children
    ├── Inline (Text + Button)
    ├── Grid (StatCard × 3)
    └── Card (본문)
```

## Full code

```tsx
import { useState } from 'react';
import { AppFrame, Stack, Inline, Grid, Text, Button, Card, StatCard } from '@studio-ui/web';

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
            <Text variant="body">여기에 활동 목록을 표시한다.</Text>
          </Stack>
        </Card>
      </Stack>
    </AppFrame>
  );
}
```

이 코드를 [Provider Setup](./provider-setup.md) 에서 만든 `<StudioUIProvider>` 아래에 두면 즉시 동작한다.

## Component by component

### AppFrame

App 아키타입 템플릿. 페이지의 뼈대(사이드바 · 헤더 · 본문)를 잡고, 본문 padding 과 사이드바 폭은 시스템이 정한다. 네비게이션은 data IA 다 — JSX 합성 대신 `{ id, label }` 배열을 `local` 로 넘기면 시스템이 사이드바(데스크톱)와 드로어(모바일)로 렌더한다. `local` 은 이 앱 내부 네비, 앱 사이 이동은 `global`, 유저 메뉴는 `account` 가 맡는다.

### Text

시각 위계(`variant`)와 의미 태그(`as`)는 직교한다 — `variant="h2"` 는 크기 · 굵기 · 행간, `as="h1"` 은 문서 구조상 h1 이다. `Inline justify="between" align="center"` 은 왼쪽 끝 · 오른쪽 끝으로 자식을 붙이고 세로 중앙 정렬한다.

### StatCard (Grid)

`StatCard` 는 Molecule 이다. `label · value · delta · trend` 로 통계 카드의 표준 모양을 그린다. `trend="up"` 은 delta 를 sage 톤, `trend="down"` 은 rust 톤으로 표시한다 — 색 매핑은 [Foundations / Color](../foundations/color.md).

### Card

`Card` 는 padding · 모서리 · 그림자 · 배경을 시스템 기본값으로 정한다. 내부는 `Stack` 으로 세로 배치한다.

## Next

- 합성 패턴 → [Get Started / Use AppShell](../get-started/use-appshell.md)
- 컴포넌트 카탈로그 → [Library](../library/overview.md)
- 색 · 모양의 토대 → [Foundations](../foundations/color.md)
