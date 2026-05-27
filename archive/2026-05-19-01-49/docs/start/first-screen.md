# Your First Screen

이 문서는 Studio UI로 한 페이지를 처음부터 끝까지 조립하는 과정을 다룬다. AppFrame 템플릿, 사이드바 네비게이션, 본문 영역, 그리고 본문 안의 Card와 Button까지 — 실제 어드민 화면에 가까운 예제를 통해 Studio UI의 합성 방식을 보여준다.

[Install](./install.md) 과 [Provider Setup](./provider.md) 이 완료된 상태를 전제로 한다.

## 목표 화면

다음과 같은 화면을 만든다.

- 왼쪽 사이드바: 네비게이션 메뉴
- 상단 헤더: 페이지 제목과 액션 버튼
- 본문: 통계 카드 3 개를 가로로 배치, 그 아래 콘텐츠 카드

이를 Studio UI의 컴포넌트로 표현하면 다음과 같이 합성된다.

```
AppFrame  (local nav = 사이드바 IA)
└── children
    ├── Inline (Text + Button)
    ├── Grid (StatCard × 3)
    └── Card (본문 콘텐츠)
```

## 전체 코드

```tsx
import { useState } from 'react';
import {
  AppFrame,
  Stack,
  Inline,
  Grid,
  Text,
  Button,
  Card,
  StatCard,
} from '@studio-ui/web';

const NAV = [
  { id: 'dashboard', label: '대시보드' },
  { id: 'users', label: '사용자' },
  { id: 'orders', label: '주문' },
  { id: 'settings', label: '설정' },
];

export function DashboardScreen() {
  const [active, setActive] = useState('dashboard');

  return (
    <AppFrame
      local={{ items: NAV, active, onChange: setActive }}
    >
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

이 코드를 [Provider Setup](./provider.md) 에서 만든 `<StudioUIProvider>` 아래에 두면 즉시 동작한다.

## 한 컴포넌트씩 따라가기

### AppFrame

`AppFrame` 은 App 아키타입 템플릿이다. 페이지 전체의 뼈대 — 사이드바·헤더·본문 — 를 잡고, 본문 padding 과 사이드바 폭은 시스템이 결정한다. 호스트 앱은 *어떤 네비게이션과 어떤 컨텐츠를 넣을지* 만 결정한다.

네비게이션은 *data IA* 다. JSX 합성 대신 `{ id, label }` 배열을 `local` prop 으로 넘기면, 시스템이 사이드바(데스크톱)·드로어(모바일)로 알아서 렌더한다.

```tsx
<AppFrame local={{ items: NAV, active, onChange: setActive }}>
  <Stack>...</Stack>
</AppFrame>
```

`local` 은 *이 앱 내부* 의 네비게이션이다. 한 사이트가 여러 앱을 포함한다면 앱 사이 이동은 `global`, 유저 메뉴는 `account` 슬롯이 담당한다. 자세히는 [Components → Templates](../components/README.md) 를 참고한다.

### Text (제목)

제목은 `Text` 의 `variant` 로 위계를 정한다. 시각 위계(`variant`)와 의미 태그(`as`)는 직교한다 — `variant="h2"` 는 h2 의 *크기·굵기·행간* 을, `as="h1"` 은 *문서 구조상의 h1* 을 결정한다.

```tsx
<Inline justify="between" align="center">
  <Text variant="h2" as="h1">대시보드</Text>
  <Button color="primary">새로 만들기</Button>
</Inline>
```

`Inline` 은 Primitive 의 하나로, 가로 flex 컨테이너다. `justify="between"` 은 왼쪽 끝과 오른쪽 끝에 자식을 붙이고, `align="center"` 는 세로 중앙 정렬이다.

### StatCard 3 개 (Grid)

통계 카드 3 개는 `Grid`로 가로 배치한다.

```tsx
<Grid columns={3} columnGap="md" rowGap="md">
  <StatCard label="오늘 가입" value="124" delta="+12%" trend="up" />
  <StatCard label="활성 사용자" value="3,421" delta="+2.1%" trend="up" />
  <StatCard label="에러" value="3" />
</Grid>
```

`StatCard`는 Molecule이다. `label`·`value`·`delta`·`trend` prop 으로 통계 카드의 표준 모양을 그린다. `trend="up"` 은 delta 를 sage 톤, `trend="down"` 은 rust 톤으로 표시한다. 색 매핑은 [Systems → Color](../systems/color.md) 에 정의돼 있다.

### Card (본문 컨테이너)

본문 컨텐츠는 `Card`로 감싼다.

```tsx
<Card>
  <Stack gap="md">
    <Text variant="h4" as="h2">최근 활동</Text>
    <Text variant="body">여기에 활동 목록을 표시한다.</Text>
  </Stack>
</Card>
```

`Card`는 padding, 모서리 둥글기, 그림자, 배경색을 시스템 기본값으로 결정한다. 내부 컨텐츠는 `Stack`으로 세로 배치한다.

## 다음 단계

여기까지 완성된 화면은 Studio UI의 기본기를 보여준다. 같은 패턴을 확장하여 폼, 상세 페이지, 모달 등을 만든다.

## Next

- 컴포넌트별 상세 → [Components Catalog](../components/README.md)
- 자주 쓰이는 합성 패턴 → [Patterns](../components/README.md)
- 색·모양의 토대 → [Systems](../systems/color.md)
