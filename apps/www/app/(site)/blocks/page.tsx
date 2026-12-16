import type { Metadata } from "next";
import { BlockPreview } from "@/components/block-preview";
import { CodeBlock } from "@/components/code-block";
import { siteConfig } from "@/config/site";
import { readSource } from "@/lib/source";
import { blocks } from "@/registry/meta";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready-made page sections — heroes, pricing, features, FAQ, CTA and footers. Copy, paste, launch.",
};

export default async function BlocksPage() {
  const sources = await Promise.all(blocks.map((b) => readSource(`blocks/${b.name}.tsx`)));
  const kinds = [...new Set(blocks.map((b) => b.kind))];

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-14 md:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-brand">Blocks</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Whole sections, ready to ship.</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {blocks.length} production-ready page sections, distilled from the client websites we build at{" "}
          <a href={siteConfig.studio.url} className="text-foreground underline underline-offset-4">Brave Syntax</a>. Preview
          them at any screen size, then drop them into your app with one command.
        </p>
        <nav aria-label="Block types" className="mt-6 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <a
              key={k}
              href={`#${blocks.find((b) => b.kind === k)!.name}`}
              className="rounded-full border px-3 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {k}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-14 space-y-20">
        {blocks.map((b, i) => (
          <BlockPreview
            key={b.name}
            block={b}
            command={`npx shadcn@latest add ${siteConfig.namespace}/${b.name}`}
            code={<CodeBlock code={sources[i]!} filename={`components/blocks/${b.name}.tsx`} maxHeight="36rem" />}
          />
        ))}
      </div>
    </div>
  );
}
