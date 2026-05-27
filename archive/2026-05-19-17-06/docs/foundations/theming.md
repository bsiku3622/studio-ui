---
title: Theming
section: Foundations
status: draft
---

# Theming

Studio UI 의 theming 은 앱 단위 한 번 결정으로 한정된다. 사용자별·화면별·컴포넌트별 테마 override 는 지원하지 않는다. 다룰 수 있는 것은 세 가지다 — 다크모드 토글, primary 색 변경, status 색 매핑. 셋 다 `StudioUIProvider` prop 으로 다룬다. Provider API 는 [Get Started / Provider Setup](../get-started/provider-setup.md).

**여기서 다루지 않는 것 (paired)** — Provider 가 `documentElement.style` 로 var alias 를 거는 메커니즘, 새 색 slot 추가 절차는 [Developer Docs / Theming](../overview/tour-guide.md).

## Dark mode

Provider 의 `isDark` 를 전환한다. 값을 어디에 저장·동기화할지는 호스트 앱 책임이다 — Studio UI 는 현재 다크인지 아닌지만 받는다.

```tsx
const [isDark, setIsDark] = useState(false);
<StudioUIProvider isDark={isDark}>
  <App />
  <Button onClick={() => setIsDark((v) => !v)}>{isDark ? '라이트로' : '다크로'}</Button>
</StudioUIProvider>
```

가장 권장되는 패턴은 OS 설정 추적 + 사용자 override 다.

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

앱 전체의 기본 강조색을 8 accent 중 하나로 고른다 (기본 `terracotta`).

```tsx
<StudioUIProvider primaryColor="sage"><App /></StudioUIProvider>
```

`color="primary"` 라고 적은 모든 곳이 이를 따라간다 — 한 번 바꾸면 앱 전체의 강조색이 함께 바뀐다. 사용자가 고르게 하려면 8 색을 버튼으로 노출하고 `primaryColor` state 를 갈아끼운다.

## Status colors

`error · warning · success · info` 의 accent 매핑. 기본은 `error→rust · warning→mustard · success→sage · info→sky`. 특정 status 만 override 한다.

```tsx
<StudioUIProvider statusColors={{ success: 'teal' }}><App /></StudioUIProvider>
```

명시되지 않은 status 는 기본 매핑을 유지한다.

### Why changing status colors is discouraged

status 색 매핑은 의미와 색의 관계를 정한다. error=빨강, success=초록 이라는 직관은 학습 없이 읽힌다. 이 관계를 흔들면 사용자는 매번 색의 의미를 다시 학습해야 한다. 의료·금융처럼 도메인 특수 사정이 있을 때만 변경을 권장한다.

## SSR

Provider 는 mount 시 `documentElement` 에 side-effect 를 준다. SSR 에서 첫 렌더에 기본 light 화면이 잠깐 보일 수 있다 — 서버에서 cookie/header 로 선호를 읽어 `<html data-theme="dark">` 를 처음부터 박으면 flash 를 피한다 (Next.js `app/layout.tsx`).

## Beyond these three

폰트 패밀리 교체, accent 색 추가, 토큰 직접 override 같은 요구는 시스템 차원에서 막혀 있다. 이런 요구가 생기면 토큰·layer 확장(기여)으로 다룬다 → [Developer Docs / Theming](../overview/tour-guide.md) · [Contributing](../overview/contributing.md).

## Next

- Provider API → [Get Started / Provider Setup](../get-started/provider-setup.md)
- 색의 토대 → [Color System](./color.md)
- 메커니즘 → [Developer Docs / Theming](../overview/tour-guide.md)
