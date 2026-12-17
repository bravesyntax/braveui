import { Bell, Calendar, FileText, Globe, Keyboard } from "lucide-react";
import { BentoCard, BentoGrid } from "@/registry/brave/bento-grid";
import { DotPattern } from "@/registry/brave/dot-pattern";
import { GridPattern } from "@/registry/brave/grid-pattern";

const features = [
  { icon: FileText, name: "Save your files", description: "We automatically save your files as you type.", className: "md:col-span-2", background: <GridPattern squares={[[2, 1], [5, 2], [8, 1]]} /> },
  { icon: Keyboard, name: "Shortcuts", description: "Every action is one keystroke away.", className: "md:col-span-1", background: <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent" /> },
  { icon: Globe, name: "Multilingual", description: "Supports 100+ languages and beyond.", className: "md:col-span-1", background: <DotPattern /> },
  { icon: Calendar, name: "Calendar", description: "Use the calendar to filter your files by date.", className: "md:col-span-1", background: <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-transparent" /> },
  { icon: Bell, name: "Notifications", description: "Get notified when something happens.", className: "md:col-span-1", background: <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent" /> },
];

export default function BentoGridDemo() {
  return (
    <BentoGrid className="max-w-4xl auto-rows-[15rem]">
      {features.map((f) => (
        <BentoCard key={f.name} {...f} href="#" />
      ))}
    </BentoGrid>
  );
}
