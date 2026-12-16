"use client";

import { useRef } from "react";
import { Cloud, Code, Database, FileText, Globe, Mail } from "lucide-react";
import { Logo } from "@/registry/examples/_logo";
import { AnimatedBeam } from "@/registry/brave/animated-beam";

function Node({ ref, children }: { ref: React.Ref<HTMLDivElement>; children: React.ReactNode }) {
  return (
    <div ref={ref} className="z-10 flex size-12 items-center justify-center rounded-full border bg-background p-3 shadow-sm">
      {children}
    </div>
  );
}

export default function AnimatedBeamDemo() {
  const box = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const d = useRef<HTMLDivElement>(null);
  const e = useRef<HTMLDivElement>(null);
  const f = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);

  return (
    <div ref={box} className="relative flex h-80 w-full max-w-lg items-center justify-between px-6">
      <div className="flex flex-col gap-8">
        <Node ref={a}><Globe className="size-5" /></Node>
        <Node ref={b}><Mail className="size-5" /></Node>
        <Node ref={c}><FileText className="size-5" /></Node>
      </div>
      <div ref={hub} className="z-10 flex size-16 items-center justify-center rounded-2xl border bg-background p-3 shadow-lg">
        <Logo />
      </div>
      <div className="flex flex-col gap-8">
        <Node ref={d}><Database className="size-5" /></Node>
        <Node ref={e}><Cloud className="size-5" /></Node>
        <Node ref={f}><Code className="size-5" /></Node>
      </div>
      <AnimatedBeam containerRef={box} fromRef={a} toRef={hub} curvature={-60} />
      <AnimatedBeam containerRef={box} fromRef={b} toRef={hub} delay={0.6} />
      <AnimatedBeam containerRef={box} fromRef={c} toRef={hub} curvature={60} delay={1.2} />
      <AnimatedBeam containerRef={box} fromRef={hub} toRef={d} curvature={-60} delay={0.3} />
      <AnimatedBeam containerRef={box} fromRef={hub} toRef={e} delay={0.9} />
      <AnimatedBeam containerRef={box} fromRef={hub} toRef={f} curvature={60} delay={1.5} />
    </div>
  );
}
