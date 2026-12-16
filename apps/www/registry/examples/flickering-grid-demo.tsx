import { FlickeringGrid } from "@/registry/brave/flickering-grid";

export default function FlickeringGridDemo() {
  return (
    <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-background text-emerald-500">
      <FlickeringGrid className="[mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <h3 className="relative text-4xl font-bold tracking-tight text-foreground md:text-5xl">Flickering Grid</h3>
    </div>
  );
}
