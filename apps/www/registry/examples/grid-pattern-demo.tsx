import { GridPattern } from "@/registry/brave/grid-pattern";
import { cn } from "@/lib/utils";

export default function GridPatternDemo() {
  return (
    <div className="relative flex size-full min-h-[22rem] items-center justify-center overflow-hidden rounded-xl bg-background">
      <p className="z-10 text-4xl font-semibold tracking-tight">Grid Pattern</p>
      <GridPattern
        squares={[[4, 4], [5, 1], [8, 2], [5, 3], [10, 10], [12, 15], [15, 10], [10, 15]]}
        className={cn("[mask-image:radial-gradient(420px_circle_at_center,white,transparent)]", "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12")}
      />
    </div>
  );
}
