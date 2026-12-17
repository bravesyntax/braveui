import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { ComponentPreview } from "@/components/component-preview";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { InstallTabs } from "@/components/install-tabs";
import { PropsTable } from "@/components/props-table";
import { Steps, Step } from "@/components/steps";
import { TabsSwitch } from "@/components/tabs-switch";
import { registryUrl, siteConfig } from "@/config/site";
import { manualCss, pascal } from "@/lib/registry-css";
import { readSource, toUserImports } from "@/lib/source";
import { categories, getEntry, registry } from "@/registry/meta";

export function generateStaticParams() {
  return registry.map((r) => ({ slug: r.name }));
}

export async function generateMetadata({ params }: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/components/${entry.name}` },
  };
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const [demoSrc, componentSrc] = await Promise.all([
    readSource(`examples/${entry.name}-demo.tsx`),
    readSource(`brave/${entry.name}.tsx`),
  ]);
  const css = manualCss(entry);
  const deps = ["clsx", "tailwind-merge", ...(entry.dependencies ?? [])];
  const exportName = pascal(entry.name);

  const toc = [
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...(entry.props?.length ? [{ id: "props", title: "Props" }] : []),
  ];

  return (
    <DocPage
      href={`/components/${entry.name}`}
      title={entry.title}
      description={entry.description}
      toc={toc}
      editPath={`registry/brave/${entry.name}.tsx`}
      badges={
        <>
          <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
            {categories[entry.category].title}
          </span>
          {entry.dependencies?.map((d) => (
            <span key={d} className="rounded-full border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
              {d}
            </span>
          ))}
          <a
            href={`/r/${entry.name}.json`}
            className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground hover:text-foreground"
          >
            registry JSON <ExternalLink className="size-3" />
          </a>
        </>
      }
    >
      <ComponentPreview
        name={entry.name}
        height={entry.previewHeight}
        code={<CodeBlock code={toUserImports(demoSrc)} filename={`${entry.name}-demo.tsx`} maxHeight="32rem" />}
      />

      <DocSection id="installation" title="Installation">
        <TabsSwitch
          tabs={[
            {
              id: "cli",
              label: "CLI",
              content: (
                <div className="space-y-3">
                  <InstallTabs command={`npx shadcn@latest add ${registryUrl(entry.name)}`} />
                  <P>
                    Or, after adding the <code>@bravesyntax</code> registry to your <code>components.json</code> (see{" "}
                    <a href="/docs/cli">CLI</a>):
                  </P>
                  <InstallTabs command={`npx shadcn@latest add @bravesyntax/${entry.name}`} />
                </div>
              ),
            },
            {
              id: "manual",
              label: "Manual",
              content: (
                <Steps>
                  <Step title="Install dependencies">
                    <InstallTabs command={`npm install ${deps.join(" ")}`} />
                  </Step>
                  <Step title="Add the cn() helper to lib/utils.ts">
                    <CodeBlock code={UTILS} filename="lib/utils.ts" />
                  </Step>
                  <Step title={`Copy the source into components/ui/${entry.name}.tsx`}>
                    <CodeBlock code={componentSrc} filename={`components/ui/${entry.name}.tsx`} maxHeight="28rem" />
                  </Step>
                  {css && (
                    <Step title="Add the animation to your global CSS">
                      <CodeBlock code={css} lang="css" filename="app/globals.css" />
                    </Step>
                  )}
                  <Step title="Update the import paths to match your project setup." />
                </Steps>
              ),
            },
          ]}
        />
      </DocSection>

      <DocSection id="usage" title="Usage">
        <CodeBlock code={`import { ${exportName} } from "@/components/ui/${entry.name}";`} />
        <P>
          See the <strong>Code</strong> tab of the preview above for a complete example, or browse the{" "}
          <a href={`${siteConfig.github}/tree/main/apps/www/registry/examples/${entry.name}-demo.tsx`}>demo source</a>.
        </P>
      </DocSection>

      {entry.props?.length ? (
        <DocSection id="props" title="Props">
          <PropsTable props={entry.props} />
        </DocSection>
      ) : null}
    </DocPage>
  );
}

const UTILS = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;
