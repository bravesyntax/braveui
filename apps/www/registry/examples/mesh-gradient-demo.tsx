import { MeshGradient } from "@/registry/brave/mesh-gradient";

export default function MeshGradientDemo() {
  return (
    <MeshGradient className="flex h-80 w-full items-center justify-center rounded-xl">
      <div className="text-center">
        <h3 className="text-4xl font-bold tracking-tight md:text-5xl">Mesh Gradient</h3>
        <p className="mt-2 text-muted-foreground">Pure CSS. Drifts slowly. Grain included.</p>
      </div>
    </MeshGradient>
  );
}
