"use client";

import { useRef } from "react";
import { Code, FileCode2, Paintbrush, Terminal } from "lucide-react";
import { Logo } from "@/components/icons";
import { AnimatedBeam } from "@/registry/brave/animated-beam";

function Node({ ref, label, children }: { ref: React.Ref<HTMLDivElement>; label: string; children: React.ReactNode }) {
  return (
    <div className="z-10 flex flex-col items-center gap-2">
      <div ref={ref} className="flex size-11 items-center justify-center rounded-2xl sm:size-14 border bg-background shadow-sm">
        {children}
      </div>
      <span className="text-[10px] text-muted-foreground sm:text-xs">{label}</span>
    </div>
  );
}

/** Registry → CLI → your codebase, visualised with animated beams. */
export function BeamDiagram() {
  const box = useRef<HTMLDivElement>(null);
  const registry = useRef<HTMLDivElement>(null);
  const cli = useRef<HTMLDivElement>(null);
  const tsx = useRef<HTMLDivElement>(null);
  const css = useRef<HTMLDivElement>(null);
  const deps = useRef<HTMLDivElement>(null);

  return (
    <div ref={box} className="relative flex h-72 w-full items-center justify-between rounded-2xl border bg-card px-3 sm:h-80 sm:px-12">
      <Node ref={registry} label="Registry">
        <Logo className="size-10 rounded-xl" />
      </Node>
      <Node ref={cli} label="shadcn CLI">
        <Terminal className="size-6" />
      </Node>
      <div className="flex flex-col gap-4 sm:gap-6">
        <Node ref={tsx} label="component.tsx"><FileCode2 className="size-6" /></Node>
        <Node ref={css} label="globals.css"><Paintbrush className="size-6" /></Node>
        <Node ref={deps} label="dependencies"><Code className="size-6" /></Node>
      </div>
      <AnimatedBeam containerRef={box} fromRef={registry} toRef={cli} duration={2.5} />
      <AnimatedBeam containerRef={box} fromRef={cli} toRef={tsx} curvature={50} delay={0.4} />
      <AnimatedBeam containerRef={box} fromRef={cli} toRef={css} delay={0.8} />
      <AnimatedBeam containerRef={box} fromRef={cli} toRef={deps} curvature={-50} delay={1.2} />
    </div>
  );
}
