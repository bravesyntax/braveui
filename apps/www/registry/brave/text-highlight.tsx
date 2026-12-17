"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TextHighlightProps {
  children: ReactNode;
  className?: string;
  /** Marker colour. */
  color?: string;
  /** "highlight" fills behind the text, "underline" draws a thick line below it. */
  variant?: "highlight" | "underline";
  delay?: number;
}

/** A marker stroke that sweeps across a phrase when it scrolls into view. */
export function TextHighlight({
  children,
  className,
  color = "color-mix(in oklab, #34d399 45%, transparent)",
  variant = "highlight",
  delay = 0.2,
}: TextHighlightProps) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-block px-1", className)}>
      <motion.span
        aria-hidden
        className={cn(
          "absolute left-0 -z-10 rounded-sm",
          variant === "highlight" ? "inset-y-[0.12em] -rotate-1" : "bottom-[0.05em] h-[0.22em]",
        )}
        style={{ background: color, transformOrigin: "left" }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1], delay }}
      >
        <span className="invisible">{children}</span>
      </motion.span>
      <span className="relative">{children}</span>
    </span>
  );
}
