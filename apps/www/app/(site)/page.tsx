import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Blocks,
  Check,
  Code,
  Heart,
  Layers,
  MapPin,
  Minus,
  Moon,
  Package,
  Palette,
  Terminal,
  WandSparkles,
} from "lucide-react";
import { GitHubIcon, Logo } from "@/components/icons";
import { InstallTabs } from "@/components/install-tabs";
import { BeamDiagram } from "@/components/landing/beam-diagram";
import { ComponentWall } from "@/components/landing/component-wall";
import { ShowcaseGrid } from "@/components/landing/showcase-grid";
import { Stats } from "@/components/landing/stats";
import { siteConfig } from "@/config/site";
import { blocks, categories, registry, type Category } from "@/registry/meta";
import { AnimatedTerminal } from "@/registry/brave/animated-terminal";
import { BorderBeam } from "@/registry/brave/border-beam";
import { DotPattern } from "@/registry/brave/dot-pattern";
import { GradientText } from "@/registry/brave/gradient-text";
import { GridPattern } from "@/registry/brave/grid-pattern";
import { LampEffect } from "@/registry/brave/lamp-effect";
import { Particles } from "@/registry/brave/particles";
import { ScrollTextReveal } from "@/registry/brave/scroll-text-reveal";
import { ShimmerButton } from "@/registry/brave/shimmer-button";
import { SpotlightCard } from "@/registry/brave/spotlight-card";
import { TextScramble } from "@/registry/brave/text-scramble";
import { WordRotate } from "@/registry/brave/word-rotate";

const features = [
  { icon: Code, title: "Copy, paste, own it", body: "Every component is one file in your codebase. No black boxes, no version lock-in, no surprise breaking changes." },
  { icon: Terminal, title: "shadcn CLI ready", body: "One command installs the file, its dependencies and its keyframes. Works with any shadcn/ui project." },
  { icon: Accessibility, title: "Accessible by default", body: "Keyboard support, ARIA and prefers-reduced-motion are handled in every component — not left as homework." },
  { icon: Palette, title: "Your brand, not ours", body: "Built on shadcn/ui CSS variables. Change two tokens and everything follows your colours." },
  { icon: Moon, title: "Dark mode native", body: "Designed and tested in light and dark. No extra configuration, no washed-out colours." },
  { icon: Layers, title: "Modern stack", body: "React 19, Tailwind CSS v4, Motion and TypeScript strict mode. Server-component friendly." },
];

const compare = [
  ["The code lives in your repo", true, false],
  ["Edit any line without forking", true, false],
  ["Install with the shadcn CLI", true, false],
  ["Respects prefers-reduced-motion", true, "Sometimes"],
  ["Uses your design tokens", true, "Via theme API"],
  ["Ready-made page blocks", true, "Paid add-on"],
  ["Free & MIT licensed", true, "Often"],
] as const;

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. Everything — components, blocks and the core npm package — is MIT licensed. Use it in personal and commercial projects, including client work.",
  },
  {
    q: "Do I need shadcn/ui?",
    a: "No. The CLI is the fastest path, but every component page has a Manual tab with the source, the dependencies and the CSS to paste. All you need is React and Tailwind CSS v4.",
  },
  {
    q: "Who maintains it?",
    a: "Brave Syntax, a web design and development studio in Saharanpur, India, together with open-source contributors. We use these components on real client websites, so they get fixed fast.",
  },
  {
    q: "How is this different from the core package?",
    a: "The registry components are animated, Tailwind-based and copied into your project. @bravesyntax/ui is an npm package of 147 dependency-free primitives with plain CSS — great when you don't use Tailwind.",
  },
  {
    q: "Can I contribute a component?",
    a: "Please do. A component is three files — the source, a demo and a metadata entry — plus one command. The contributing guide walks you through it.",
  },
];

export default function HomePage() {
  const counts = Object.fromEntries(
    (Object.keys(categories) as Category[]).map((c) => [c, registry.filter((r) => r.category === c).length]),
  ) as Record<Category, number>;

  return (
    <div className="overflow-x-clip">
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate -mt-14 pt-14">
        <GridPattern
          width={56}
          height={56}
          squares={[[3, 2], [6, 4], [10, 1], [14, 3], [18, 5], [2, 7], [12, 8]]}
          className="-z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-0 -z-10 h-[38rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)] blur-2xl"
        />
        <Particles quantity={60} className="-z-10 text-foreground/60" />

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-14 text-center sm:pt-20 md:pt-28">
          <a
            href={siteConfig.studio.url}
            target="_blank"
            rel="noreferrer"
            className="group mb-7 inline-flex items-center gap-2 rounded-full border bg-background/60 py-1 pl-1 pr-3 text-xs backdrop-blur transition-colors hover:bg-accent"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-brand/15 px-2 py-0.5 font-medium text-brand">
              <Logo className="size-4 rounded" /> by Brave Syntax
            </span>
            <span className="hidden text-muted-foreground sm:inline">From our client projects to your repo — open source</span>
            <span className="text-muted-foreground sm:hidden">Open source</span>
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1 className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tighter sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1.02]">
            Ship interfaces
            <br />
            that feel{" "}
            <WordRotate
              words={["alive", "brave", "premium", "effortless"]}
              interval={2400}
              className="pb-2 text-brand"
            />
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            {registry.length} animated components and {blocks.length} page blocks built with React, Tailwind CSS and
            Motion. <span className="text-foreground">Copy and paste</span> them or add them with the{" "}
            <span className="text-foreground">shadcn CLI</span>. The code is yours — free, forever.
          </p>

          <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <ShimmerButton href="/components" shimmerColor="#4ade80" className="h-12 justify-center px-7 text-[15px]">
              Browse components <ArrowRight className="size-4" />
            </ShimmerButton>
            <Link
              href="/blocks"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border bg-background/60 px-6 text-[15px] font-medium backdrop-blur transition-colors hover:bg-accent"
            >
              <Blocks className="size-4" /> Explore blocks
            </Link>
          </div>

          <div className="mt-10 w-full max-w-xl text-left">
            <InstallTabs command="npx shadcn@latest add @bravesyntax/aurora-background" />
          </div>
        </div>

        <div className="mt-2 sm:mt-6">
          <ComponentWall />
        </div>
      </section>

      {/* ───────────── Stats ───────────── */}
      <section className="relative z-10 mx-auto -mt-16 max-w-screen-xl px-4 md:px-6">
        <Stats
          items={[
            { value: registry.length, label: "Animated components" },
            { value: blocks.length, label: "Page blocks" },
            { value: 147, label: "Core primitives" },
            { value: 0, label: "Runtime deps in core" },
            { value: 100, suffix: "%", label: "Open source, MIT" },
          ]}
        />
      </section>

      {/* ───────────── Live showcase ───────────── */}
      <section className="mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-6">
        <SectionHeading
          eyebrow="Live showcase"
          title="Everything here is a real component"
          body="Hover, click and play. Each card is the exact code you get when you install it."
        />
        <ShowcaseGrid />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(categories) as Category[]).map((c) => {
            const first = registry.find((r) => r.category === c);
            return (
              <Link
                key={c}
                href={first ? `/components/${first.name}` : "/components"}
                className="group flex items-center justify-between rounded-2xl border bg-card px-5 py-4 transition-colors hover:border-brand/50"
              >
                <span>
                  <span className="block font-medium">{categories[c].title}</span>
                  <span className="block text-sm text-muted-foreground">{categories[c].description}</span>
                </span>
                <span className="ml-4 flex items-center gap-2 text-sm text-muted-foreground">
                  {counts[c]}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ───────────── Brave Syntax story ───────────── */}
      <section className="relative border-y bg-muted/20">
        <DotPattern className="fill-foreground/10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto max-w-screen-xl px-4 py-16 md:py-24 md:px-6">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-brand">
                <MapPin className="size-4" /> Made in Saharanpur, India
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">
                Born inside a studio that <span className="text-brand">ships for clients</span>.
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-muted-foreground md:text-lg">
                <a href={siteConfig.studio.url} className="font-medium text-foreground underline-offset-4 hover:underline">
                  Brave Syntax
                </a>{" "}
                designs and builds websites and online stores for growing businesses across India. Every component here
                started life on a real client project — then we cleaned it up, made it accessible and gave it away.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["You own the code", "Same promise we make to clients. No lock-in, ever."],
                  ["Tested in production", "Used on live sites before it lands here."],
                  ["Fast by default", "Lightweight, lazy where it matters, GPU-friendly animation."],
                  ["Honest docs", "Props, install steps and source on every page."],
                ].map(([t, b]) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span>
                      <span className="block font-medium">{t}</span>
                      <span className="block text-sm text-muted-foreground">{b}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background">
                  Our story <ArrowRight className="size-4" />
                </Link>
                <a
                  href={siteConfig.studio.contact}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-full border bg-background/60 px-6 text-sm font-medium hover:bg-accent"
                >
                  Hire the studio
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <BeamDiagram />
              <AnimatedTerminal
                loop
                title="~/my-app"
                lines={[
                  { type: "command", text: "npx shadcn@latest add @bravesyntax/shimmer-button" },
                  { type: "output", text: "✔ Checking registry.", tone: "muted" },
                  { type: "output", text: "✔ Updating app/globals.css", tone: "muted" },
                  { type: "output", text: "✔ Created 2 files:", tone: "success" },
                  { type: "output", text: "  - lib/utils.ts" },
                  { type: "output", text: "  - components/ui/shimmer-button.tsx" },
                  { type: "command", text: 'git commit -m "feat: be brave"' },
                  { type: "output", text: "[main 4f2a9c1] feat: be brave", tone: "success" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Manifesto ───────────── */}
      <section className="mx-auto max-w-4xl px-4 py-20 md:py-28 md:px-6">
        <p className="mb-6 text-center font-mono text-sm text-muted-foreground">
          <TextScramble text="// the brave syntax manifesto" />
        </p>
        <ScrollTextReveal
          className="mx-auto text-center text-3xl font-semibold leading-snug tracking-tight md:text-5xl"
          text="Good interfaces are not decorated. They are designed — word by word, interaction by interaction — until nothing feels accidental. We build that way for our clients. Now you can too."
        />
      </section>

      {/* ───────────── Blocks teaser ───────────── */}
      <section className="mx-auto max-w-screen-xl px-4 pb-16 md:pb-24 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border bg-card">
          <div className="grid items-center gap-10 p-5 sm:p-8 md:p-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
                <Blocks className="size-3.5" /> {blocks.length} blocks · new
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                Whole sections, <GradientText>ready to launch</GradientText>
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Heroes, pricing, features, FAQ, contact and footers — the sections we reach for on every client site.
                Preview at desktop, tablet and mobile widths, then add with one command.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[...new Set(blocks.map((b) => b.kind))].map((k) => (
                  <span key={k} className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
                    {k}
                  </span>
                ))}
              </div>
              <Link
                href="/blocks"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background"
              >
                Browse blocks <ArrowRight className="size-4" />
              </Link>
            </div>
            <Link
              href="/blocks#hero-studio"
              aria-label="Open the Studio Hero block"
              className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border bg-background shadow-2xl"
            >
              <iframe
                src="/view/hero-studio"
                title="Studio Hero block preview"
                loading="lazy"
                tabIndex={-1}
                className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 transition-transform duration-700 group-hover:-translate-y-6"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Features ───────────── */}
      <section className="mx-auto max-w-screen-xl px-4 pb-16 md:pb-24 md:px-6">
        <SectionHeading
          eyebrow="Why Brave Syntax UI"
          title="Agency polish. Open-source freedom."
          body="Everything we learned shipping client websites, packed into components you can read in one sitting."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <SpotlightCard key={title} className="p-7">
              <Icon className="mb-4 size-6 text-brand" />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* ───────────── Comparison ───────────── */}
      <section className="mx-auto max-w-4xl px-4 pb-16 md:pb-24 md:px-6">
        <SectionHeading
          eyebrow="Copy-paste vs. packaged"
          title="Why we ship source, not a black box"
          body="A typical npm UI kit hides its code behind a version number. We give you the file."
        />
        <div className="mt-12 overflow-hidden rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th scope="col" className="px-3 py-3 sm:px-5 font-medium" />
                <th scope="col" className="px-3 py-3 sm:px-5 text-center font-medium text-brand">Brave Syntax UI</th>
                <th scope="col" className="px-3 py-3 sm:px-5 text-center font-medium text-muted-foreground">Typical npm UI kit</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {compare.map(([label, us, them]) => (
                <tr key={label}>
                  <th scope="row" className="px-3 py-3.5 sm:px-5 text-left font-normal">{label}</th>
                  <td className="px-3 py-3.5 sm:px-5 text-center">
                    {us === true && <Check className="mx-auto size-4 text-brand" aria-label="Yes" />}
                  </td>
                  <td className="px-3 py-3.5 sm:px-5 text-center text-muted-foreground">
                    {them === false ? <Minus className="mx-auto size-4" aria-label="No" /> : them}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ───────────── Core library ───────────── */}
      <section className="mx-auto max-w-screen-xl px-4 pb-16 md:pb-24 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border bg-card p-5 sm:p-8 md:p-12">
          <BorderBeam duration={10} />
          <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
                <Package className="size-3.5" /> @bravesyntax/ui
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                Plus <GradientText>147 core primitives</GradientText> on npm
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Need buttons, forms, dialogs, tables, code blocks and docs UI without Tailwind? The core library ships
                zero runtime dependencies and one rethemable CSS file. Works with React 18.2+ and 19.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/docs/core"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background"
                >
                  Explore the core <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <InstallTabs command="npm install @bravesyntax/ui" />
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="mx-auto grid max-w-screen-xl gap-12 px-4 pb-20 md:pb-28 md:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm font-medium text-brand">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">Questions, answered</h2>
          <p className="mt-4 text-muted-foreground">
            Something else?{" "}
            <a href={`${siteConfig.github}/discussions`} className="font-medium text-foreground underline underline-offset-4">
              Ask on GitHub Discussions
            </a>
            .
          </p>
        </div>
        <div className="divide-y rounded-2xl border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span aria-hidden className="text-xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <LampEffect className="min-h-[34rem] text-white">
        <h2 className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text py-2 text-balance text-4xl font-bold tracking-tight text-transparent md:text-6xl">
          Be brave. <br /> Ship something beautiful.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-zinc-400">
          Star the repo, fork it, send a pull request — or just copy a component and make your next launch better.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-zinc-950"
          >
            <GitHubIcon className="size-4" /> Star on GitHub
          </a>
          <Link
            href="/docs/contributing"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-white hover:bg-white/10"
          >
            <Heart className="size-4" /> Contribute
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-white hover:bg-white/10"
          >
            <WandSparkles className="size-4" /> Get started
          </Link>
        </div>
      </LampEffect>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  body: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-sm font-medium text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
      <p className="mt-4 text-pretty text-muted-foreground md:text-lg">{body}</p>
    </div>
  );
}
