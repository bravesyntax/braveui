import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { Step, Steps } from "@/components/steps";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contributing" };

export default function ContributingPage() {
  return (
    <DocPage
      href="/docs/contributing"
      title="Contributing"
      description="Brave Syntax UI is built by its community. Here's how to add a component, fix a bug or improve the docs."
      editPath="app/(site)/(docs)/docs/contributing/page.tsx"
      toc={[
        { id: "setup", title: "Local setup" },
        { id: "structure", title: "Repository structure" },
        { id: "new-component", title: "Add a component" },
        { id: "guidelines", title: "Guidelines" },
        { id: "pr", title: "Open a pull request" },
      ]}
    >
      <DocSection id="setup" title="Local setup">
        <CodeBlock
          lang="bash"
          code={`# fork on GitHub, then
git clone https://github.com/<your-username>/braveui.git
cd braveui
npm install
npm run dev        # http://localhost:3000`}
        />
      </DocSection>

      <DocSection id="structure" title="Repository structure">
        <CodeBlock
          lang="txt"
          code={`braveui/
├─ apps/www/                  # this website (Next.js)
│  ├─ registry/
│  │  ├─ brave/               # ← component source (what users install)
│  │  ├─ examples/            # ← demos shown on the site
│  │  └─ meta.ts              # ← title, category, props, keyframes
│  ├─ scripts/build-registry.ts
│  └─ public/r/               # generated registry JSON (shadcn CLI)
└─ packages/ui/          # @bravesyntax/ui core npm package`}
        />
      </DocSection>

      <DocSection id="new-component" title="Add a component">
        <Steps>
          <Step title="Create the component">
            <P>Add <code>apps/www/registry/brave/my-component.tsx</code>. Import <code>cn</code> from <code>@/lib/utils</code> and use theme tokens like <code>bg-background</code> and <code>text-muted-foreground</code>.</P>
          </Step>
          <Step title="Create a demo">
            <P>Add <code>apps/www/registry/examples/my-component-demo.tsx</code> with a default export.</P>
          </Step>
          <Step title="Register it">
            <CodeBlock
              filename="apps/www/registry/meta.ts"
              code={`{
  name: "my-component",
  title: "My Component",
  description: "One sentence about what it does.",
  category: "effects",
  dependencies: ["motion"],          // npm deps, if any
  theme: { "--animate-wobble": "wobble 1s ease infinite" },
  css: { "@keyframes wobble": { "50%": { transform: "rotate(3deg)" } } },
  props: [{ name: "speed", type: "number", default: "1", description: "…" }],
},`}
            />
          </Step>
          <Step title="Build & preview">
            <CodeBlock lang="bash" code={`npm run registry:build   # validates + generates JSON
npm run dev              # open /components/my-component`} />
          </Step>
        </Steps>
      </DocSection>

      <DocSection id="guidelines" title="Component guidelines">
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>One file per component, no imports from other registry files (except <code>@/lib/utils</code>).</li>
          <li>Respect <code>prefers-reduced-motion</code> (<code>useReducedMotion()</code> or <code>motion-reduce:</code>).</li>
          <li>Use semantic elements and keyboard support; decorative layers get <code>aria-hidden</code>.</li>
          <li>Use theme tokens instead of hard-coded colours so light and dark both work.</li>
          <li>Expose sensible props with JSDoc comments and accept <code>className</code>.</li>
          <li>Write original code. Don&apos;t copy components from other libraries.</li>
        </ul>
      </DocSection>

      <DocSection id="pr" title="Open a pull request">
        <P>Run <code>npm run typecheck</code> and <code>npm run build</code>, then open a PR against <code>main</code> on <a href={siteConfig.github}>GitHub</a>. Include a short screen recording for visual components. See <a href={`${siteConfig.github}/blob/main/CONTRIBUTING.md`}>CONTRIBUTING.md</a> for the full guide.</P>
      </DocSection>
    </DocPage>
  );
}
