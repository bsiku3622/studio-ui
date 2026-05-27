# Overlay Positioning

Studio UI 의 overlay 계열 컴포넌트가 자기 popup 을 화면 어디에 어떻게 자리잡는지 를 다룬다. Popover backing 한 자리가 여러 컴포넌트의 자리 잡기를 책임지므로, 동작과 한계를 한 곳에서 본다.

## 어떤 컴포넌트가 이 자리에 해당하는가

다음 컴포넌트가 모두 같은 backing 을 공유한다 — 자리 잡기 정책이 같다.

- `Popover` (Molecule, generic)
- `Tooltip`, `Menu`, `Dropdown`, `Select`, `MultiSelect`, `DatePicker` (Molecules)

별도 portal 을 쓰는 자리 (`Modal`, `Drawer`, `CommandPalette`, `ToastProvider`) 는 *여기 해당하지 않음*. 각자 자기 portal 구현.

## 자리 잡기 3 동작

popup 이 trigger 옆에 *정좌표로 자리잡되 부모의 overflow 에 잘리지 않고 스크롤 시 같이 움직이는* 자리. 이 자리를 만들기 위해 backing 이 다음 3 동작을 수행한다.

### 1. Scroll-context portal

popup 은 trigger 의 *closest scroll parent* (overflow `auto`/`scroll`/`overlay` 인 ancestor) 로 portal 된다. `position: absolute`, scroll parent 기준 좌표.

`<main>` 같은 자체 overflow 컨테이너 안에 trigger 가 있으면 popup 도 main 의 자식이 되므로 :

- main 의 스크롤이 popup 과 trigger 를 *같은 compositor 프레임* 에서 이동시킴 — JS scroll 추적 없이 lag 0
- Card 같은 중간 `overflow: hidden` 부모를 그냥 escape — popup 이 Card 의 자식이 아니므로 잘리지 않음

scroll parent 가 없는 경우 (body 자체가 scroll 인 단순 페이지) `document.body` 로 fallback.

### 2. Auto-flip (collision-aware side · align)

지정한 `side` / `align` 이 viewport 의 edge 에 잘리면 *반대편* 으로 자동 flip.

- `side="bottom"` 이지만 아래 공간 부족 → `top` 으로
- `side="right"` 이지만 우측 공간 부족 → `left` 로
- `align="start"` 이지만 우측 잘림 → `end` 로 (또는 반대)

양쪽 다 부족이면 preferred 유지 (그 자리에서 그나마 보이게). 실제 적용된 자리는 `data-side` / `data-align` DOM 속성으로 노출되어 CSS 의 arrow 방향 등에 활용 가능.

`center` align 은 flip 대상 아님 (대칭이라 flip 의미 없음).

### 3. 2-pass measure

popup 크기를 모른 채로는 정좌표를 계산할 수 없으므로 첫 mount 는 *위치 모르는 hidden 자리* 로 시작 :

1. `document.body` 에 `visibility: hidden` 으로 임시 portal (size 측정 자리)
2. `useLayoutEffect` 가 scroll parent 결정 + 좌표 계산 + flip 판정
3. 진짜 scroll parent 로 portal 재이동 + 정좌표 + visible

비용은 open 시점 1 회. 시각상 보이지 않음.

## 알려진 한계

위 3 동작의 *결정의 그림자*. 발견 시 즉시 fix 가 아니라 *시스템이 의식적으로 받아들이는* 자리.

### 4.1 Popup 폭이 scroll parent 의 가용 폭보다 넓을 때

flip 으로 풀 수 없는 *사이즈 문제*. Tooltip 의 매우 긴 텍스트가 좁은 container 안에 있는 드문 케이스, 또는 trigger 가 scroll parent 의 edge 에 정확히 붙어 양쪽 다 부족인 케이스.

- **현재 영향** : Select/Dropdown/DatePicker 의 popup 은 trigger 폭과 비슷한 자리에 머무르고 auto-flip 이 대부분 해결. 실 발생 매우 드묾.
- **회피** : Tooltip 의 텍스트를 짧게, 또는 trigger 위치를 edge 에서 떼서 디자인.

### 4.2 Scroll parent 에 `position: relative` 강제

popup 의 absolute 좌표는 *positioned ancestor 기준* 이라는 CSS 정의 때문에, scroll parent 가 static 이면 backing 이 inline style 로 `relative` 부여 (body 는 예외).

- `position: relative` 자체는 offset 0,0 — 다른 element 안 움직임
- **잠재 영향** : 호스트 앱이 그 scroll parent 안에 *absolute 자식* 을 두고 있다면 그 자식의 좌표 기준이 갑자기 바뀜. 드뭄.
- **회피** : 호스트 앱이 scroll parent 자체에 명시적으로 `position: relative` (또는 다른 positioned 값) 부여하면 backing 이 덮어쓰지 않음.

### 4.3 Nested scroll parent (미검증)

두 단계 이상 nested 인 scroll parent 안에 trigger 가 있는 경우 (예 : `<main>` 안 `<aside>` 안 `<ul>`).

- 이론상 가장 안쪽 scroll parent 에 popup 이 들어가므로, 안쪽 스크롤 시 trigger 와 함께 자연 이동, 바깥 스크롤 시 안쪽 container 전체가 함께 이동
- **현재 상태** : 실 환경 검증 안 됨. Studio UI 의 AppFrame 은 single-level scroll 이라 자리 안 만들어짐
- **위험** : 위 가정과 다른 거동이 발견되면 별도 fix 필요

### 4.4 첫 마운트 2-pass 의 cost

`createPortal` target 변경 시 DOM 노드가 한 번 재마운트됨 (body → scroll parent). 비용은 open 시점 1 회 + 시각상 0 (첫 mount 는 hidden).

- **잠재 영향** : `fadeIn` animation 이 두 번 발화 (첫 mount 도 animation rule 적용됨). 첫 mount 는 hidden 이라 시각상 안 보이지만 브라우저 overhead 가산.
- **회피 불가** : popup size 측정이 mount 후만 가능하므로 첫 hidden mount 는 architectural 자리.

## 짝 자리

- 결정의 *왜* 와 시도/롤백 history : `docs/reports/2026-05-14-13-54-popover-scroll-clip.md`
- 사용처 컴포넌트 (Popover, Tooltip, Select, …) 의 props · examples : 각 컴포넌트 페이지
- CSS Anchor Positioning 도입 시점 검토 : 위 한계 중 4.2 / 4.4 가 해소 가능. 현재 (2026-05) 브라우저 지원 부족으로 미적용.
