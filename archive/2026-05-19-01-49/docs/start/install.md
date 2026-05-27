# Install

5 분 안에 설치부터 첫 컴포넌트까지 띄워보는 것이 목표다.

## Prerequisites

Studio UI는 React 18 이상에서 동작한다. 프로젝트에 다음 두 가지가 미리 갖춰져 있어야 한다.

- **React 18+** — peer dependency다. 프로젝트에 없다면 같이 설치한다.
- **CSS bundler** — Vite, Next.js, Webpack 5, esbuild 등 CSS 파일을 번들에 포함시킬 수 있는 환경이면 된다. 대부분의 모던 번들러는 이미 지원한다.

## Install the package

패키지 매니저는 뭘 써도 된다. 아래는 pnpm 기준이다.

```bash
pnpm add @studio-ui/web
```

`@studio-ui/web` 하나만 설치하면 `@studio-ui/core`가 의존성으로 같이 따라온다. 따로 설치할 필요 없다.

## Import styles

Studio UI의 컴포넌트는 정적으로 컴파일된 CSS를 쓴다. 프로젝트의 진입점에서 한 번만 불러오면 된다.

```ts
// main.tsx 또는 앱의 최상단 진입 파일
import '@studio-ui/web/styles.css';
```

이 한 줄로 모든 토큰(CSS 변수)과 Primitive · Atom · Molecule · Component · Template의 클래스가 한꺼번에 등록된다.

> Next.js의 app router라면 `app/layout.tsx`의 최상단에서 import한다. Vite + React라면 보통 `main.tsx`에서 import한다.

## Wrap with Provider

Studio UI의 다크모드, 기본 강조색, 상태 색 같은 앱 단위 설정은 `StudioUIProvider`가 다룬다. 앱의 최상단을 한 번만 감싸면 된다.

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

세 가지 prop을 받는다.

- **`isDark`** — `true`면 다크모드. 기본값은 `false`다.
- **`primaryColor`** — 8 가지 accent 색 중 하나. 기본값은 `terracotta`다.
- **`statusColors`** — `error`, `warning`, `success`, `info`의 강조색을 8 색 중에서 바꾸고 싶을 때 쓴다. 보통은 안 건드려도 된다.

> Provider는 DOM에 wrapper를 만들지 않는다. `documentElement`에 직접 데이터 속성과 CSS 변수를 꽂는 방식이라 레이아웃에 0의 영향을 준다. 어디에 두든 자유롭다.

## Your first screen

위까지 마쳤다면 이미 모든 컴포넌트를 쓸 준비가 돼 있다. 가장 단순한 예제부터 띄운다.

```tsx
import { Button, Card, Text, Stack } from '@studio-ui/web';

export function Welcome() {
  return (
    <Card>
      <Stack gap="md">
        <Text variant="h3" as="h1">Studio UI에 오신 것을 환영합니다</Text>
        <Text variant="body">이 한 카드가 떴다면 설치는 끝났습니다.</Text>
        <Button color="primary">시작하기</Button>
      </Stack>
    </Card>
  );
}
```

`Card`의 모서리, 그림자, 안쪽 여백, 글자 크기, 버튼 높이까지 — 따로 지정하지 않아도 모두 시스템의 기본값을 따라간다. 처음부터 일관된 모양으로 떨어지는 것이 정상이다.

## Next

- 색·크기·움직임의 토대를 먼저 훑고 싶다면 → [Systems](../systems/color.md)
- 바로 컴포넌트를 더 보고 싶다면 → [Components Catalog](../components/README.md)
- 다크모드 토글이나 강조색 변경 같은 테마 다루기 → [Theming](../guides/theming.md)
