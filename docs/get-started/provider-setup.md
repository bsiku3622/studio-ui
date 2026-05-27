---
title: Provider Setup
section: Get Started
status: draft
---

# Provider Setup

## Goal

`StudioUIProvider` 의 세 가지 prop 을 이해하고, 토스트가 필요한 앱에 `ToastProvider` 를 더한다. 두 Provider 는 독립이며 책임이 다르다.

`StudioUIProvider` 는 앱 단위로 한 번 결정되는 값만 다룬다. dark 모드 · primaryColor · statusColors 가 그 자리다. 컴포넌트 단위 prop (`color · variant · size`) 과는 직교한다.

내부 메커니즘 (`documentElement` 에 inline CSS 변수를 쓰는 방식과 새 색 slot 을 더하는 방법) 은 [Developer Docs / Theming](/developer-docs/theming) 에 있다. 운영 패턴은 [Foundations / Theming](../foundations/theming.md) 이 다룬다.

## Prereqs

- [Install](./install.md) 완료 — `@studio-baeks/studio-ui/styles.css` 가 import 되어 있다.
- 호스트 앱이 React 18+ 의 client tree 를 가진다 (Provider 는 `useEffect` 로 side-effect 를 건다).

## Mental model — no DOM footprint

대부분의 디자인 시스템 Provider 는 자식을 wrapper 노드로 감싼다. `StudioUIProvider` 는 그렇게 하지 않는다. 자식을 그대로 통과시키고, `documentElement` 의 `data-theme` 속성과 inline CSS 변수만 갱신한다.

```tsx
<StudioUIProvider isDark={false} primaryColor="terracotta">
  <YourApp />
</StudioUIProvider>
```

DOM 결과는 다음과 같다.

```html
<html data-theme="light" style="--studio-ui-accent-primary-500: …;">
  <body><!-- YourApp 내용이 그대로 --></body>
</html>
```

React tree 차원에 Provider 는 존재하지만 DOM 차원에는 wrapper 가 없다. App root 의 레이아웃이 영향받지 않는다는 보장이 여기서 나온다.

## Props

### `isDark`

dark 모드 토글. `true` → dark, `false` → light. 기본 `false`. Provider 는 `documentElement.dataset.theme` 을 `"dark"` 또는 `"light"` 로 쓴다.

상태 관리는 호스트 앱이 책임진다. localStorage · OS 설정 추적 · 토글 버튼은 시스템 밖이다. Studio UI 는 *현재 어느 모드인지* 만 받는다.

OS 설정을 따라가려면 `prefers-color-scheme` 미디어 쿼리를 구독한다.

```tsx
const [isDark, setIsDark] = useState(false);

useEffect(() => {
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  setIsDark(mql.matches);
  const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
  mql.addEventListener('change', handler);
  return () => mql.removeEventListener('change', handler);
}, []);
```

### `primaryColor`

앱 전체의 기본 강조색. 8 palette 중 하나. 기본 `terracotta`.

```ts
type PaletteColors =
  | 'terracotta' | 'rust' | 'mustard' | 'sage'
  | 'mauve' | 'teal' | 'sky' | 'stone';
```

컴포넌트가 `color="primary"` 를 받으면 이 값을 따라간다. Provider 는 7 개 slot 변수 (`--studio-ui-accent-primary-100` ~ `-700`) 를 선택된 색의 slot 으로 alias 한다. 한 번 바꾸면 `primary` 로 표시된 모든 자리가 함께 따라온다.

### `statusColors`

`error · warning · success · info` 4 상태의 accent 매핑. 기본은 `error → rust · warning → mustard · success → sage · info → sky` 다. 도메인 의미가 다른 자리에서 일부만 덮어쓴다. 명시되지 않은 status 는 기본 매핑을 유지한다.

```tsx
<StudioUIProvider statusColors={{ success: 'teal' }}>
  <App />
</StudioUIProvider>
```

## Placement

앱 루트에 한 번 둔다. 중첩 Provider 는 지원하지 않는다. 마지막에 mount 된 Provider 가 `documentElement` 를 덮어쓴다.

```tsx
// Next.js — app/layout.tsx
<html lang="ko">
  <body>
    <StudioUIProvider isDark={false} primaryColor="terracotta">
      {children}
    </StudioUIProvider>
  </body>
</html>

// Vite — main.tsx
createRoot(el).render(
  <StudioUIProvider isDark={false} primaryColor="terracotta">
    <App />
  </StudioUIProvider>,
);
```

## ToastProvider

`StudioUIProvider` 와 별개의 Provider 다. 토스트를 쓰는 앱만 추가로 mount 한다. 책임은 queue + portal region + dispatch API 세 가지뿐이며, 시각 표현과 auto-dismiss 는 `Toast` molecule 이 결정한다.

```tsx
import { StudioUIProvider, ToastProvider, useToast, Button } from '@studio-baeks/studio-ui';

function App() {
  return (
    <StudioUIProvider primaryColor="terracotta">
      <ToastProvider>
        <YourApp />
      </ToastProvider>
    </StudioUIProvider>
  );
}

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      color="primary"
      onClick={() =>
        toast.show({ title: '저장됨', status: 'success', duration: 3000 })
      }
    >
      저장
    </Button>
  );
}
```

`useToast()` 는 `show(input) → id` · `dismiss(id)` · `dismissAll()` 세 함수를 반환한다. `<ToastProvider>` 바깥에서 호출하면 throw 한다.

## SSR

Provider 는 client mount 시점에 `documentElement` 의 속성과 변수를 쓴다. SSR 환경에서는 첫 paint 에 dark 모드 · primary 적용 전의 화면이 짧게 보일 수 있다. `<html data-theme="light">` 또는 `"dark"` 를 서버 마크업에 미리 적어두면 그 갭이 사라진다. 자세한 패턴은 [Foundations / Theming](../foundations/theming.md) 에 있다.

## Verification

- 브라우저 devtools 에서 `<html>` 에 `data-theme="light"` 가 잡힌다 (`isDark={false}` 인 경우).
- `<html>` inline style 에 `--studio-ui-accent-primary-500` 부터 7 개의 alias 변수가 보인다.
- `<Button color="primary">` 가 `primaryColor` 로 채워진다. 색을 바꾸면 즉시 따라온다.

## Next steps

- [Your First Screen](./your-first-screen.md)
- [Foundations / Color](../foundations/color.md)
- [Foundations / Theming](../foundations/theming.md)
