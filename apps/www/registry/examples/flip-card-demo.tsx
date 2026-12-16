import { ArrowRight } from "lucide-react";
import { FlipCard } from "@/registry/brave/flip-card";

export default function FlipCardDemo() {
  return (
    <FlipCard
      front={
        <div className="flex size-full flex-col justify-end bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 p-6 text-white">
          <p className="text-xs uppercase tracking-widest opacity-80">Hover or click</p>
          <h3 className="mt-1 text-2xl font-bold">Front side</h3>
        </div>
      }
      back={
        <div className="flex size-full flex-col justify-between p-6">
          <h3 className="text-xl font-semibold">Back side</h3>
          <p className="text-sm text-muted-foreground">
            Put pricing details, a bio or a feature breakdown here. Keyboard users can flip it with Enter.
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-500">
            Learn more <ArrowRight className="size-4" />
          </span>
        </div>
      }
    />
  );
}
