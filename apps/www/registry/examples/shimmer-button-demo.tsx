import { ShimmerButton } from "@/registry/brave/shimmer-button";

export default function ShimmerButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ShimmerButton>Get started — it&apos;s free</ShimmerButton>
      <ShimmerButton shimmerColor="#4ade80" radius="12px">Deploy now</ShimmerButton>
    </div>
  );
}
