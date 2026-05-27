---
title: Theming
section: Foundations
status: draft
---

# Theming

Studio UI 의 theming 은 앱 단위 결정으로 한정된다. 사용자별 · 화면별 · 컴포넌트별 테마 override 는 지원하지 않는다. 다룰 수 있는 것은 세 가지다: dark 모드 토글, primary 색 변경, status 색 매핑. 셋 다 `StudioUIProvider` 한 prop 에서 닫힌다.

## Mental model

theming 은 *적은 결정을 강하게* 라는 원칙을 따른다. 폰트 패밀리 교체, accent 색 추가, 토큰 직접 override 같은 요구는 시스템 차원에서 막혀 있다. 이런 요구가 생긴다면 토큰 · layer 의 확장으로 다룬다.

| 결정 자리 | prop | 값의 형식 |
|---|---|---|
| dark 모드 토글 | `isDark` | `boolean` |
| primary 색 | `primaryColor` | `PaletteColors` (8 색 중 하나) |
| status 색 매핑 | `statusColors` | `Partial<Record<status, AccentColors>>` |

Provider 의 자세한 API 는 [Get Started / Provider Setup](../get-started/provider-setup.md) 에 있다.

## Dark mode

`isDark` 를 전환하면 `documentElement` 에 `data-theme="dark"` 가 박힌다. 모든 색이 한 곳에서 동시에 뒤집힌다. 값을 어디에 저장하고 동기화할지는 호스트 앱의 책임이다. Studio UI 는 현재 dark 인지 아닌지만 받는다.

```tsx
const [isDark, setIsDark] = useState(false);

<StudioUIProvider isDark={isDark}>
  <App />
</StudioUIProvider>
```

전형적인 패턴은 OS 설정 추적 + 사용자 override 다.

```tsx
type ThemePref = 'system' | 'light' | 'dark';

function useTheme() {
  const [pref, setPref] = useState<ThemePref>('system');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (pref === 'light') return setIsDark(false);
    if (pref === 'dark') return setIsDark(true);
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mql.matches);
    const h = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mql.addEventListener('change', h);
    return () => mql.removeEventListener('change', h);
  }, [pref]);

  return { isDark, pref, setPref };
}
```

## Primary color

앱 전체의 기본 강조색을 8 accent 중 하나로 고른다. default 는 `terracotta` 다.

```tsx
<StudioUIProvider primaryColor="sage">
  <App />
</StudioUIProvider>
```

`color="primary"` 라고 적은 모든 곳이 이 결정을 따라간다. 한 번 바꾸면 앱 전체의 강조색이 함께 바뀐다. 사용자가 직접 고르게 하려면 8 색을 버튼으로 노출하고 `primaryColor` state 를 갈아끼운다.

메커니즘은 다음과 같다. Provider 가 mount 시 `documentElement.style` 에 `--studio-ui-accent-primary-{100..700}` 7 슬롯을 사용자가 고른 색의 슬롯으로 alias 한다. `--studio-ui-system-border-focus` 도 함께 따라간다. 모두 CSS var 의 재선언이므로 layout · paint 비용이 거의 없다.

## Status colors

`error · warning · success · info` 4 status 의 accent 매핑이다. 기본 매핑은 `error → rust · warning → mustard · success → sage · info → sky` 다.

```tsx
<StudioUIProvider statusColors={{ success: 'teal' }}>
  <App />
</StudioUIProvider>
```

명시되지 않은 status 는 기본 매핑을 유지한다. status 가 자기 var 를 가지므로, override 한 번에 `AlertBanner · StatusIcon · Field error · focus ring · Toast` 가 모두 일관되게 반응한다.

### `statusColors` 의 자리

status 색 매핑은 의미와 색의 관계를 정한다. error = 빨강, success = 초록이라는 직관은 학습 없이 읽힌다. `statusColors` Provider prop 은 도메인 의미 자체가 다른 자리 (의료 · 금융처럼 status semantics 가 기본 매핑과 어긋나는 도메인) 의 자리다.

## SSR

Provider 는 mount 시 `documentElement` 에 side effect 를 준다. SSR 에서는 첫 렌더에 default light 화면이 잠깐 보일 수 있다. flash 를 피하려면 서버에서 cookie · header 로 선호를 읽어 `<html data-theme="dark">` 를 처음부터 박는다 (Next.js `app/layout.tsx` 등에서).

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = cookies();
  const isDark = cookieStore.get('theme')?.value === 'dark';

  return (
    <html lang="ko" data-theme={isDark ? 'dark' : 'light'}>
      <body>{children}</body>
    </html>
  );
}
```

`primaryColor` alias 도 같은 방식으로 서버에서 박을 수 있다.

## Next

- [Get Started / Provider Setup](../get-started/provider-setup.md)
- [Color](./color.md)
- [Contributing](../overview/contributing.md)
