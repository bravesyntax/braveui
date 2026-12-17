import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { InstallTabs } from "@/components/install-tabs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "CLI" };

export default function CliPage() {
  return (
    <DocPage
      href="/docs/cli"
      title="CLI"
      description="Brave Syntax UI is a shadcn-compatible registry. Use the shadcn CLI to add components straight into your codebase."
      editPath="app/(site)/(docs)/docs/cli/page.tsx"
      toc={[
        { id: "url", title: "Install by URL" },
        { id: "namespace", title: "@bravesyntax namespace" },
        { id: "ai", title: "AI editors & MCP" },
      ]}
    >
      <DocSection id="url" title="Install by URL">
        <P>Every component is published as JSON at <code>{`${siteConfig.url}/r/<name>.json`}</code>. Pass the URL to <code>shadcn add</code>:</P>
        <InstallTabs command={`npx shadcn@latest add ${siteConfig.url}/r/marquee.json`} />
      </DocSection>

      <DocSection id="namespace" title="Use the @bravesyntax namespace">
        <P>Register Brave Syntax UI once in <code>components.json</code> and use short names from then on:</P>
        <CodeBlock
          lang="json"
          filename="components.json"
          code={`{
  "registries": {
    "@bravesyntax": "${siteConfig.url}/r/{name}.json"
  }
}`}
        />
        <InstallTabs command="npx shadcn@latest add @bravesyntax/aurora-background @bravesyntax/marquee" />
        <P>Browse everything available with <code>npx shadcn@latest view @bravesyntax/marquee</code> or search with <code>npx shadcn@latest search @bravesyntax</code>.</P>
      </DocSection>

      <DocSection id="ai" title="AI editors & MCP">
        <P>Because Brave Syntax UI follows the shadcn registry spec, it works with the shadcn MCP server. Once the <code>@bravesyntax</code> registry is in your <code>components.json</code>, ask your editor’s assistant to “add the Brave Syntax UI dock component” and it can install it for you.</P>
      </DocSection>
    </DocPage>
  );
}
