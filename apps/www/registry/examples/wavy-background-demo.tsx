import { WavyBackground } from "@/registry/brave/wavy-background";

export default function WavyBackgroundDemo() {
  return (
    <WavyBackground className="rounded-xl">
      <div className="px-6 text-center">
        <h3 className="text-4xl font-bold tracking-tight md:text-6xl">Ride the wave</h3>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">Canvas-drawn waves that flow behind your content.</p>
      </div>
    </WavyBackground>
  );
}
