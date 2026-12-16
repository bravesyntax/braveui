import { RippleBackground } from "@/registry/brave/ripple-background";

export default function RippleBackgroundDemo() {
  return (
    <div className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl">
      <p className="z-10 text-4xl font-semibold tracking-tight">Ripple</p>
      <RippleBackground />
    </div>
  );
}
