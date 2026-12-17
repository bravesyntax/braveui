import Link from "next/link";
import { Heart } from "lucide-react";
import { GitHubIcon, Wordmark } from "@/components/icons";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Product",
    links: [
      { title: "Components", href: "/components" },
      { title: "Blocks", href: "/blocks" },
      { title: "Themes", href: "/themes" },
      { title: "Core library", href: "/docs/core" },
      { title: "CLI", href: "/docs/cli" },
      { title: "Theming", href: "/docs/theming" },
    ],
  },
  {
    title: "Community",
    links: [
      { title: "Contributing", href: "/docs/contributing" },
      { title: "Changelog", href: "/changelog" },
      { title: "GitHub", href: siteConfig.github },
      { title: "Issues", href: `${siteConfig.github}/issues` },
      { title: "Discussions", href: `${siteConfig.github}/discussions` },
    ],
  },
  {
    title: "Brave Syntax",
    links: [
      { title: "About", href: "/about" },
      { title: "Studio website", href: siteConfig.studio.url },
      { title: "Our work", href: siteConfig.studio.work },
      { title: "34 free tools", href: siteConfig.studio.tools },
      { title: "Hire us", href: siteConfig.studio.contact },
    ],
  },
  {
    title: "Resources",
    links: [
      { title: "Installation", href: "/docs/installation" },
      { title: "npm package", href: siteConfig.npm },
      { title: "Registry JSON", href: "/r/registry.json" },
      { title: "License (MIT)", href: `${siteConfig.github}/blob/main/LICENSE` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:grid-cols-4 md:grid-cols-[1.6fr_repeat(4,1fr)] md:px-6">
        <div className="col-span-2 space-y-3 sm:col-span-4 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Wordmark className="h-6 text-[24px]" />
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            The open-source component library from Brave Syntax, the studio behind fast, hand-built websites for
            growing businesses across India. Copy it, ship it, own it.
          </p>
          <a
            href={siteConfig.github}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <GitHubIcon className="size-4" /> Star us on GitHub
          </a>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-sm font-medium">{col.title}</h3>
            <ul className="grid gap-2 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l.title}>
                  <Link href={l.href} className="transition-colors hover:text-foreground">
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-screen-2xl px-4 py-5 text-xs leading-relaxed text-muted-foreground md:px-6">
          Crafted with <Heart className="inline size-3 -translate-y-px fill-current text-rose-500" aria-label="love" /> by{" "}
          <a href={siteConfig.studio.url} className="font-medium text-foreground hover:underline">Brave Syntax</a>, Saharanpur, India, and
          open-source contributors. MIT licensed.
        </p>
      </div>
    </footer>
  );
}
