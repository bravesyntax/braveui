import type { Metadata } from "next";
import { ComponentGallery } from "@/components/component-gallery";
import { registry } from "@/registry/meta";

export const metadata: Metadata = {
  title: "Components",
  description: "Browse every Brave Syntax UI component with live, interactive previews.",
};

export default function ComponentsPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-14 md:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-brand">Components</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          {registry.length} components. All copy-paste.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Animated backgrounds, text effects, buttons, cards and layouts. Every preview below is live — open one to
          grab the code or install it with the CLI.
        </p>
      </div>
      <ComponentGallery />
    </div>
  );
}
