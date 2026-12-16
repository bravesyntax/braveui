import { ShimmerText } from "@/registry/brave/shimmer-text";

export default function ShimmerTextDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ShimmerText className="text-2xl font-semibold">Thinking about your question…</ShimmerText>
      <ShimmerText className="text-sm" duration={1.8} spread={40}>Generating components</ShimmerText>
    </div>
  );
}
