import { ScrollProgress } from "@/registry/brave/scroll-progress";

export default function ScrollProgressDemo() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <ScrollProgress />
      <p className="text-lg font-medium">Scroll this page ↕</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        Watch the gradient bar at the very top of the window fill as you read. Ideal for blog posts and docs.
      </p>
    </div>
  );
}
