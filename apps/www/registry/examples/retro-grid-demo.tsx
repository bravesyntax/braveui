import { RetroGrid } from "@/registry/brave/retro-grid";

export default function RetroGridDemo() {
  return (
    <div className="relative flex size-full min-h-[22rem] items-center justify-center overflow-hidden rounded-xl bg-background">
      <span className="pointer-events-none z-10 bg-gradient-to-b from-fuchsia-500 via-violet-500 to-cyan-400 bg-clip-text pb-2 text-center text-6xl font-bold tracking-tighter text-transparent md:text-7xl">
        Retro Grid
      </span>
      <RetroGrid />
    </div>
  );
}
