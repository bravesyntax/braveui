"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface LampEffectProps {
  children?: ReactNode;
  className?: string;
  /** Colour of the light. */
  color?: string;
}

/** A glowing light bar that switches on above a headline. */
export function LampEffect({ children, className, color = "#34d399" }: LampEffectProps) {
  const reduce = useReducedMotion();
  const grow = reduce ? { initial: false as const } : { initial: { width: "8rem", opacity: 0.4 } };

  return (
    <div className={cn("relative isolate flex min-h-[30rem] w-full flex-col items-center overflow-hidden bg-zinc-950 pt-40", className)}>
      {/* light cone */}
      <motion.div
        aria-hidden
        {...grow}
        whileInView={{ width: "36rem", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        className="absolute top-24 h-56 -translate-y-1/2 blur-2xl"
        style={{ background: `conic-gradient(from 180deg at 50% 0%, transparent 140deg, ${color}55 180deg, transparent 220deg)` }}
      />
      {/* glow under the bar */}
      <motion.div
        aria-hidden
        {...(reduce ? { initial: false as const } : { initial: { width: "6rem" } })}
        whileInView={{ width: "18rem" }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        className="absolute top-24 h-24 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{ background: color }}
      />
      {/* the bar itself */}
      <motion.div
        aria-hidden
        {...grow}
        whileInView={{ width: "30rem", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        className="absolute top-24 h-0.5 max-w-[90%] rounded-full"
        style={{ background: color, boxShadow: `0 0 24px 4px ${color}` }}
      />
      <div className="relative z-10 px-6 text-center">{children}</div>
    </div>
  );
}
