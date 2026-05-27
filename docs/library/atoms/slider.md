---
title: Slider
section: Component Library / Atoms
layer: atom
category: form
status: stable
---

# Slider

range 입력. native `<input type="range">` 위에 vendor pseudo 로 track 6px · thumb 16px 시각을 입혔다. fill 비율은 inline `style` 로 계산되는 두 atom (Slider · ProgressBar) 중 하나 — 비율은 토큰이 아니라 계산된 수이므로 예외다.

```tsx
import { Slider } from "@studio-baeks/studio-ui";

<Slider defaultValue={40} />
```

---

## When to use

- 연속 또는 step 단위 수치 입력 — 볼륨 · 밝기 · 가격 범위 · 그래픽 파라미터.
- 정확한 수치보다 *대략적인 위치* 가 의미인 입력.

## When not to use

- 정확한 수치 입력이라면 [`Field`](./field.md) (`type="number"`).
- 이산적인 선택지(5개 이하) 라면 [`Radio`](./radio.md) (혹은 molecule [`RadioGroup`](../molecules/radio-group.md)).
- 진행률을 *표시만* 한다면 marker atom [`ProgressBar`](./progress-bar.md) (인터랙션 없음).
- 별점이라면 [`Rating`](./rating.md).

---

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `AccentColors` | `"primary"` | fill 색. SurfaceColors 는 받지 않는다 |
| `value` | `number` | — | controlled 값 |
| `defaultValue` | `number` | — | uncontrolled 초기값 |
| `min` | `number` | `0` | 최소값 |
| `max` | `number` | `100` | 최대값 |
| `step` | `number` | `1` | 증가 단위 |
| `disabled` | `boolean` | — | 비활성 상태 |
| `ref` | `Ref<HTMLInputElement>` | — | 네이티브 element ref |

추가로 [`LayoutableProps`](../../foundations/layout.md) (`width · grow` 등) 와 native `InputHTMLAttributes` (`onChange · onInput · name · aria-* · data-*` 등, `color · type · value · defaultValue · min · max · step` 제외) 를 forward 한다.

`size` 는 없다 — Slider 는 단일 intrinsic (track 6px · thumb 16px) 으로 고정.

---

## Examples

### Basic

```tsx
<Slider defaultValue={50} />
<Slider defaultValue={30} color="sage" />
```

### Controlled

```tsx
const [volume, setVolume] = useState(40);

<Slider
  value={volume}
  onChange={(e) => setVolume(Number(e.target.value))}
  aria-label="Volume"
/>
```

### Range + step

```tsx
<Slider min={0} max={1} step={0.1} defaultValue={0.5} />
<Slider min={-100} max={100} step={5} defaultValue={0} />
```

### Layout forward

```tsx
<Stack direction="row" gap="sm" align="center">
  <Text variant="caption">Volume</Text>
  <Slider grow defaultValue={50} />
  <Text variant="caption">50%</Text>
</Stack>
```

---

## Composition rules

- **Raw HTML 1회** — Slider 는 자기 root `<input type="range">` 만 직접 렌더한다. track · thumb 시각은 CSS pseudo (`::-webkit-slider-thumb` 등) 가 그린다.
- **inline style 예외** — fill width 는 `value/max` 비율이라 계산값이 inline `backgroundSize` 로 들어간다. 토큰의 *수치* 가 아니라 *비율* 이므로 절대 규칙 2 의 예외.
- **color 제약** — SurfaceColors 는 받지 않는다.

---

## Accessibility

- 네이티브 `<input type="range">` — 키보드 화살표 이동 · Home/End · PageUp/Down 자동.
- 라벨 없이 단독 사용 시 `aria-label` 부여 ("Volume" · "Brightness" 등).
- 현재 값과 의미를 추가로 알리고 싶다면 `aria-valuetext` 사용.

---

## Related

- [`Field`](./field.md) — `type="number"` 정확한 수치 입력
- [`ProgressBar`](./progress-bar.md) — 인터랙션 없는 진행률 표시
- [`Rating`](./rating.md) — 별점

## See also

- [Color foundation](../../foundations/color.md) — accent 색
- [Accessibility foundation](../../foundations/accessibility.md) — range a11y
