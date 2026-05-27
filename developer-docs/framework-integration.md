---
title: Framework Integration
section: Developer Docs
status: draft
absorbs:
  - "—"
tag: eng-only
---

# Framework Integration

호스트 프레임워크별 통합 내부다. 쓰는 사람의 단순 import 한 줄은 [Get Started / Install](../docs/get-started/install.md) 에 있다 — 여기는 그 한 줄이 각 환경에서 어떻게 동작하는지다.

## What ships

각 패키지는 `dist/index.js` + `dist/style.css` 두 산출물을 낸다. 소비자는 둘을 import 한다.

```ts
import "@studio-baeks/studio-ui/styles.css";   // color · motion · system · font · interaction · body global
import "@studio-baeks/studio-ui/styles.css";    // shape · text · width/height intent
import { StudioUIProvider, Button } from "@studio-baeks/studio-ui";
```

`sideEffects: ["**/*.css", "**/*.css.ts"]` 로 CSS 외 JS 는 side-effect 없음을 번들러에 알린다 — 안 쓴 컴포넌트가 묶이지 않는다. non-React 소비자(Tailwind plugin·디자인 스크립트)는 `studio-ui/tokens` subpath 로 토큰 객체만 가져간다.

## Next.js (app router)

`app/layout.tsx` 최상단에서 styles 를 import 하고 body 를 Provider 로 감싼다. SSR 첫 페인트가 light 로 나가 FOUC 가 생기므로, 서버에서 cookie/header 로 `isDark` 를 결정해 `<html data-theme>` 를 처음부터 박는다 — Provider 의 effect 는 client 변경만 처리한다.

```tsx
export default async function RootLayout({ children }) {
  const theme = await getThemeFromCookie();
  return (
    <html data-theme={theme}>
      <body>
        <StudioUIProvider isDark={theme === 'dark'}>{children}</StudioUIProvider>
      </body>
    </html>
  );
}
```

## Vite / Webpack

`main.tsx` 에서 styles import 후 root 를 Provider 로 감싼다. vanilla-extract 가 빌드 시 .css 를 추출하므로 번들러는 평범한 CSS import 로 다룬다 — 별도 플러그인이 소비자 측에 필요 없다 (라이브러리가 이미 .css 로 출하).

## SSR / hydration

Provider 는 mount 시 `documentElement` 에 side-effect 를 준다. 서버 마크업에 `data-theme` 를 미리 박지 않으면 hydration 직후 한 프레임 light 가 보일 수 있다. 토큰은 CSS var 라 hydration mismatch 를 일으키지 않는다 (값이 DOM attribute 가 아니라 CSS 차원). 자세한 FOUC 처리는 [Theming](./theming.md).

## Next

- [Performance](./performance.md)
