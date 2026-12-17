import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/code-block";
import { DocPage, DocSection, P } from "@/components/doc-page";

export const metadata: Metadata = { title: "Theming" };

const TOKENS = `:root {
  --radius: 0.75rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0.005 285);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0.005 285);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0.005 285);
  --primary: oklch(0.21 0.006 285.885);
  --primary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.967 0.001 286.375);
  --muted-foreground: oklch(0.52 0.016 285.938);
  --accent: oklch(0.967 0.001 286.375);
  --accent-foreground: oklch(0.21 0.006 285.885);
  --border: oklch(0.92 0.004 286.32);
  --ring: oklch(0.65 0.17 155);
}

.dark {
  --background: oklch(0.13 0.004 285);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.17 0.005 285);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.17 0.005 285);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.21 0.006 285.885);
  --muted: oklch(0.22 0.006 286);
  --muted-foreground: oklch(0.71 0.015 286);
  --accent: oklch(0.24 0.006 286);
  --accent-foreground: oklch(0.985 0 0);
  --border: oklch(1 0 0 / 9%);
  --ring: oklch(0.72 0.19 150);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-ring: var(--ring);
}`;

export default function ThemingPage() {
  return (
    <DocPage
      href="/docs/theming"
      title="Theming"
      description="Brave Syntax UI uses the same CSS variables as shadcn/ui, so components inherit your theme automatically."
      editPath="app/(site)/(docs)/docs/theming/page.tsx"
      toc={[
        { id: "tokens", title: "Design tokens" },
        { id: "dark-mode", title: "Dark mode" },
        { id: "motion", title: "Reduced motion" },
        { id: "core", title: "Core library" },
      ]}
    >
      <DocSection id="tokens" title="Design tokens">
        <P>Add these to your global stylesheet (they are what <code>npx shadcn init</code> generates). Change any value to rebrand every component at once — or use the <Link href="/themes" className="font-medium text-foreground underline underline-offset-4">theme generator</Link> to pick a colour and radius visually and copy the result.</P>
        <CodeBlock code={TOKENS} lang="css" filename="app/globals.css" maxHeight="26rem" />
      </DocSection>
      <DocSection id="dark-mode" title="Dark mode">
        <P>Components switch automatically when a <code>.dark</code> class is on an ancestor. We recommend <code>next-themes</code> with <code>attribute=&quot;class&quot;</code>. Add the Tailwind variant once:</P>
        <CodeBlock lang="css" code={`@custom-variant dark (&:where(.dark, .dark *));`} />
      </DocSection>
      <DocSection id="motion" title="Reduced motion">
        <P>Every animated component respects <code>prefers-reduced-motion</code>: JavaScript animations jump to their end state and CSS loops pause. You don&apos;t need to do anything.</P>
      </DocSection>
      <DocSection id="core" title="Core library tokens">
        <P>The npm core library uses its own <code>--braveui-*</code> variables and follows <code>prefers-color-scheme</code> or a <code>data-theme</code> attribute:</P>
        <CodeBlock lang="css" code={`:root {\n  --braveui-accent: #e11d48;\n  --braveui-radius: 6px;\n  --braveui-font-mono: "JetBrains Mono", monospace;\n}`} />
      </DocSection>
    </DocPage>
  );
}
