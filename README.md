<div align="center">

# Brave Syntax UI

**Animated React components and page blocks by [Brave Syntax](https://bravesyntax.com).**
Copy and paste them, or install with the shadcn CLI. Built with Tailwind CSS v4 and Motion. The code is yours.

[Website](https://ui.bravesyntax.com) · [Components](https://ui.bravesyntax.com/components) · [Blocks](https://ui.bravesyntax.com/blocks) · [Docs](https://ui.bravesyntax.com/docs) · [Contributing](./CONTRIBUTING.md)

[![npm](https://img.shields.io/npm/v/%40bravesyntax%2Fui?color=22c55e&label=core)](https://www.npmjs.com/package/@bravesyntax/ui)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

</div>

---

## What's inside

| | |
| --- | --- |
| **Animated components** — `apps/www/registry/brave` | 57 copy-paste components: aurora, wavy, mesh-gradient, lamp & retro-grid backgrounds, meteors, particles, spotlight, text scramble, sparkles, scroll reveal, number ticker, shimmer / rainbow / ripple / confetti / magnetic buttons, tilt, flip, focus & stacked cards, compare slider, animated beam, border beam, bento grid, marquee, dock, floating navbar, scroll timeline, starfield, flickering grid, morphing text, circular progress, sticky scroll reveal and more. Distributed as a **shadcn-compatible registry**. |
| **Page blocks** — `apps/www/registry/blocks` | 20 ready-made sections: navbar, heroes, waitlist, features bento & tabs, process, stats, pricing with toggle, testimonials, logo cloud, team, blog, FAQ, newsletter, CTA, contact, sign-in, 404 and footer. |
| **Theme generator** — `/themes` | Pick a brand colour and radius, preview live in light and dark, copy the CSS variables. |
| **Core library** — `packages/ui` | [`@bravesyntax/ui`](https://www.npmjs.com/package/@bravesyntax/ui): 147 accessible primitives (forms, feedback, layout, navigation, docs UI). Zero runtime dependencies, one rethemable CSS file. |
| **Website** — `apps/www` | Next.js 16 docs site with live previews, code view, props tables, ⌘K search and dark mode. |

## Who makes this?

Brave Syntax UI is built and maintained by **[Brave Syntax](https://bravesyntax.com)**, a web design & development studio from Saharanpur, India, together with open-source contributors. Every component started on a real client project before it was cleaned up and shared here. Same promise we make our clients: **you own the code.**

## Use a component

```bash
# by URL
npx shadcn@latest add https://ui.bravesyntax.com/r/marquee.json

# or register the namespace once in components.json…
#   "registries": { "@bravesyntax": "https://ui.bravesyntax.com/r/{name}.json" }
# …then
npx shadcn@latest add @bravesyntax/aurora-background
```

Every component page also has a **Manual** tab with the full source, dependencies and CSS.

## Use the core library

```bash
npm install @bravesyntax/ui
```

```tsx
import "@bravesyntax/ui/styles.css";
import { Button, Callout, Tabs } from "@bravesyntax/ui";
```

See [`packages/ui/README.md`](./packages/ui/README.md) for the full API.

## Develop locally

Requires Node.js 20+.

```bash
git clone https://github.com/bravesyntax/braveui.git
cd braveui
npm install
npm run dev          # builds the core package, then starts http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Build core + start the website in dev mode |
| `npm run build` | Production build of core and website (also builds `public/r/*.json`) |
| `npm run registry:build` | Validate `registry/meta.ts` and regenerate registry JSON |
| `npm run typecheck` | Type-check core and website |
| `npm test` | Run core package tests |

## Repository layout

```
braveui/
├─ apps/www/                  website + registry
│  ├─ registry/brave/         component source (what users install)
│  ├─ registry/examples/      demos rendered on the site
│  ├─ registry/meta.ts        metadata: title, category, props, keyframes
│  └─ scripts/build-registry.ts
├─ packages/ui/          @bravesyntax/ui core library
└─ .github/                   CI, issue & PR templates
```

## Contributing

Contributions of all sizes are welcome — new components, bug fixes, docs and design polish. Adding a component takes three files; read the [contributing guide](./CONTRIBUTING.md) to get started.

## Deploying the website

Deploy `apps/www` to Vercel (set the project root to `apps/www`, or keep the repo root and use `npm run build`). Set `NEXT_PUBLIC_APP_URL` to your domain so the CLI commands on every page point to the right registry.

## License

[MIT](./LICENSE) © Brave Syntax and contributors
