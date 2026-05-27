<p align="center">
  <a href="https://studio-ui.bsiku.dev">
    <img alt="Studio Baeks × Studio UI — Modern Editorial & Quiet Cream design system" src="https://raw.githubusercontent.com/bsiku3622/studio-ui/main/workspace/app/public/banner-readme@2x.png" width="100%" />
  </a>
</p>

# @studio-baeks/studio-ui

[![CI](https://github.com/bsiku3622/studio-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/bsiku3622/studio-ui/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/%40studio-baeks%2Fstudio-ui.svg)](https://www.npmjs.com/package/@studio-baeks/studio-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Modern Editorial & Quiet Cream** — the design system by Studio Baeks. Warm cream surfaces, neutral dark mode, OKLCH-tuned accents, and a single set of orthogonal tokens that drive every layer.

📖 **Docs**: [studio-ui.bsiku.dev](https://studio-ui.bsiku.dev) · **Source**: [github.com/bsiku3622/studio-ui](https://github.com/bsiku3622/studio-ui)

---

## Why Studio UI

- **Five orthogonal systems** — Color · Shape · Motion · Interaction · Layout. Each prop comes from exactly one system; no overlap, no fallback chains.
- **Five absolute rules** — TS tokens are the only source of values, CSS classes the only application, Primitive raw HTML the only escape hatch. Express new requirements by extending the system, never by local override.
- **One coordinate space** — every component uses the same 5-step ladder (`xs · sm · md · lg · xl`), the same `ResponsiveValue<T>`, the same intent vocabulary.
- **Zero runtime cost** — tokens compile to CSS variables at build time via [`vanilla-extract`](https://vanilla-extract.style). Runtime resolvers only stitch class names.

## Install

```bash
pnpm add @studio-baeks/studio-ui react react-dom
```

```ts
import "@studio-baeks/studio-ui/styles.css";
```

That one import registers every CSS variable (palette, motion durations, typography, shape ladder, layout chrome) at `:root`. Components read from it; you never write `var(--studio-ui-*)` by hand.

### Subpath entries

| Subpath | What |
|---|---|
| `@studio-baeks/studio-ui` | Full React API (Provider · Primitives · Atoms · Molecules · Components · Templates) |
| `@studio-baeks/studio-ui/tokens` | `tokens` object + types only, for non-React consumers (Tailwind plugins, design scripts, future mediums) |
| `@studio-baeks/studio-ui/styles.css` | Compiled CSS — one import at app root |

## Quick start

```tsx
import { StudioUIProvider, Stack, Button, Text } from "@studio-baeks/studio-ui";

export const App = () => (
  <StudioUIProvider isDark={false} primaryColor="terracotta">
    <Stack gap="md" padding="lg">
      <Text variant="h1">Hello, Studio UI</Text>
      <Text>A design system with five orthogonal systems and five absolute rules.</Text>
      <Button color="primary" variant="solid">Get started</Button>
    </Stack>
  </StudioUIProvider>
);
```

Visual hierarchy lives on `Text variant` (`display · h1 · h2 · h3 · h4 · lead · body · caption · overline`); the semantic tag is chosen by `as` or by the variant's default. There is no separate `Heading` primitive — heading-level text is `Text variant="h1"` and friends.

`StudioUIProvider` is side-effect only — it writes CSS variables on `documentElement` and renders no wrapper. It controls dark mode, primary accent, and status color mapping at the app level.

## The layers

```
Tokens → Primitives → Atoms → Molecules → Components → Templates
```

| Layer | Count | Examples |
|---|---|---|
| **Primitives** | 5 | `Box · Stack · Inline · Grid · Text` — the only layer allowed to render raw HTML |
| **Atoms** | 30 | `Button · Field · Chip · Avatar · Badge · Icon · Switch · Slider · …` |
| **Molecules** | 22 | `Card · Tabs · Popover · Tooltip · Select · DatePicker · …` |
| **Components** | 19 | `Modal · Drawer · Sidebar · Navbar · Table · DataTable · LineChart · …` |
| **Templates** | 4 | `AppFrame · PageFrame · FocusFrame · Section` — `*Frame` archetypes split by nav-chrome kind |

Each layer may compose only the layers beneath it. Component shape is driven by a 5-step ladder (`xs · sm · md · lg · xl`), with per-axis overrides (`padding · paddingX · paddingY · radius · gap · measure`).

## Responsive

Every Box-level layout prop, plus the display-mode props on `Stack` / `Inline` / `Grid`, accept `ResponsiveValue<T>` — either a single value (applied to all viewports) or an object keyed by breakpoint (`mobile` · `tablet` · `desktop`).

```tsx
<Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} rowGap="md" columnGap="md">
  <Card>…</Card>
  <Card>…</Card>
  <Card>…</Card>
  <Card>…</Card>
</Grid>

<Stack align={{ mobile: "start", desktop: "center" }} justify="between">…</Stack>
```

Breakpoints: `mobile` (< 768px, base) · `tablet` (≥ 768px) · `desktop` (≥ 1280px). The mechanism is cascading min-width, but the system identity is *viewport parity* — no viewport is the system's default.

## Documentation

Polished docs live at [studio-ui.bsiku.dev](https://studio-ui.bsiku.dev). The system source-of-truth is `docs/`:

- [`docs/overview/theory.md`](https://github.com/bsiku3622/studio-ui/blob/main/docs/overview/theory.md) — five systems, six layers, five absolute rules
- [`docs/foundations/`](https://github.com/bsiku3622/studio-ui/tree/main/docs/foundations) — system deep dives (color · shape · motion · interaction · layout)
- [`docs/library/`](https://github.com/bsiku3622/studio-ui/tree/main/docs/library) — component catalog + interactive Explorer
- [`docs/tokens/`](https://github.com/bsiku3622/studio-ui/tree/main/docs/tokens) — every absolute value (rem ladder, OKLCH slots, layout chrome)
- [`docs/get-started/`](https://github.com/bsiku3622/studio-ui/tree/main/docs/get-started) — install · provider setup · first screen

For implementers (people changing the system internals), see [`developer-docs/`](https://github.com/bsiku3622/studio-ui/tree/main/developer-docs) — module structure, codegen passes, resolver contracts, palette isolation.

## Scope

This is a personal design system for Studio Baeks work. It is published openly under MIT so the source remains readable and forkable, but it is maintained on a best-effort basis with no support guarantees. Pre-1.0 — API may change.

## License

[MIT](./LICENSE) — © Studio Baeks
