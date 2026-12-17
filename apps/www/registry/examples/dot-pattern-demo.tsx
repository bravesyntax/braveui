import { DotPattern } from "@/registry/brave/dot-pattern";

export default function DotPatternDemo() {
  return (
    <div className="relative flex size-full min-h-[22rem] items-center justify-center overflow-hidden rounded-xl bg-background">
      <p className="z-10 text-4xl font-semibold tracking-tight">Dot Pattern</p>
      <DotPattern />
    </div>
  );
}
