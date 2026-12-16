"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Camera, CircleCheck, Code, Home, Mail, MessageSquare, Music, Rocket, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedList } from "@/registry/brave/animated-list";
import { Dock, DockItem } from "@/registry/brave/dock";
import { Marquee } from "@/registry/brave/marquee";
import { Meteors } from "@/registry/brave/meteors";
import { NumberTicker } from "@/registry/brave/number-ticker";
import { RetroGrid } from "@/registry/brave/retro-grid";
import { ShimmerText } from "@/registry/brave/shimmer-text";
import { TiltCard } from "@/registry/brave/tilt-card";
import { TypingText } from "@/registry/brave/typing-text";
import { MagneticButton } from "@/registry/brave/magnetic-button";

function Tile({
  href,
  title,
  className,
  children,
}: {
  href: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-foreground/20",
        className,
      )}
    >
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-6">{children}</div>
      <Link
        href={href}
        className="flex items-center justify-between border-t px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        {title}
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

const chips = ["React", "Tailwind v4", "Motion", "TypeScript", "shadcn", "Next.js", "Vite", "Remix", "Astro"];
const feed = [
  { icon: Rocket, tint: "bg-violet-500/15 text-violet-500", title: "Deployed to production", time: "now" },
  { icon: Star, tint: "bg-amber-500/15 text-amber-500", title: "New star on your repo", time: "1m" },
  { icon: MessageSquare, tint: "bg-sky-500/15 text-sky-500", title: "New comment on PR", time: "3m" },
  { icon: CircleCheck, tint: "bg-emerald-500/15 text-emerald-500", title: "All checks passed", time: "6m" },
];

export function ShowcaseGrid() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
      <Tile href="/components/tilt-card" title="3D Tilt Card" className="md:col-span-2 md:row-span-2">
        <TiltCard className="w-full max-w-64">
          <div className="mb-4 aspect-[4/3] rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-violet-600" />
          <p className="font-semibold">Hover me</p>
          <p className="text-sm text-muted-foreground">Perspective, springs and glare.</p>
        </TiltCard>
      </Tile>

      <Tile href="/components/number-ticker" title="Number Ticker" className="md:col-span-2">
        <div className="text-center">
          <NumberTicker value={147} className="text-6xl font-bold tracking-tighter" />
          <p className="mt-1 text-sm text-muted-foreground">core primitives</p>
        </div>
      </Tile>

      <Tile href="/components/typing-text" title="Typing Text" className="md:col-span-2">
        <p className="text-center text-2xl font-semibold tracking-tight">
          Ship{" "}
          <TypingText text={["faster.", "bolder.", "together."]} className="text-brand" />
        </p>
      </Tile>

      <Tile href="/components/dock" title="Dock" className="md:col-span-2">
        <Dock size={36} magnification={56}>
          <DockItem label="Home"><Home /></DockItem>
          <DockItem label="Code"><Code /></DockItem>
          <DockItem label="Music"><Music /></DockItem>
          <DockItem label="Photos"><Camera /></DockItem>
          <DockItem label="Mail"><Mail /></DockItem>
        </Dock>
      </Tile>

      <Tile href="/components/animated-list" title="Animated List" className="md:col-span-2 md:row-span-2">
        <div className="h-72 w-full overflow-hidden">
          <AnimatedList delay={1500}>
            {feed.map((f) => (
              <div key={f.title} className="flex items-center gap-3 rounded-xl border bg-background p-3">
                <span className={cn("flex size-9 items-center justify-center rounded-lg", f.tint)}>
                  <f.icon className="size-[18px]" strokeWidth={2.25} />
                </span>
                <p className="flex-1 text-sm font-medium">{f.title}</p>
                <span className="text-xs text-muted-foreground">{f.time}</span>
              </div>
            ))}
          </AnimatedList>
        </div>
      </Tile>

      <Tile href="/components/retro-grid" title="Retro Grid" className="md:col-span-2">
        <RetroGrid cellSize={40} />
        <span className="relative bg-gradient-to-b from-fuchsia-500 to-cyan-400 bg-clip-text text-4xl font-bold tracking-tighter text-transparent">
          1985
        </span>
      </Tile>

      <Tile href="/components/meteors" title="Meteors" className="md:col-span-2">
        <Meteors count={14} />
        <p className="relative flex items-center gap-2 text-xl font-semibold">
          Make a wish <Sparkles className="size-5 text-amber-400" />
        </p>
      </Tile>

      <Tile href="/components/marquee" title="Marquee" className="md:col-span-3">
        <Marquee duration={25} className="w-full">
          {chips.map((c) => (
            <span key={c} className="rounded-full border bg-background px-4 py-1.5 text-sm">
              {c}
            </span>
          ))}
        </Marquee>
      </Tile>

      <Tile href="/components/magnetic-button" title="Magnetic Button · Shimmer Text" className="md:col-span-3">
        <div className="flex flex-col items-center gap-5">
          <MagneticButton>Pull me closer</MagneticButton>
          <ShimmerText className="text-sm">Generating something brave…</ShimmerText>
        </div>
      </Tile>
    </div>
  );
}
