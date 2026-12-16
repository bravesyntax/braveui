import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { InstallTabs } from "@/components/install-tabs";
import { Step, Steps } from "@/components/steps";

export const metadata: Metadata = { title: "Installation" };

export default function InstallationPage() {
  return (
    <DocPage
      href="/docs/installation"
      title="Installation"
      description="Set up your project for Brave Syntax UI animated components in a couple of minutes."
      editPath="app/(site)/(docs)/docs/installation/page.tsx"
      toc={[
        { id: "new-project", title: "New project" },
        { id: "existing-project", title: "Existing project" },
        { id: "add-components", title: "Add components" },
      ]}
    >
      <DocSection id="new-project" title="New project">
        <P>The fastest way is to start from a fresh Next.js app and let the shadcn CLI configure Tailwind and the <code>cn()</code> helper.</P>
        <Steps>
          <Step title="Create the app">
            <InstallTabs command="npx create-next-app@latest my-app --typescript --tailwind --app" />
          </Step>
          <Step title="Initialise shadcn">
            <InstallTabs command="npx shadcn@latest init" />
          </Step>
          <Step title="Add your first Brave Syntax UI component">
            <InstallTabs command="npx shadcn@latest add @bravesyntax/shimmer-button" />
          </Step>
        </Steps>
      </DocSection>

      <DocSection id="existing-project" title="Existing project (manual)">
        <P>Not using shadcn? You only need Tailwind CSS v4, two tiny packages and a helper.</P>
        <Steps>
          <Step title="Install dependencies">
            <InstallTabs command="npm install clsx tailwind-merge motion" />
          </Step>
          <Step title="Add the cn() helper">
            <CodeBlock
              filename="lib/utils.ts"
              code={`import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`}
            />
          </Step>
          <Step title="Add the design tokens">
            <P>Components use the standard shadcn/ui CSS variables (<code>--background</code>, <code>--foreground</code>, <code>--muted</code>, <code>--border</code> …). If you already use shadcn/ui you&apos;re done; otherwise copy the tokens from the <a href="/docs/theming">theming</a> page.</P>
          </Step>
          <Step title="Configure the @/ alias">
            <CodeBlock
              filename="tsconfig.json"
              lang="json"
              code={`{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  }
}`}
            />
          </Step>
        </Steps>
      </DocSection>

      <DocSection id="add-components" title="Add components">
        <P>Open any component page and use the <strong>CLI</strong> or <strong>Manual</strong> tab. With the CLI, dependencies, the source file and any keyframes are added for you.</P>
      </DocSection>
    </DocPage>
  );
}
