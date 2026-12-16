/**
 * Brand + URLs in one place. Rename the project by editing this file.
 */
export const siteConfig = {
  name: "Brave Syntax UI",
  shortName: "BSUI",
  // Default host: a subdomain of the studio's existing domain. Override with NEXT_PUBLIC_APP_URL.
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://ui.bravesyntax.com",
  /** Registry namespace used with the shadcn CLI: `npx shadcn add @bravesyntax/<name>` */
  namespace: "@bravesyntax",
  description:
    "Open-source, copy-paste React components by Brave Syntax. Animated, accessible and built with Tailwind CSS v4 and Motion — install with the shadcn CLI and own every line.",
  github: "https://github.com/bravesyntax/braveui",
  npm: "https://www.npmjs.com/package/@bravesyntax/ui",
  repoEditBase: "https://github.com/bravesyntax/braveui/edit/main/apps/www",
  studio: {
    name: "Brave Syntax",
    url: "https://bravesyntax.com",
    tagline: "Web design & development studio from Saharanpur, India.",
    tools: "https://bravesyntax.com/tools",
    work: "https://bravesyntax.com/portfolio",
    contact: "https://bravesyntax.com/contact",
    about: "https://bravesyntax.com/about",
  },
};

export const registryUrl = (name: string) => `${siteConfig.url}/r/${name}.json`;
