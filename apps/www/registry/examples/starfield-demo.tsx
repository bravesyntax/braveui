import { Starfield } from "@/registry/brave/starfield";

export default function StarfieldDemo() {
  return (
    <div className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-950">
      <Starfield />
      <div className="relative text-center text-white">
        <h3 className="text-4xl font-bold tracking-tight md:text-5xl">Warp speed</h3>
        <p className="mt-2 text-zinc-400">Launch day energy, in 60 frames per second.</p>
      </div>
    </div>
  );
}
