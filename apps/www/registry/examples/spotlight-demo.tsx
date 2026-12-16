import { Spotlight } from "@/registry/brave/spotlight";

export default function SpotlightDemo() {
  return (
    <div className="relative flex min-h-[24rem] w-full items-center overflow-hidden rounded-xl bg-zinc-950 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:24px_24px]">
      <Spotlight />
      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <h3 className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl">
          All eyes on you.
        </h3>
        <p className="mx-auto mt-4 max-w-md text-zinc-400">
          A soft beam of light sweeps across the page to frame your most important message.
        </p>
      </div>
    </div>
  );
}
