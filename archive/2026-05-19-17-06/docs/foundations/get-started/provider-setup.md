---
title: Provider Setup
section: Get Started
status: draft
---

# Provider Setup

`StudioUIProvider` 는 앱 단위 설정을 다룬다 — 다크모드, 기본 강조색(primary), 상태 색(status). 컴포넌트 단위 prop(color · variant · size)과 별개로, 앱 전체에 한 번 결정되는 것만 여기 모은다.

여기서 다루지 않는 것 — Provider 가 `documentElement.style` 로 var 를 거는 메커니즘과 새 색 slot 추가는 [Developer Docs / Theming](../overview/tour-guide.md). 테마를 사용하는 패턴은 [Foundations / Theming](../foundations/theming.md).

## No DOM footprint

대부분의 디자인 시스템 Provider 는 자식을 wrapper 노드로 감싼다. Studio UI 는 자식을 그대로 통과시키고, 대신 `documentElement` 에 데이터 속성과 CSS 변수를 직접 설정한다.

```tsx
<StudioUIProvider isDark={false} primaryColor="terracotta">
  <YourApp />
</StudioUIProvider>
```

DOM 결과는 다음과 같다.

```html
<html data-theme="light" style="--primary: …;">
  <body><!-- YourApp 내용이 그대로 --></body>
</html>
```

`<YourApp>` 위에 추가 wrapper 가 없다. React 차원엔 존재하지만 DOM 차원엔 투명하다. 레이아웃에 영향을 주지 않으니 어디에 두든 자유롭다.

## Props

### `isDark`

다크모드 토글. `true`=다크, `false`=라이트, 기본 `false`. 토글의 상태 관리(localStorage · OS 설정 추적 · 버튼)는 호스트 앱이 다룬다. Studio UI 는 현재 다크인지 아닌지만 받는다.

```tsx
const [isDark, setIsDark] = useState(false);
useEffect(() => {
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  setIsDark(mql.matches);
  const h = (e: MediaQueryListEvent) => setIsDark(e.matches);
  mql.addEventListener('change', h);
  return () => mql.removeEventListener('change', h);
}, []);
```

### `primaryColor`

앱 전체의 기본 강조색. 8 accent 중 하나, 기본 `terracotta`.

```ts
type AccentColor =
  | 'terracotta' | 'rust' | 'mustard' | 'sage'
  | 'mauve' | 'teal' | 'sky' | 'stone';
```

컴포넌트에서 `color="primary"` 라고 쓰면 이 값을 따라간다. primary 를 한 번 바꾸면 primary 로 표시된 모든 컴포넌트가 같이 변한다.

### `statusColors`

`error · warning · success · info` 4 상태의 accent 매핑. 기본은 `error→rust · warning→mustard · success→sage · info→sky`. 의도적으로 정해진 매핑이라 변경을 권장하지 않지만, 도메인 특수 사정이 있으면 일부를 덮어쓸 수 있다.

```tsx
<StudioUIProvider statusColors={{ success: 'teal' }}>
  <App />
</StudioUIProvider>
```

명시되지 않은 status 는 기본 매핑을 유지한다.

## Placement

앱 최상단에 한 번 둔다. 중첩 Provider 는 지원하지 않는다.

```tsx
// Next.js — app/layout.tsx
<html lang="ko"><body>
  <StudioUIProvider isDark={false} primaryColor="terracotta">{children}</StudioUIProvider>
</body></html>

// Vite — main.tsx
createRoot(el).render(
  <StudioUIProvider isDark={false} primaryColor="terracotta"><App /></StudioUIProvider>,
);
```

## ToastProvider

`StudioUIProvider` 와 별개의 Provider 다. 토스트가 필요한 앱만 추가로 마운트한다. 책임은 queue + portal + dispatch API 뿐이고, 시각 · auto-dismiss 는 `Toast` molecule 이 다룬다.

```tsx
function App() {
  return (
    <StudioUIProvider primaryColor="terracotta">
      <ToastProvider><YourApp /></ToastProvider>
    </StudioUIProvider>
  );
}
function SaveButton() {
  const toast = useToast();
  return <Button onClick={() => toast.show({ title: '저장됨', status: 'success', duration: 3000 })}>저장</Button>;
}
```

`useToast()` 는 `show(input) → id` · `dismiss(id)` · `dismissAll()` 을 반환한다. `<ToastProvider>` 바깥에서 호출하면 throw 한다.

## SSR

Provider 는 mount 시 `documentElement` 에 side-effect 를 준다. SSR 에서 첫 렌더에 토큰이 적용되지 않은 화면이 잠깐 보일 수 있다 — 서버에서 `<html data-theme="light">` 를 미리 마크업에 포함하면 피할 수 있다. 자세한 내용은 [Foundations / Theming](../foundations/theming.md).

## Next

- 첫 화면 예제 → [Your First Screen](./your-first-screen.md)
- 색의 토대 → [Foundations / Color](../foundations/color.md)
- 다크 · 강조색 운용 → [Foundations / Theming](../foundations/theming.md)
