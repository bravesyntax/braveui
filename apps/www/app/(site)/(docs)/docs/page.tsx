import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Package, Sparkles } from "lucide-react";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { registry } from "@/registry/meta";

export const metadata: Metadata = { title: "Introduction" };

export default function IntroductionPage() {
  return (
    <DocPage
      href="/docs"
      title="Introduction"
      description="Brave Syntax UI is a collection of beautiful, accessible React components you can copy, paste and own."
      editPath="app/(site)/(docs)/docs/page.tsx"
      toc={[
        { id: "two-libraries", title: "Two libraries, one system" },
        { id: "philosophy", title: "Philosophy" },
        { id: "faq", title: "FAQ" },
      ]}
    >
      <DocSection id="two-libraries" title="Two libraries, one system">
        <P>Brave Syntax UI ships in two flavours that work great together — use either one, or both.</P>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/components" className="group rounded-xl border bg-card p-5 transition-colors hover:border-foreground/20">
            <Sparkles className="mb-3 size-5 text-brand" />
            <h3 className="font-semibold">Animated components</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {registry.length} copy-paste components built with Tailwind CSS v4 and Motion. Install with the shadcn CLI —
              the code lands in your repo.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">Browse <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          </Link>
          <Link href="/docs/core" className="group rounded-xl border bg-card p-5 transition-colors hover:border-foreground/20">
            <Package className="mb-3 size-5 text-brand" />
            <h3 className="font-semibold">Core library</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              147 accessible primitives on npm — forms, feedback, layout, navigation and docs UI. Zero runtime
              dependencies, one CSS file.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          </Link>
        </div>
      </DocSection>

      <DocSection id="philosophy" title="Philosophy">
        <ul className="grid gap-3 text-muted-foreground">
          {[
            ["Own your code.", "Components are files in your project, not a dependency you fight. Change anything."],
            ["Accessible first.", "Real buttons and links, keyboard support, ARIA where it matters, and prefers-reduced-motion everywhere."],
            ["Motion with purpose.", "Animation should guide attention, not steal it. Every effect has sensible, subtle defaults."],
            ["Compatible by design.", "Built on shadcn/ui tokens and the shadcn registry format, so it drops into existing projects."],
          ].map(([t, b]) => (
            <li key={t} className="rounded-lg border p-4"><strong className="text-foreground">{t}</strong> {b}</li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="faq" title="FAQ">
        <P><strong className="text-foreground">Is it free for commercial use?</strong> Yes. Everything is MIT licensed.</P>
        <P><strong className="text-foreground">Do I need shadcn/ui?</strong> No. You only need React, Tailwind CSS v4 and the <code>cn()</code> helper. The shadcn CLI is just the fastest way to install.</P>
        <P><strong className="text-foreground">Which frameworks are supported?</strong> Anything that runs React 18+: Next.js, Vite, Remix / React Router, Astro, TanStack Start.</P>
        <P><strong className="text-foreground">How do I contribute?</strong> Read the <Link href="/docs/contributing">contributing guide</Link> — adding a component takes three files.</P>
      </DocSection>
    </DocPage>
  );
}
