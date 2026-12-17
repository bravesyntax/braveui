import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { CoreShowcase } from "@/components/core-showcase";
import { DocPage, DocSection, P } from "@/components/doc-page";
import { InstallTabs } from "@/components/install-tabs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Core Library",
  description: "147 accessible React primitives with zero runtime dependencies.",
};

const catalog: [string, string[]][] = [
  ["Actions", ["Button", "IconButton", "ButtonGroup", "LinkButton", "CloseButton", "Toggle", "ToggleGroup", "SegmentedControl", "ActionMenu", "CopyableText", "FloatingActionButton"]],
  ["Forms", ["TextField", "TextareaField", "CheckboxField", "RadioFieldset", "SwitchField", "SelectField", "SearchField", "NumberField", "PasswordField", "PinInput", "RangeField", "FileDropzone", "InputGroup"]],
  ["Feedback", ["Alert", "Toast", "ToastProvider", "ProgressBar", "CircularProgress", "Spinner", "Skeleton", "LoadingState", "StatusDot", "Meter", "Notice"]],
  ["Data display", ["Avatar", "AvatarGroup", "StatCard", "Metric", "Timeline", "ActivityFeed", "KeyValueList", "TestimonialCard", "PricingCard", "FeatureGrid", "LogoCloud", "Chip"]],
  ["Layout", ["Container", "Section", "Stack", "Inline", "Grid", "SplitPane", "Surface", "AspectRatio", "PageHeader", "StickyPanel", "DashboardLayout", "MasonryGrid", "Center"]],
  ["Navigation", ["Navbar", "Sidebar", "SubNav", "BackLink", "LinkTabs", "Toolbar", "ScrollProgress", "SkipLink", "Breadcrumb", "Pagination", "TableOfContents"]],
  ["Docs & content", ["CodeBlock", "CodeGroup", "CodeDiff", "FileTree", "Steps", "Callout", "Tabs", "Accordion", "PropsTable", "Terminal", "SearchDialog", "Dialog", "Tooltip", "ImageZoom", "VersionSwitcher", "ApiEndpoint", "ChangelogList"]],
];

export default function CorePage() {
  return (
    <DocPage
      href="/docs/core"
      title="Core Library"
      description="147 accessible React primitives for product UIs and documentation sites. Zero runtime dependencies, one rethemable CSS file."
      editPath="app/(site)/(docs)/docs/core/page.tsx"
      toc={[
        { id: "install", title: "Install" },
        { id: "preview", title: "Live preview" },
        { id: "catalog", title: "Catalog" },
      ]}
    >
      <DocSection id="install" title="Install">
        <InstallTabs command="npm install @bravesyntax/ui" />
        <CodeBlock
          filename="app/layout.tsx"
          code={`import "@bravesyntax/ui/styles.css";
import { Button, Callout, Tabs } from "@bravesyntax/ui";`}
        />
        <P>
          React 18.2+ and 19 are supported. Interactive components use hooks, so in the Next.js App Router import them
          from a file marked <code>&quot;use client&quot;</code>. Full API docs live in the{" "}
          <a href={`${siteConfig.github}/tree/main/packages/ui#readme`}>package README</a>.
        </P>
      </DocSection>

      <DocSection id="preview" title="Live preview">
        <CoreShowcase />
      </DocSection>

      <DocSection id="catalog" title="Catalog">
        <div className="grid gap-4 sm:grid-cols-2">
          {catalog.map(([group, names]) => (
            <div key={group} className="rounded-xl border p-4">
              <h3 className="mb-2 text-sm font-semibold">{group}</h3>
              <div className="flex flex-wrap gap-1.5">
                {names.map((n) => (
                  <code key={n} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{n}</code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
