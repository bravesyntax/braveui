# Launch checklist

The "Now" phase of the roadmap: the steps that need a maintainer with access to GitHub, Vercel and npm.
Code-side work (reduced motion, package rename, registry homepage) is already done in the repo.

## 1. Deploy the site

1. Import the repo in Vercel. Root directory: `apps/www`. Framework: Next.js. Build command: `cd ../.. && npm run build`
   (builds the core package first, then the site).
2. Set `NEXT_PUBLIC_APP_URL=https://ui.bravesyntax.com`.
3. Add the domain `ui.bravesyntax.com` and create the CNAME record it asks for at the DNS provider.
4. Check after deploy:
   - `https://ui.bravesyntax.com/r/registry.json` returns the registry index.
   - `npx shadcn@latest add https://ui.bravesyntax.com/r/shimmer-button.json` works in a fresh Next.js app.

## 2. Rename the GitHub repo

The library no longer uses the `braveui` name. Rename `bravesyntax/braveui` to `bravesyntax/ui` in
**Settings → General → Repository name**. GitHub redirects the old URL. Then update the remaining
`github.com/bravesyntax/braveui` links (search the repo for `bravesyntax/braveui`).

## 3. Publish the core package under its new name

```bash
npm run build:core
npm publish -w @bravesyntax/ui --access public
npm deprecate @bravesyntax/braveui "Renamed to @bravesyntax/ui"
```

## 4. List the registry in the shadcn directory

Requirements ([docs](https://ui.shadcn.com/docs/registry/registry-index)): open source, public, a flat
registry with `/r/registry.json` at its root, and no `content` in the index `files`. Ours meets all of them
once the site is live. The `@bravesyntax` namespace is free as of 16 Dec 2026.

1. Fork `shadcn-ui/ui` and add this entry to `apps/v4/registry/directory.json`:

   ```json
   {
     "name": "@bravesyntax",
     "homepage": "https://ui.bravesyntax.com",
     "url": "https://ui.bravesyntax.com/r/{name}.json",
     "description": "Animated React components and page blocks by the Brave Syntax studio: backgrounds, text effects, buttons, cards and full landing sections built with Tailwind CSS v4 and Motion.",
     "logo": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='var(--foreground)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'><path d='M8 7l-5 5 5 5'/><path d='M16 7l5 5-5 5'/><path d='M14 4l-4 16'/></svg>"
   }
   ```

2. Run `pnpm validate:registries` in the fork.
3. Open a pull request to `shadcn-ui/ui`.

After it merges, anyone can run `npx shadcn add @bravesyntax/<name>` with no setup.

## 5. Community setup

1. Turn on **Discussions** in Settings → General → Features (the issue template already links to it).
2. Create the `good first issue` and `help wanted` labels.
3. Open the starter issues below, each labelled `good first issue` and `component request`.

### Starter issues

| Title | What done looks like |
| --- | --- |
| Add an iPhone device mockup | `registry/brave/iphone-mockup.tsx` wraps any image or video in a phone frame; demo, meta entry, props |
| Add a browser window mockup | Safari-style frame with address bar and traffic lights; light and dark |
| Add Orbiting Circles | Icons orbit a centre on one or more rings; respects reduced motion |
| Add an Icon Cloud | A rotating sphere of icons; pauses off-screen and under reduced motion |
| Add a Number Roller | Digits roll like an odometer when the value changes |
| Add a Split-flap Text | Characters flip like an airport board |
| Add a WhatsApp floating CTA block | Floating button with a pre-filled message; phone number passed as a prop, never hard-coded |
| Add a Business Hours badge | Shows Open now or Closed from a weekly schedule prop and the visitor's time |
| Add an INR pricing block | Pricing cards in ₹ with a "+ GST" note and monthly or yearly toggle |
| Add a Restaurant Menu block | Categories, dishes, veg and non-veg markers, prices |
| Add llms.txt | Generate `/llms.txt` and `/llms-full.txt` from `registry/meta.ts` at build time |
| Add Playwright smoke tests | Visit every `/components/*` and `/view/*` page at 360px; fail on console errors or horizontal overflow |
