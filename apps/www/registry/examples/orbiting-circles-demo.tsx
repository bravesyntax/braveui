import { Boxes, Cloud, Code, Cpu, Database, Palette, Webhook } from "lucide-react";
import { OrbitingCircles } from "@/registry/brave/orbiting-circles";

const icon = "size-full rounded-full border bg-background p-2 shadow-sm";

export default function OrbitingCirclesDemo() {
  return (
    <div className="relative flex h-[22rem] w-full items-center justify-center overflow-hidden">
      <span className="text-3xl font-semibold tracking-tight">Integrations</span>
      <OrbitingCircles radius={90} duration={18} iconSize={36}>
        <Database className={icon} />
        <Cloud className={icon} />
        <Code className={icon} />
      </OrbitingCircles>
      <OrbitingCircles radius={160} duration={28} iconSize={44} reverse>
        <Cpu className={icon} />
        <Boxes className={icon} />
        <Webhook className={icon} />
        <Palette className={icon} />
      </OrbitingCircles>
    </div>
  );
}
