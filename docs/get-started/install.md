---
title: Install
section: Get Started
status: draft
---

# Install

## Goal

`studio-ui` 를 설치하고 첫 컴포넌트가 화면에 시스템 기본값으로 나오는 것까지를 한 호흡에 끝낸다. 이 페이지는 Studio UI 를 *쓰는* 자리를 위한 진입로다. 시스템 자체를 고치려는 자리의 셋업은 [Developer Docs / Installation](/developer-docs/installation) 가 다룬다.

## Prerequisites

- **React 18+** — peer dependency. 호스트 앱이 React 와 react-dom 을 제공한다.
- **CSS 를 번들에 포함하는 환경** — Vite · Next.js · Webpack 5 · esbuild 등. 모던 번들러는 별도 설정 없이 `.css` import 를 처리한다.

패키지 매니저는 무엇을 써도 된다. 아래 예시는 `pnpm` 이다.

## Step-by-step

### 1. 패키지를 설치한다

```bash
pnpm add @studio-baeks/studio-ui
```

단일 패키지다. `studio-ui` 한 자리에 medium-agnostic core (Color · Motion · System · Font) 와 medium-specific = screen (Shape · Provider · 전 UI 레이어) 가 함께 들어있다.

### 2. 스타일을 한 번 import 한다

진입 파일 최상단에서 한 번만 불러온다.

```ts
// main.tsx (Vite) 또는 app/layout.tsx (Next App Router)
import '@studio-baeks/studio-ui/styles.css';
```

이 한 줄로 토큰 (CSS 변수) 과 모든 Primitive · Atom · Molecule · Component · Template 의 클래스가 등록된다. 컴포넌트별 CSS import 는 없다. 단일 스타일시트가 정본이다.

### 3. Provider 로 앱 루트를 감싼다

dark 모드 · primaryColor · statusColors 같은 앱 단위 설정은 `StudioUIProvider` 가 다룬다. 앱 루트에 한 번만 둔다.

```tsx
import { StudioUIProvider } from '@studio-baeks/studio-ui';

function App() {
  return (
    <StudioUIProvider isDark={false} primaryColor="terracotta">
      <YourApp />
    </StudioUIProvider>
  );
}
```

세 prop 의 자세한 동작은 [Provider Setup](./provider-setup.md) 에 있다. Provider 는 DOM wrapper 를 만들지 않는다. 어디에 두든 레이아웃에 영향이 없다.

### 4. 첫 컴포넌트를 그린다

여기까지면 모든 컴포넌트를 쓸 준비가 끝났다.

```tsx
import { Button, Card, Text, Stack } from '@studio-baeks/studio-ui';

export function Welcome() {
  return (
    <Card>
      <Stack gap="md">
        <Text variant="h3" as="h1">Studio UI</Text>
        <Text variant="body">이 카드가 보이면 설치는 끝났다.</Text>
        <Button color="primary">시작하기</Button>
      </Stack>
    </Card>
  );
}
```

`Card` 의 padding · radius · shadow, `Text` 의 위계, `Button` 의 size 와 색은 모두 시스템 기본값을 따른다. 별도 스타일 지정 없이 일관된 모양이 나오는 것이 정상이다.

## Verification

- 카드의 모서리와 그림자가 부드럽게 잡혀 있다.
- 버튼이 warm cream 톤의 표면 위에서 `terracotta` 강조색으로 채워져 있다.
- 글자가 `Pretendard` 계열로 렌더된다.
- 브라우저 콘솔에 CSS · 토큰 관련 경고가 없다.

화면이 비어 있거나 색이 누락되면 step 2 의 스타일 import 가 진입 파일에 들어갔는지 확인한다.

## Next steps

- [Provider Setup](./provider-setup.md)
- [Your First Screen](./your-first-screen.md)
