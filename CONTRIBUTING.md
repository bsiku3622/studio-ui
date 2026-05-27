# Contributing to Studio UI

Thanks for stopping by. **Studio UI is a personal design system for Studio Baeks work** — published openly under MIT so the source remains readable and forkable. External contributions are welcome but accepted on a best-effort basis; the maintainer (one person) reserves the right to decline changes that conflict with the system's identity or direction.

This file is the *entry point*. The full design contract — five orthogonal systems, six layers, five absolute rules — lives in [`docs/overview/theory.md`](./docs/overview/theory.md). Read that first if you're touching internals.

---

## Quick links

- **[Theory](./docs/overview/theory.md)** — the source of truth (5 systems, 6 layers, 5 absolute rules)
- **[Philosophy](./docs/overview/philosophy.md)** — why these promises exist
- **[Contributing (deep)](./docs/overview/contributing.md)** — change categories (A/B/C/D), file-by-file procedures
- **[Tokens](./docs/tokens/)** — every absolute value (rem ladder, OKLCH slots, layout chrome) split by domain
- **[developer-docs](./developer-docs/)** — implementation blueprints (codegen passes · resolver contracts · palette isolation)
- **[Plans](./reports/plans/)** — what's pending (demos · docs · tests · release)

---

## Development setup

```bash
git clone https://github.com/bsiku3622/studio-ui.git
cd studio-ui/workspace
pnpm install
pnpm dev          # site app at http://localhost:5173
```

Requires Node `>=20` and pnpm `>=11` (pinned in `package.json` `engines`).

---

## Before submitting a PR

Run these locally (same checks the [CI workflow](./.github/workflows/ci.yml) runs on every push and PR):

```bash
cd workspace
pnpm typecheck     # TypeScript strict
pnpm lint          # ESLint — palette isolation is enforced here
pnpm test          # vitest — resolver and token tests
pnpm build         # studio-ui library build
```

If you changed UI:
- Verify visually in the site app (`pnpm dev`)
- Confirm the **`/demo/admin-dashboard` page anchor** does not visually regress
- For prop coverage, check `/explorer` (interactive prop inspector)

---

## Change categories (cheat sheet)

The [deep guide](./docs/overview/contributing.md) groups changes into four categories. Pick the closest fit and follow the procedure there.

| Category | Example |
|---|---|
| **A** | Tweak an OKLCH value to match the anchor |
| **B** | Add a new token (new surface level, new status) |
| **C** | New component (atom, molecule, etc.) |
| **D** | New system or new layer (large architectural change) |

---

## PR format

PR body should include:

1. **What changed** — 1–2 sentence summary
2. **Why** — motivation (system contract, user need, prior decision)
3. **Category** — A / B / C / D from the table above
4. **Checklist** — `typecheck / lint / test / build` passed locally
5. **Docs synced** — if the change touches the API surface, naming, or layer ownership, update [`docs/overview/theory.md`](./docs/overview/theory.md) (and any affected system doc) in the same PR
6. **Visual evidence** — site app screenshot if UI changed

---

## The five absolute rules

Every change is judged against these. Full rationale in [Theory](./docs/overview/theory.md).

1. **TS tokens only** — no raw hex / `var(...)` literal / inline style for token values
2. **CSS classes only** — runtime components apply `resolveXxxClass()` className, not inline style for token values
3. **No raw HTML above Primitive** — Molecules and up compose Primitives/Atoms, not `div`/`span` directly
4. **Extend, don't bypass** — if the system can't express something, extend the layer or add a token; do not patch around locally
5. **Palette isolation** — `src/core/tokens/palette.ts` and `src/core/tokens/accent-slots.ts` values are imported only by codegen modules; resolver/provider/component imports of raw palette values fail at build time

If your change requires breaking any of these, open an issue first to discuss.

---

## Code of conduct

Be respectful in issues and PR threads. The maintainer is one person working on this on personal time; expect responses on a best-effort basis. Feature requests are welcome but may be declined if they conflict with the system's intentional minimalism.

---

## License

By contributing, you agree your contributions will be licensed under the project's [MIT License](./LICENSE).
