import { TiltCard } from "@/registry/brave/tilt-card";

export default function TiltCardDemo() {
  return (
    <TiltCard className="w-80">
      <div className="mb-4 aspect-video rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-violet-600" />
      <h3 className="text-lg font-semibold">Make things float in air</h3>
      <p className="mt-1 text-sm text-muted-foreground">Hover over this card to unleash the power of CSS perspective.</p>
    </TiltCard>
  );
}
