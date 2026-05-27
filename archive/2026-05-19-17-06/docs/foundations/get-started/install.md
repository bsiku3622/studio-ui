---
title: Install
section: Get Started
status: draft
---

# Install

5 분 안에 설치부터 첫 컴포넌트까지 띄우는 것이 목표다. 이 문서는 `@studio-ui/web` 를 쓰는 사람을 위한 것이다 — 시스템을 고치려는 사람의 셋업(git clone·license·모노레포)은 [Developer Docs / Installation](../overview/tour-guide.md) 에 있다.

## Prerequisites

- **React 18+** — peer dependency. 없으면 같이 설치한다.
- **CSS bundler** — Vite·Next.js·Webpack 5·esbuild 등 CSS 를 번들에 포함할 수 있는 환경. 대부분의 모던 번들러가 이미 지원한다.

## Install the package

```bash
pnpm add @studio-ui/web
```

`@studio-ui/web` 하나만 설치하면 `@studio-ui/core` 가 의존성으로 따라온다. 패키지 매니저는 무엇을 써도 된다.

## Import styles

정적으로 컴파일된 CSS 를 쓴다. 진입점에서 한 번만 불러온다.

```ts
// main.tsx (Vite) 또는 app/layout.tsx (Next app router) 최상단
import '@studio-ui/web/styles.css';
```

이 한 줄로 모든 토큰(CSS 변수)과 Primitive~Template 의 클래스가 한꺼번에 등록된다.

## Wrap with Provider

다크모드·기본 강조색·상태 색 같은 앱 단위 설정은 `StudioUIProvider` 가 다룬다. 앱 최상단을 한 번 감싼다.

```tsx
import { StudioUIProvider } from '@studio-ui/web';

function App() {
  return (
    <StudioUIProvider isDark={false} primaryColor="terracotta">
      <YourApp />
    </StudioUIProvider>
  );
}
```

세 prop 의 자세한 동작은 [Provider Setup](./provider-setup.md) 에 있다. Provider 는 DOM wrapper 를 만들지 않아 레이아웃에 영향을 주지 않는다 — 어디에 두든 자유롭다.

## Your first screen

여기까지면 모든 컴포넌트를 쓸 준비가 끝났다.

```tsx
import { Button, Card, Text, Stack } from '@studio-ui/web';

export function Welcome() {
  return (
    <Card>
      <Stack gap="md">
        <Text variant="h3" as="h1">Studio UI 에 오신 것을 환영합니다</Text>
        <Text variant="body">이 카드가 떴다면 설치는 끝났습니다.</Text>
        <Button color="primary">시작하기</Button>
      </Stack>
    </Card>
  );
}
```

`Card` 의 모서리·그림자·여백, 글자 크기, 버튼 높이까지 — 따로 지정하지 않아도 시스템 기본값을 따라간다. 처음부터 일관된 모양으로 떨어지는 것이 정상이다.

## Next

- 앱 단위 설정 → [Provider Setup](./provider-setup.md)
- 한 화면 처음부터 끝까지 → [Your First Screen](./your-first-screen.md)
- 색·크기의 토대 → [Foundations](../foundations/color.md)
