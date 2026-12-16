# Contributing to Brave Syntax UI

Thanks for taking the time to contribute! 💚 Whether it's a new component, a bug fix, docs, or a typo — every PR helps.

## Ground rules

- Be kind. This project follows the [Code of Conduct](./CODE_OF_CONDUCT.md).
- For large changes or new components, open an issue first (use the **Component request** template) so we can agree on the API.
- Write original code. Don't copy components or demos from other libraries.

## Getting started

```bash
# 1. Fork the repo on GitHub, then:
git clone https://github.com/<your-username>/braveui.git
cd braveui
npm install

# 2. Create a branch
git checkout -b feat/my-component

# 3. Start the site
npm run dev
```

## Adding an animated component

All animated components live in `apps/www/registry`.

1. **Source** — `apps/www/registry/brave/<name>.tsx`
   - kebab-case file name, named export in PascalCase (`my-thing.tsx` → `MyThing`)
   - import only `react`, `motion` (if needed) and `cn` from `@/lib/utils`
   - add `"use client"` if it uses hooks or event handlers
2. **Demo** — `apps/www/registry/examples/<name>-demo.tsx` with a `default` export
3. **Metadata** — add an entry to `apps/www/registry/meta.ts` (title, description, category, `dependencies`, `props`, and any `theme`/`css` keyframes)
4. Run `npm run registry:build` — it validates the entry and regenerates the registry JSON.
5. Open `http://localhost:3000/components/<name>` and check light mode, dark mode, mobile width and reduced motion.

### Component checklist

- [ ] Uses theme tokens (`bg-background`, `text-muted-foreground`, `border` …) — works in light and dark
- [ ] Respects `prefers-reduced-motion` (`useReducedMotion()` or `motion-reduce:` variants)
- [ ] Keyboard accessible; decorative layers have `aria-hidden`
- [ ] Accepts `className` and documents props with JSDoc
- [ ] No hydration mismatches (no `Math.random()` / `window` during render)
- [ ] Props documented in `meta.ts`

## Working on the core library

The npm package lives in `packages/ui`. It has **zero runtime dependencies** — please keep it that way.

```bash
npm run build:core
npm test
```

## Before you open a PR

```bash
npm run typecheck
npm run build
```

- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:` …)
- Fill in the PR template and add a screenshot or short recording for visual changes
- Keep PRs focused — one component or fix per PR

## Reporting bugs

Open an issue with the **Bug report** template. Include the component name, browser, a minimal reproduction and what you expected to happen.

## Security

Please don't open public issues for security problems — see [SECURITY.md](./SECURITY.md).
