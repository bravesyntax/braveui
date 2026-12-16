import { Telescope } from "lucide-react";
import { Meteors } from "@/registry/brave/meteors";

export default function MeteorsDemo() {
  return (
    <div className="relative flex min-h-[22rem] w-full items-center justify-center overflow-hidden rounded-xl">
      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border bg-card p-8 shadow-xl">
        <Meteors count={18} />
        <div className="relative">
          <div className="mb-4 inline-flex size-10 items-center justify-center rounded-full border bg-background/60">
            <Telescope className="size-5" />
          </div>
          <h3 className="text-xl font-semibold">Meteor shower tonight</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Drop meteors into any card to make it feel like the night sky. Purely CSS, zero layout cost.
          </p>
        </div>
      </div>
    </div>
  );
}
