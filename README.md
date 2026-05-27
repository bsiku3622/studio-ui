<p align="center">
  <a href="https://studio-ui.bsiku.dev">
    <img alt="Studio Baeks × Studio UI — Modern Editorial & Quiet Cream design system" src="https://raw.githubusercontent.com/bsiku3622/studio-ui/main/workspace/app/public/banner-readme@2x.png" width="100%" />
  </a>
</p>

# Studio UI

[![CI](https://github.com/bsiku3622/studio-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/bsiku3622/studio-ui/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/%40studio-baeks%2Fstudio-ui.svg)](https://www.npmjs.com/package/@studio-baeks/studio-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Modern Editorial & Quiet Cream** — the design system by Studio Baeks. Five orthogonal systems, six composition layers, five absolute rules. One coordinate space for color, shape, motion, interaction, and layout.

🌐 **Live docs**: [studio-ui.bsiku.dev](https://studio-ui.bsiku.dev) · 📦 **npm**: [`@studio-baeks/studio-ui`](https://www.npmjs.com/package/@studio-baeks/studio-ui)

---

## Two entry points

**I want to use it** — install the package and start building.

```bash
pnpm add @studio-baeks/studio-ui react react-dom
```

```tsx
import "@studio-baeks/studio-ui/styles.css";
import { StudioUIProvider, Stack, Button, Text } from "@studio-baeks/studio-ui";

export const App = () => (
  <StudioUIProvider isDark={false} primaryColor="terracotta">
    <Stack gap="md" padding="lg">
      <Text variant="h1">Hello, Studio UI</Text>
      <Button color="primary">Get started</Button>
    </Stack>
  </StudioUIProvider>
);
```

→ See [packages/studio-ui/README.md](./workspace/packages/studio-ui/README.md) for the package overview, or [`docs/get-started/`](./docs/get-started/) for full setup.

**I want to understand it** — read the theory and the foundations.

- [`docs/overview/theory.md`](./docs/overview/theory.md) — source of truth (5 systems · 6 layers · 5 absolute rules · token architecture)
- [`docs/foundations/`](./docs/foundations/) — system deep dives (color · shape · motion · interaction · layout)
- [`docs/overview/philosophy.md`](./docs/overview/philosophy.md) — why these promises exist
- [`developer-docs/`](./developer-docs/) — implementation blueprints (codegen passes · resolver contracts · palette isolation) for system maintainers

---

## Repository map

```
studio-ui/
├── docs/                  System documentation (overview · foundations · library · tokens · get-started)
├── developer-docs/        Implementation blueprints (system maintainers)
├── reports/               Dated work logs + future plans
└── workspace/             pnpm workspace
    ├── packages/studio-ui/    npm package source (src/core/ + src/web/)
    └── app/                   Site app (docs · demo · explorer · lab · reports)
```

The site app at `workspace/app/` is what ships to [studio-ui.bsiku.dev](https://studio-ui.bsiku.dev). Routes:

- `/` — landing
- `/demo/*` — visual showcases (admin dashboard · class explorer · studio press · marketing)
- `/docs/*` — system documentation
- `/explorer` — component + token catalog (interactive prop inspector)
- `/lab/*` — system probes (a11y · motion · responsive · stress · theme)
- `/developer-docs/*` — implementation blueprints
- `/reports/*` — work logs

## Develop locally

```bash
cd workspace
pnpm install
pnpm dev          # site dev server (http://localhost:5173)
pnpm typecheck
pnpm lint
pnpm test
pnpm build        # build the npm package
```

The app dev server resolves `studio-ui` to source (HMR for library changes). Production build runs the package through `vite build` + `tsc -p tsconfig.build.json` for `.d.ts` emit.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Pre-1.0 — API may change. PRs welcome but review cadence is best-effort.

## License

[MIT](./LICENSE) — © Studio Baeks
