import { WordRotate } from "@/registry/brave/word-rotate";

export default function WordRotateDemo() {
  return (
    <h3 className="text-center text-3xl font-bold tracking-tight md:text-5xl">
      Build{" "}
      <WordRotate words={["faster", "bolder", "together", "in the open"]} className="text-emerald-500" />
    </h3>
  );
}
