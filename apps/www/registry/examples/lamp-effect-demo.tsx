import { LampEffect } from "@/registry/brave/lamp-effect";

export default function LampEffectDemo() {
  return (
    <LampEffect className="rounded-xl">
      <h3 className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text py-2 text-4xl font-bold tracking-tight text-transparent md:text-6xl">
        Light up <br /> your launch
      </h3>
    </LampEffect>
  );
}
