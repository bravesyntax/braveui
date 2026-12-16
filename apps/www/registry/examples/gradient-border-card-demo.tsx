import { Sparkles } from "lucide-react";
import { GradientBorderCard } from "@/registry/brave/gradient-border-card";

export default function GradientBorderCardDemo() {
  return (
    <GradientBorderCard className="w-80">
      <Sparkles className="size-6 text-emerald-500" />
      <h3 className="mt-4 text-lg font-semibold">Pro plan</h3>
      <p className="mt-1 text-sm text-muted-foreground">A rotating gradient border that makes your featured card impossible to miss.</p>
      <p className="mt-6 text-3xl font-bold tracking-tight">
        $19<span className="text-sm font-normal text-muted-foreground"> / month</span>
      </p>
    </GradientBorderCard>
  );
}
