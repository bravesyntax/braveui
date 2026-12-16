"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type TerminalLine =
  | { type: "command"; text: string }
  | { type: "output"; text: string; tone?: "default" | "success" | "muted" | "error" };

export interface AnimatedTerminalProps {
  lines: TerminalLine[];
  title?: string;
  className?: string;
  /** Milliseconds per typed character of a command. */
  typeSpeed?: number;
  /** Pause between lines, in ms. */
  lineDelay?: number;
  /** Start again after the last line. */
  loop?: boolean;
}

const tones = {
  default: "text-zinc-300",
  success: "text-emerald-400",
  muted: "text-zinc-500",
  error: "text-red-400",
} as const;

export function AnimatedTerminal({
  lines,
  title = "bash",
  className,
  typeSpeed = 40,
  lineDelay = 450,
  loop = false,
}: AnimatedTerminalProps) {
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setStarted(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(lines.length);
      return;
    }
    if (shown >= lines.length) {
      if (!loop) return;
      const t = setTimeout(() => {
        setShown(0);
        setTyped("");
      }, 2500);
      return () => clearTimeout(t);
    }
    const line = lines[shown]!;
    if (line.type === "command" && typed.length < line.text.length) {
      const t = setTimeout(() => setTyped(line.text.slice(0, typed.length + 1)), typeSpeed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setShown((s) => s + 1);
      setTyped("");
    }, lineDelay);
    return () => clearTimeout(t);
  }, [started, shown, typed, lines, typeSpeed, lineDelay, loop]);

  const current = lines[shown];

  return (
    <div
      ref={ref}
      className={cn(
        "w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-[13px] leading-relaxed text-zinc-200 shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-zinc-500">{title}</span>
      </div>
      <div className="min-h-40 space-y-1 p-4" aria-live="polite">
        {lines.slice(0, shown).map((line, i) => (
          <Line key={i} line={line} />
        ))}
        {current?.type === "command" && (
          <div>
            <span className="text-emerald-400">❯ </span>
            {typed}
            <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-caret bg-zinc-300" />
          </div>
        )}
      </div>
    </div>
  );
}

function Line({ line }: { line: TerminalLine }) {
  if (line.type === "command") {
    return (
      <div>
        <span className="text-emerald-400">❯ </span>
        {line.text}
      </div>
    );
  }
  return <div className={tones[line.tone ?? "default"]}>{line.text}</div>;
}
