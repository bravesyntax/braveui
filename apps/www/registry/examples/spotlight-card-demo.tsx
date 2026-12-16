import { Lock, Sparkles, Zap } from "lucide-react";
import { SpotlightCard } from "@/registry/brave/spotlight-card";

const items = [
  { icon: Zap, title: "Fast by default", body: "Zero runtime CSS-in-JS. Just Tailwind classes." },
  { icon: Lock, title: "Accessible", body: "Keyboard support and reduced-motion respected." },
  { icon: Sparkles, title: "Delightful", body: "Micro-interactions that make products feel alive." },
];

export default function SpotlightCardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      {items.map(({ icon: Icon, title, body }) => (
        <SpotlightCard key={title}>
          <Icon className="mb-3 size-5 text-emerald-500" />
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{body}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}
