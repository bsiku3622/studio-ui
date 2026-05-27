# Changelog

All notable changes to **Studio UI** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and as of `1.0.0` this project will adhere to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Versioning policy

Studio UI is in **pre-1.0 development**. While the version stays at `0.0.x`, the API surface may evolve without notice and SemVer guarantees do not apply. Breaking changes can land in any release; pin your version.

The first SemVer-stable release will be `1.0.0`. From that point on, removals and signature changes follow standard SemVer (major bump for breaking changes).

Both `@studio-ui/core` and `@studio-ui/web` version together — they are coordinated releases.

---

## [Unreleased]

Active development. Items below describe the current shape of the system as of the most recent commit; they will be moved into a versioned section when the first tagged release is cut.

### Foundation

- **5 absolute rules** — TS tokens only · CSS classes only · no raw HTML above Primitive · extend don't bypass · palette isolation
- **5 orthogonal systems** — Color · Shape · Motion · Interaction · Layout
- **Tokens** — OKLCH-96 palette, accent slots (8 colors: terracotta · rust · mustard · sage · mauve · teal · sky · stone), surface colors (canvas · subtle · elevated · overlay), motion durations, rem-based size ladder

### `@studio-ui/core`

Medium-agnostic foundation. Owns Color, Motion, System, and Font tokens plus the resolvers that turn token values into CSS class names. No DOM, no React.

- `resolveColorClassnames(color, variant, status)`
- `resolveInteractionClass({ disabled, loading })`
- `tokens/helpers.ts` — `walkValues`, `pathToCssVar`, `buildVarTree` (shared by `theme.css.ts` and `tokens.ts`)

### Package entries

Both `@studio-ui/core` and `@studio-ui/web` expose three subpaths each:

- `.` — full API (the default for React consumers)
- `./tokens` — token object + types only, for non-React consumers (Tailwind plugins, design scripts, other mediums). Smaller than the full bundle
- `./styles.css` — compiled CSS

`sideEffects: ["**/*.css", "**/*.css.ts"]` is declared so bundlers can tree-shake unused JS while preserving CSS side-effects.

### Build modes

- `pnpm build` — fast runtime build (vite). `dist/index.js` · `dist/tokens/index.js` · `dist/style.css`. Used in dev and CI. **No `.d.ts` files.**
- `pnpm build:publish` — runtime + types. Adds `tsc --emitDeclarationOnly` after the vite build. `dist/**/*.d.ts` files are emitted via a separate `tsconfig.build.json` (src-only, tests excluded). Used at npm publish time.

### `@studio-ui/web`

Screen-specific layer. React UI built on `@studio-ui/core`.

- **Provider** (2) — `StudioUIProvider` (app-level `isDark` · `primaryColor` · `statusColors`; no DOM wrapper — writes CSS variables on `documentElement`) + `ToastProvider` (queue + portal, exposes `useToast()`)
- **Primitives** (6) — `Box · Stack · Inline · Grid · Text · Heading` — the only layer allowed to render raw HTML
- **Atoms** (26) — interactive (`Button · IconButton · Field · Chip · NavItem · Link`), form (`Checkbox · Radio · Switch · Slider · Label · HelperText`), marker (`Avatar · Badge · Tag · Icon · Spinner · ProgressBar · ProgressRing · Dot · Divider · Kbd · Code · StatusIcon · Skeleton`), utility (`Spacer`)
- **Molecules** (20) — container/stat (`Card · StatCard · AlertBanner · EmptyState · Toast`), form (`TextField · RadioGroup · SearchInput`), navigation (`Tabs · Breadcrumb · Pagination · Accordion`), overlay (`Popover · Tooltip · Menu · Dropdown · Select · MultiSelect`), date (`Calendar · DatePicker`)
- **Components** (14) — overlay (`Modal · Drawer · CommandPalette · NotificationCenter`), layout chrome (`Sidebar · Navbar · Dock · TableOfContents`), data (`Table · DataTable · FilterPanel`), form/code (`Form · CodeBlock · LoadingOverlay`)
- **Templates** (5) — `AppShell · Section · DashboardLayout · DocsLayout · AuthLayout`

### Responsive

- `ResponsiveValue<T>` — accepted by every Box-level layout prop and every Primitive display-mode prop. Single value applies to all viewports; object form (`{ mobile, tablet, desktop }`) targets specific breakpoints
- **Breakpoints** — `mobile` (< 768px, base) · `tablet` (≥ 768px) · `desktop` (≥ 1280px)
- Mechanism is cascading min-width, but the system identity is **viewport parity** — no viewport is the default

### Shape

- 5-step ladder — `xs · sm · md · lg · xl`
- Per-axis overrides — `padding · paddingX · paddingY · radius · gap` (plus `shadow` 3-level)
- Chrome text axis — separate `tokens.shapes.fontSize` ladder for in-component text on Button · Field · Dropdown · SearchInput; orthogonal to the body text variant scale
- Radius split — `radius.layout` (containers) and `radius.interaction` (controls) as nested intents

### Color

- `color` prop accepts SurfaceColors (4) or AccentColors (8) or the `"primary"` alias
- `variant` — `solid · tonal · outline · ghost` (4-level intensity ladder)
- `status` — `default · error · warning · success · info`
- Palette isolation — `tokens/palette.ts` and `tokens/accent-slots.ts` values are imported only by codegen modules; resolver/provider/component imports of these raw values fail at build time

### Layout

- Self-size — `width · height · minWidth · maxWidth · minHeight` (intent keywords + 5-step ladder)
- Self-place — `position · inset · insetTop..insetLeft · zIndex` (zIndex uses 6-tier tokens)
- Self-flow — `grow · shrink · selfAlign`
- Self-container — `clip · scroll`
- Self-appearance — `srOnly` (visual 0 + a11y tree retention; standard sr-only recipe)
- `<Spacer />` atom — the empty-space partner to the absent `margin`

### Known limitations

- Component-level unit tests are not yet in place (foundational resolver and token tests exist). Plan: `docs/build/plans/tests.md`.
- The Popover scroll-clip mechanism positions against the nearest scroll parent and auto-flips `side` / `align` against viewport collisions; in the residual case where a popup is wider than its scroll parent (rare — e.g. a long-text Tooltip in a narrow container) clipping can still occur. Details: `docs/foundations/overlay-positioning.md` (user-facing) and `docs/reports/2026-05-14-popover-scroll-clip.md` (decision history).

---

## Notes for future releases

- The versioning scheme switches from `0.0.x` to `1.0.0` when the first stable release is cut. SemVer applies from that point on.
- This file is the system-wide changelog. The `@studio-ui/core` and `@studio-ui/web` packages share it — see [`CHANGELOG.md`](https://github.com/bsiku3622/studio-ui/blob/main/CHANGELOG.md) on the repository.
