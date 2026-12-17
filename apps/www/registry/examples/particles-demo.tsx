import { Particles } from "@/registry/brave/particles";

export default function ParticlesDemo() {
  return (
    <div className="relative flex size-full min-h-[22rem] items-center justify-center overflow-hidden rounded-xl bg-background text-foreground">
      <span className="z-10 text-5xl font-semibold tracking-tighter md:text-6xl">Particles</span>
      <Particles quantity={120} />
    </div>
  );
}
