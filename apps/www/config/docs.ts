import { categories, registry, type Category } from "@/registry/meta";

export interface NavItem {
  title: string;
  href: string;
  isNew?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const mainNav: NavItem[] = [
  { title: "Docs", href: "/docs" },
  { title: "Components", href: "/components" },
  { title: "Blocks", href: "/blocks" },
  { title: "Themes", href: "/themes" },
  { title: "Core", href: "/docs/core" },
  { title: "Changelog", href: "/changelog" },
];

export const gettingStarted: NavSection = {
  title: "Getting Started",
  items: [
    { title: "Introduction", href: "/docs" },
    { title: "Installation", href: "/docs/installation" },
    { title: "CLI", href: "/docs/cli" },
    { title: "Theming", href: "/docs/theming" },
    { title: "Theme Generator", href: "/themes" },
    { title: "Core Library", href: "/docs/core" },
    { title: "Blocks", href: "/blocks" },
    { title: "Contributing", href: "/docs/contributing" },
    { title: "About Brave Syntax", href: "/about" },
    { title: "Changelog", href: "/changelog" },
  ],
};

export const componentSections: NavSection[] = (Object.keys(categories) as Category[]).map((cat) => ({
  title: categories[cat].title,
  items: registry
    .filter((r) => r.category === cat)
    .map((r) => ({ title: r.title, href: `/components/${r.name}`, isNew: r.isNew })),
}));

export const docsNav: NavSection[] = [gettingStarted, ...componentSections];

/** Flat list in reading order, used for previous/next links. */
export const flatNav: NavItem[] = docsNav.flatMap((s) => s.items);
