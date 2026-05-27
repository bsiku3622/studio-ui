# Theming

Studio UI의 theming은 앱 단위 한 번 결정 으로 한정된다. 사용자별 테마, 화면별 테마, 컴포넌트별 테마 override는 지원하지 않는다. 다룰 수 있는 것은 다음 셋이다.

1. **다크모드 토글** — light / dark
2. **Primary 색 변경** — 8 가지 accent 색 중 하나
3. **Status 색 매핑 변경** — error/warning/success/info의 색 매핑

세 가지 모두 `StudioUIProvider` 의 prop으로 다룬다. 자세한 Provider API는 [Start → Provider](../start/provider.md) 에 있다.

## 다크모드 토글

가장 일반적인 theming 요구다. Provider의 `isDark` prop을 전환한다.

```tsx
const [isDark, setIsDark] = useState(false);

return (
  <StudioUIProvider isDark={isDark}>
    <App />
    <Button onClick={() => setIsDark((v) => !v)}>
      {isDark ? '라이트로' : '다크로'}
    </Button>
  </StudioUIProvider>
);
```

### 상태 관리는 호스트 앱이 다룬다

`isDark` 의 값을 어디에 저장할지, 어떻게 동기화할지는 호스트 앱의 책임이다. Studio UI는 현재가 다크인가 아닌가 만 받는다.

흔한 패턴 세 가지를 정리한다.

#### OS 설정 따라가기

```tsx
function App() {
  const [isDark, setIsDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return <StudioUIProvider isDark={isDark}>...</StudioUIProvider>;
}
```

#### localStorage에 저장

```tsx
function App() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return <StudioUIProvider isDark={isDark}>...</StudioUIProvider>;
}
```

#### OS 설정 + 사용자 override

OS 설정을 따라가되, 사용자가 명시적으로 토글한 경우 그 선택을 우선한다. 가장 흔히 권장되는 패턴이다.

```tsx
type ThemePref = 'system' | 'light' | 'dark';

function useTheme() {
  const [pref, setPref] = useState<ThemePref>('system');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (pref === 'light') setIsDark(false);
    else if (pref === 'dark') setIsDark(true);
    else {
      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      setIsDark(mql.matches);
      const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    }
  }, [pref]);

  return { isDark, pref, setPref };
}
```

## Primary 색 변경

앱 전체의 기본 강조색을 8 가지 중에서 선택한다.

```tsx
<StudioUIProvider primaryColor="sage">
  <App />
</StudioUIProvider>
```

사용 가능한 값:

```ts
type AccentColor =
  | 'terracotta' | 'rust' | 'mustard' | 'sage'
  | 'mauve' | 'teal' | 'sky' | 'stone';
```

기본값은 `terracotta` 다.

### `color="primary"` 가 따라간다

컴포넌트에서 `color="primary"` 라고 적은 모든 곳은 위에서 지정한 primary 색을 따라간다.

```tsx
// Provider에서 primaryColor="sage"
<Button color="primary">저장</Button>          // sage
<Chip color="primary">활성</Chip>              // sage
<AlertBanner status="default">알림</AlertBanner>  // sage (default가 primary로 해석됨)
```

따라서 primary 색을 한 번 바꾸면 앱 전체의 모든 강조 색이 함께 바뀐다.

### 사용자가 primary를 고르게 하기

종종 사용자에게 primary 색 선택권을 주는 경우가 있다. 다음과 같이 구현한다.

```tsx
const ACCENT_COLORS = [
  'terracotta', 'rust', 'mustard', 'sage',
  'mauve', 'teal', 'sky', 'stone',
] as const;

function App() {
  const [primaryColor, setPrimaryColor] = useState<AccentColor>('terracotta');

  return (
    <StudioUIProvider primaryColor={primaryColor}>
      <Inline gap="sm">
        {ACCENT_COLORS.map((color) => (
          <Button
            key={color}
            color={color}
            variant={color === primaryColor ? 'solid' : 'outline'}
            onClick={() => setPrimaryColor(color)}
          >
            {color}
          </Button>
        ))}
      </Inline>
    </StudioUIProvider>
  );
}
```

## Status 색 매핑 변경

`error`, `warning`, `success`, `info` 의 강조 색을 다른 accent 색으로 매핑한다. 기본 매핑은 다음과 같다.

| status | 기본 색 |
|---|---|
| `error` | `rust` |
| `warning` | `mustard` |
| `success` | `sage` |
| `info` | `sky` |

특정 status만 override하려면 `statusColors` prop을 사용한다.

```tsx
<StudioUIProvider
  statusColors={{
    success: 'teal',  // success를 teal로
    error: 'rust',    // error는 기본 유지 (이 줄은 생략 가능)
  }}
>
  <App />
</StudioUIProvider>
```

명시되지 않은 status는 기본 매핑을 유지한다.

### 변경을 권장하지 않는 이유

status 색의 매핑은 의미와 색의 관계 를 결정한다. error가 빨강 계열, success가 초록 계열이라는 직관은 사용자가 학습하지 않아도 읽힌다. 이 관계를 흔들면 사용자는 매번 색의 의미를 다시 학습해야 한다.

도메인 특수 사정 (예: 의료, 금융) 으로 색의 의미가 다른 경우에만 변경을 권장한다.

## SSR 고려사항

Provider는 mount 시 `documentElement` 에 side-effect를 적용한다. SSR 환경에서는 첫 렌더에 토큰이 적용되지 않은 기본 light 화면 이 잠깐 보일 수 있다.

이를 피하려면 서버 단에서 미리 다음을 출력한다.

```html
<html data-theme="dark" style="--primary: ...">
  ...
</html>
```

Next.js의 경우 `app/layout.tsx` 에서 쿠키 또는 헤더로 사용자 선호를 읽어 SSR 시점에 데이터 속성을 설정한다.

```tsx
// app/layout.tsx
export default async function RootLayout({ children }) {
  const theme = await getThemeFromCookie();  // 호스트 앱 로직
  return (
    <html data-theme={theme}>
      <body>
        <StudioUIProvider isDark={theme === 'dark'}>
          {children}
        </StudioUIProvider>
      </body>
    </html>
  );
}
```

이는 flash of unstyled theme 을 피하는 일반적인 패턴이다.

## 더 깊은 커스터마이즈가 필요한 경우

Studio UI는 위 세 가지를 넘는 theming을 지원하지 않는다. 폰트 패밀리 교체, accent 색 자체 추가, 토큰 직접 override 같은 요구는 시스템 차원에서 막혀 있다.

이런 요구가 발생한다면, 시스템 자체 를 fork하거나 contribution으로 다룬다. 자세한 내용은 [Contributing](../contributing.md) 참조.

## Next

- Provider API 자세히 → [Start → Provider](../start/provider.md)
- 색의 토대 → [Color](../systems/color.md)
- 시스템 내부의 토큰 정의 → [Values](../reference/values.md)
