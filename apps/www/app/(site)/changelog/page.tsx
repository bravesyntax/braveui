import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { blocks, registry } from "@/registry/meta";

export const metadata: Metadata = {
  title: "Changelog & Roadmap",
  description: "What's new in Brave Syntax UI and what's coming next.",
};

const v12Components = registry.filter((r) =>
  [
    "flickering-grid", "starfield", "beams-background", "letter-pull-up", "text-highlight", "morphing-text",
    "shiny-button", "pulsating-button", "expandable-cards", "gradient-border-card", "scroll-progress",
    "circular-progress", "animated-accordion", "sticky-scroll-reveal",
  ].includes(r.name),
);
const v12Blocks = blocks.filter((b) =>
  ["navbar-header", "waitlist-hero", "feature-tabs", "team-grid", "blog-grid", "newsletter-section", "sign-in-form", "not-found-section"].includes(b.name),
);

const v11Components = registry.filter((r) =>
  [
    "wavy-background", "lamp-effect", "mesh-gradient", "ripple-background", "text-scramble", "sparkles-text",
    "scroll-text-reveal", "rainbow-button", "ripple-button", "confetti-button", "flip-card", "card-stack",
    "focus-cards", "compare-slider", "animated-beam", "glow-input", "floating-navbar", "scroll-timeline",
  ].includes(r.name),
);

const roadmap = [
  { status: "Next", items: ["Dashboard shell block", "Sign-up & pricing comparison blocks", "Image carousel & lightbox", "Command palette component"] },
  { status: "Exploring", items: ["Figma kit", "Full page templates (agency, SaaS, portfolio)", "Vue / Svelte ports by the community"] },
];

function Entry({ version, title, children }: { version: string; title: string; children: React.ReactNode }) {
  return (
    <article className="grid gap-4 border-t py-12 md:grid-cols-[180px_1fr]">
      <div>
        <span className="rounded-full border px-2.5 py-0.5 font-mono text-xs">{version}</span>
      </div>
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <div className="mt-4 space-y-4 text-muted-foreground">{children}</div>
      </div>
    </article>
  );
}

function Chips({ items }: { items: { name: string; title: string; href: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i.name}>
          <Link href={i.href} className="inline-block rounded-full border bg-card px-3 py-1 text-sm text-foreground hover:border-brand/50">
            {i.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-screen-lg px-4 py-16 md:px-6">
      <p className="text-sm font-medium text-brand">Changelog</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">What&apos;s new</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Every release, in plain words. Follow along on{" "}
        <a href={siteConfig.github} className="text-foreground underline underline-offset-4">GitHub</a>.
      </p>

      <div className="mt-12">
        <Entry version="v1.2" title={`${v12Components.length} new components, ${v12Blocks.length} new blocks and a theme generator`}>
          <p>
            More backgrounds, text effects, buttons, cards and layout helpers; navigation, auth, team, blog, newsletter,
            waitlist and 404 blocks; and a{" "}
            <Link href="/themes" className="text-foreground underline underline-offset-4">theme generator</Link> that
            previews your brand colour and radius live.
          </p>
          <Chips items={v12Components.map((c) => ({ name: c.name, title: c.title, href: `/components/${c.name}` }))} />
          <Chips items={v12Blocks.map((b) => ({ name: b.name, title: b.title, href: `/blocks#${b.name}` }))} />
        </Entry>
        <Entry version="v1.1" title={`${v11Components.length} new components and 12 page blocks`}>
          <p>
            The biggest release yet. New backgrounds, text effects, buttons and cards, plus a brand-new{" "}
            <Link href="/blocks" className="text-foreground underline underline-offset-4">Blocks</Link> section with
            responsive previews. The project is now presented as {siteConfig.name}, made by Brave Syntax.
          </p>
          <Chips items={v11Components.map((c) => ({ name: c.name, title: c.title, href: `/components/${c.name}` }))} />
          <Chips
            items={blocks
              .filter((b) => !v12Blocks.includes(b))
              .map((b) => ({ name: b.name, title: b.title, href: `/blocks#${b.name}` }))}
          />
        </Entry>
        <Entry version="v1.0" title="The registry is live">
          <p>
            The first public release: animated components installable with the shadcn CLI, a documentation site with live
            previews, and the core <code className="font-mono text-sm text-foreground">@bravesyntax/ui</code> npm
            package with 147 dependency-free primitives.
          </p>
        </Entry>
      </div>

      <section className="mt-12 rounded-3xl border bg-card p-8 md:p-10">
        <h2 className="text-2xl font-bold tracking-tight">Roadmap</h2>
        <p className="mt-2 text-muted-foreground">
          Plans change with feedback.{" "}
          <a href={`${siteConfig.github}/issues/new/choose`} className="text-foreground underline underline-offset-4">
            Request a component
          </a>{" "}
          to vote with your keyboard.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {roadmap.map((r) => (
            <div key={r.status}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-brand">{r.status}</h3>
              <ul className="mt-3 space-y-2">
                {r.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="size-1.5 rounded-full bg-brand" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
