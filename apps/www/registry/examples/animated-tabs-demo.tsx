import { AnimatedTabs } from "@/registry/brave/animated-tabs";

const panel = (title: string, body: string) => (
  <div className="rounded-xl border bg-card p-5">
    <h4 className="font-semibold">{title}</h4>
    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
  </div>
);

export default function AnimatedTabsDemo() {
  return (
    <AnimatedTabs
      className="max-w-md"
      label="Plans"
      tabs={[
        { id: "overview", label: "Overview", content: panel("Overview", "Everything you need to get going in minutes.") },
        { id: "pricing", label: "Pricing", content: panel("Pricing", "Free forever. MIT licensed. No strings attached.") },
        { id: "faq", label: "FAQ", content: panel("FAQ", "Yes, you can use it in commercial projects.") },
      ]}
    />
  );
}
