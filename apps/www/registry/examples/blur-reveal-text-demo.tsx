import { BlurRevealText } from "@/registry/brave/blur-reveal-text";

export default function BlurRevealTextDemo() {
  return (
    <BlurRevealText
      as="h3"
      once={false}
      className="max-w-2xl text-center text-3xl font-bold tracking-tight md:text-4xl"
      text="Open source components that feel as good as they look."
    />
  );
}
