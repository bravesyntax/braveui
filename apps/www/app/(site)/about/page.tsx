import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, Code, Eye, HandCoins, KeyRound, PenTool, Rocket, ShieldCheck } from "lucide-react";
import { GitHubIcon, Logo, Wordmark } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { MeshGradient } from "@/registry/brave/mesh-gradient";
import { ScrollTimeline } from "@/registry/brave/scroll-timeline";
import { SpotlightCard } from "@/registry/brave/spotlight-card";

export const metadata: Metadata = {
  title: "About",
  description: "Brave Syntax UI is made by Brave Syntax, a web design and development studio from Saharanpur, India.",
};

const promises = [
  { icon: KeyRound, title: "You own the code", body: "Clients get the source, the domain and the hosting in their name. You get every component file in your repo." },
  { icon: HandCoins, title: "Fixed scope, no surprises", body: "Clients get a fixed quote up front. Components get a stable, documented API and a changelog." },
  { icon: Eye, title: "Work in the open", body: "Clients follow progress on a staging link. Contributors follow it on GitHub." },
  { icon: ShieldCheck, title: "Quality is the default", body: "Accessible, fast and responsive — not as an upsell, but as the baseline." },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <MeshGradient className="border-b">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:py-32">
          <Logo className="mx-auto size-16 rounded-2xl shadow-xl" />
          <Wordmark className="mx-auto mt-6 h-8 text-[32px] md:h-10 md:text-[40px]" />
          <h1 className="mt-8 text-balance text-4xl font-bold tracking-tight md:text-6xl">
            A studio&apos;s toolkit, <br className="hidden sm:block" /> given to everyone.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            {siteConfig.name} is made by{" "}
            <a href={siteConfig.studio.url} className="font-medium text-foreground underline underline-offset-4">
              Brave Syntax
            </a>
            , a web design &amp; development studio from Saharanpur, India. We build websites and online stores for
            growing businesses — and we open-sourced the components we build them with.
          </p>
        </div>
      </MeshGradient>

      <section className="mx-auto max-w-screen-lg px-4 py-24 md:px-6">
        <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Why we made it</h2>
          <div className="space-y-5 text-pretty text-muted-foreground md:text-lg">
            <p>
              Every client project needs the same things: a hero that makes people stop scrolling, a pricing section that
              is easy to read, buttons that feel good to press, and all of it fast on a mid-range phone on a 4G
              connection.
            </p>
            <p>
              We kept rebuilding those pieces. So we started collecting them — cleaning them up, making them accessible,
              respecting reduced-motion, theming them with tokens — until they became a library worth sharing.
            </p>
            <p className="text-foreground">
              The promise we make clients is the promise we make you: no lock-in. It&apos;s your code.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/20">
        <div className="mx-auto max-w-screen-xl px-4 py-24 md:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">Same promises. Clients and contributors.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, body }) => (
              <SpotlightCard key={title} className="p-6">
                <Icon className="size-6 text-brand" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-4 py-24 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand">How the studio works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Four steps, sign-off at each</h2>
          <p className="mt-4 text-muted-foreground">The same process shapes how components move from idea to release.</p>
        </div>
        <ScrollTimeline
          className="mt-16"
          entries={[
            { label: "01 · Discovery", title: "Understand the problem", content: <span className="inline-flex items-center gap-2"><ClipboardList className="size-4" /> A written brief before a single pixel — or an issue before a single PR.</span> },
            { label: "02 · Design", title: "Design it properly", content: <span className="inline-flex items-center gap-2"><PenTool className="size-4" /> High-fidelity designs, motion included, reviewed in light and dark.</span> },
            { label: "03 · Development", title: "Build it cleanly", content: <span className="inline-flex items-center gap-2"><Code className="size-4" /> Typed, accessible, reduced-motion aware, previewed on staging.</span> },
            { label: "04 · Launch", title: "Ship and support", content: <span className="inline-flex items-center gap-2"><Rocket className="size-4" /> Documented, versioned, and maintained after launch.</span> },
          ]}
        />
      </section>

      <section className="mx-auto max-w-screen-xl px-4 pb-24 md:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border bg-card p-8 md:p-10">
            <h3 className="text-2xl font-bold tracking-tight">Building a website?</h3>
            <p className="mt-3 text-muted-foreground">
              Brave Syntax designs and builds fast, mobile-first websites and online stores. Fixed quote, weekly updates,
              and you own everything at the end.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={siteConfig.studio.contact} className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background">
                Get a quote <ArrowRight className="size-4" />
              </a>
              <a href={siteConfig.studio.work} className="inline-flex h-10 items-center rounded-full border px-5 text-sm font-medium hover:bg-accent">
                See our work
              </a>
            </div>
          </div>
          <div className="rounded-3xl border bg-card p-8 md:p-10">
            <h3 className="text-2xl font-bold tracking-tight">Want to contribute?</h3>
            <p className="mt-3 text-muted-foreground">
              Components, blocks, docs, bug reports and ideas are all welcome. Contributors are credited in the
              changelog.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/docs/contributing" className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background">
                Contributing guide <ArrowRight className="size-4" />
              </Link>
              <a href={siteConfig.github} className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-medium hover:bg-accent">
                <GitHubIcon className="size-4" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
