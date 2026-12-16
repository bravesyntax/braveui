import { MorphingText } from "@/registry/brave/morphing-text";

export default function MorphingTextDemo() {
  return (
    <h3 className="text-center text-4xl font-bold tracking-tight md:text-6xl">
      Build{" "}
      <MorphingText words={["faster", "bolder", "cleaner", "braver"]} className="text-emerald-500" />
    </h3>
  );
}
