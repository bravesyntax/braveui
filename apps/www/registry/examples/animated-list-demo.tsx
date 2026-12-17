import { MessageSquare, Rocket, Star, UserPlus, Wallet } from "lucide-react";
import { AnimatedList } from "@/registry/brave/animated-list";

const events = [
  { icon: Wallet, title: "Payment received", detail: "$249.00 from Acme Inc.", time: "now", color: "bg-emerald-500/15 text-emerald-500" },
  { icon: UserPlus, title: "New sign-up", detail: "maya@example.com joined", time: "2m", color: "bg-sky-500/15 text-sky-500" },
  { icon: Star, title: "New star", detail: "Your project got a new star", time: "5m", color: "bg-amber-500/15 text-amber-500" },
  { icon: Rocket, title: "Deployed", detail: "Production build #482 is live", time: "9m", color: "bg-violet-500/15 text-violet-500" },
  { icon: MessageSquare, title: "New message", detail: "Liam: shipped the dock!", time: "12m", color: "bg-pink-500/15 text-pink-500" },
];

export default function AnimatedListDemo() {
  return (
    <div className="relative h-[22rem] w-full max-w-sm overflow-hidden">
      <AnimatedList>
        {events.map((e) => (
          <div key={e.title} className="flex w-full items-center gap-3 rounded-xl border bg-card p-3 shadow-sm">
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${e.color}`}>
              <e.icon className="size-5" strokeWidth={2.25} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                {e.title} <span className="text-xs font-normal text-muted-foreground">· {e.time}</span>
              </p>
              <p className="truncate text-sm text-muted-foreground">{e.detail}</p>
            </div>
          </div>
        ))}
      </AnimatedList>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background" />
    </div>
  );
}
