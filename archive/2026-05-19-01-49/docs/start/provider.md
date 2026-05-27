# Provider Setup

`StudioUIProvider`는 Studio UI의 앱 단위 설정을 다룬다. 다크모드 토글, 기본 강조색 (primary), 상태 색 (status) 의 매핑 — 이 세 가지가 Provider의 책임이다. 컴포넌트 단위의 prop (color, variant, size) 와는 별개로, 앱 전체에 한 번 결정되는 것들 만 여기에 모은다.

## DOM에 영향을 주지 않는 Provider

대부분의 디자인 시스템 Provider는 자식을 `<div>` 또는 `<ThemeContext.Provider>` 로 감싸 DOM 트리에 wrapper 노드를 추가한다. Studio UI의 Provider는 다르다. 자식을 그대로 통과시키고, 대신 `documentElement` 에 데이터 속성과 CSS 변수를 직접 설정한다.

```tsx
<StudioUIProvider isDark={false} primaryColor="terracotta">
  <YourApp />
</StudioUIProvider>
```

위 코드의 DOM 결과는 다음과 같다.

```html
<html data-theme="light" style="--primary: #c45a3a; ...">
  <body>
    <!-- YourApp 내용이 그대로 -->
  </body>
</html>
```

`<YourApp>` 위에 추가 wrapper가 없다. Provider 자체는 React 차원에선 존재하지만 DOM 차원에선 투명하다. 따라서 레이아웃에 영향을 주지 않고, 어디에 두든 자유롭다.

## Props

Provider는 세 가지 prop을 받는다.

### `isDark`

다크모드 토글이다. `true`이면 다크모드, `false`이면 라이트모드다. 기본값은 `false`다.

```tsx
<StudioUIProvider isDark={true}>
  <App />
</StudioUIProvider>
```

토글의 상태 관리 자체는 Studio UI가 다루지 않는다. localStorage 저장, OS 설정 따라가기, 사용자 토글 버튼 — 이 모두 호스트 앱이 직접 다룬다. Studio UI는 현재가 다크인가 아닌가 만 받는다.

OS 설정을 따라가는 흔한 패턴은 다음과 같다.

```tsx
function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return (
    <StudioUIProvider isDark={isDark}>
      <YourApp />
    </StudioUIProvider>
  );
}
```

### `primaryColor`

앱 전체의 기본 강조색이다. 8 가지 accent 색 중 하나로 지정한다. 기본값은 `terracotta`다.

```tsx
<StudioUIProvider primaryColor="sage">
  <App />
</StudioUIProvider>
```

사용 가능한 값은 다음 8 가지다.

```ts
type AccentColor =
  | 'terracotta' | 'rust' | 'mustard' | 'sage'
  | 'mauve' | 'teal' | 'sky' | 'stone';
```

컴포넌트에서 `color="primary"` 라고 적으면 위에서 지정한 primaryColor를 따라간다. 따라서 primary 색을 한 번 바꾸면 앱 전체의 primary로 표시된 모든 컴포넌트 가 같이 변한다.

```tsx
// Provider에서 primaryColor="sage"
<Button color="primary">저장</Button>  // sage 색으로 렌더링
```

### `statusColors`

`error`, `warning`, `success`, `info` 네 가지 상태에 대응되는 accent 색의 매핑이다. 기본 매핑은 다음과 같다.

| status | 기본 색 |
|---|---|
| `error` | `rust` |
| `warning` | `mustard` |
| `success` | `sage` |
| `info` | `sky` |

이 매핑은 의도적으로 결정된 것이며, 변경하지 않는 것을 권장한다. 다만 도메인 특수 사정이 있는 경우 (예: 의료 앱에서 success를 다른 색으로 표현해야 하는 경우) `statusColors` prop으로 일부를 덮어쓸 수 있다.

```tsx
<StudioUIProvider statusColors={{ success: 'teal' }}>
  <App />
</StudioUIProvider>
```

명시되지 않은 status는 기본 매핑을 유지한다.

## Provider의 위치

Provider는 앱의 최상단에 한 번 두는 것을 원칙으로 한다. 중첩된 Provider는 지원하지 않는다. (라이트와 다크가 한 화면에 공존하는 경우는 컴포넌트 차원이 아닌 별도 토큰 적용 방식으로 다룬다.)

전형적인 위치는 다음과 같다.

### Next.js (app router)

```tsx
// app/layout.tsx
import { StudioUIProvider } from '@studio-ui/web';
import '@studio-ui/web/styles.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <StudioUIProvider isDark={false} primaryColor="terracotta">
          {children}
        </StudioUIProvider>
      </body>
    </html>
  );
}
```

### Vite + React

```tsx
// main.tsx
import { createRoot } from 'react-dom/client';
import { StudioUIProvider } from '@studio-ui/web';
import '@studio-ui/web/styles.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StudioUIProvider isDark={false} primaryColor="terracotta">
    <App />
  </StudioUIProvider>,
);
```

## ToastProvider

`ToastProvider` 는 `StudioUIProvider` 와 별개의 Provider 다. 토스트 알림이 필요한 앱만 추가로 마운트한다. 책임은 queue + portal + dispatch API 만이며, Toast 의 시각 / auto-dismiss 는 그대로 `Toast` molecule 이 다룬다.

```tsx
import { StudioUIProvider, ToastProvider, useToast, Button } from '@studio-ui/web';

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
      onClick={() => {
        toast.show({ title: '저장됨', status: 'success', duration: 3000 });
      }}
    >
      저장
    </Button>
  );
}
```

`useToast()` 가 반환하는 API:

| 메서드 | 반환 | 동작 |
|---|---|---|
| `show(input)` | toast id (string) | 큐에 토스트 추가. `input` 은 `{ title?, description?, status?, duration? }` |
| `dismiss(id)` | void | 해당 토스트 제거 |
| `dismissAll()` | void | 전체 비움 |

`useToast()` 를 `<ToastProvider>` 바깥에서 호출하면 throw 한다. 토스트가 필요 없는 앱은 `<ToastProvider>` 마운트 안 하면 된다.

## SSR 고려사항

Provider는 mount 시 `documentElement` 에 side-effect를 적용한다. SSR 환경에서는 첫 렌더에 토큰이 적용되지 않은 화면이 잠깐 보일 수 있다. 이를 피하려면 서버 단에서 미리 `<html data-theme="light">` 같은 속성을 마크업에 포함시킨다. 자세한 내용은 [Theming](../guides/theming.md)에 있다.

## Next

- 첫 화면 예제 → [Your First Screen](./first-screen.md)
- 색의 토대 → [Systems → Color](../systems/color.md)
- 다크모드와 강조색 변경 → [Guides → Theming](../guides/theming.md)
