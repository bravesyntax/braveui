import { BeamsBackground } from "@/registry/brave/beams-background";

export default function BeamsBackgroundDemo() {
  return (
    <BeamsBackground className="flex h-80 w-full items-center justify-center rounded-xl border">
      <div className="text-center">
        <h3 className="text-4xl font-bold tracking-tight md:text-5xl">Beams of light</h3>
        <p className="mt-2 text-muted-foreground">Falling down the grid, forever.</p>
      </div>
    </BeamsBackground>
  );
}
