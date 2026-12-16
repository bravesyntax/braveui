"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

export interface BlurRevealTextProps {
  text: string;
  className?: string;
  as?: ElementType;
  /** Split into words or individual characters. */
  by?: "word" | "char";
  /** Delay between each segment in seconds. */
  stagger?: number;
  /** Animate only once when scrolled into view. */
  once?: boolean;
}

export function BlurRevealText({
  text,
  className,
  as: Tag = "p",
  by = "word",
  stagger = 0.06,
  once = true,
}: BlurRevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const reduce = useReducedMotion();
  const segments = by === "word" ? text.split(/(\s+)/) : Array.from(text);

  return (
    <Tag ref={ref} className={cn("leading-snug", className)} aria-label={text}>
      {segments.map((seg, i) =>
        /^\s+$/.test(seg) ? (
          <span key={i} aria-hidden>
            {seg}
          </span>
        ) : (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block whitespace-pre"
            initial={reduce ? false : { opacity: 0, filter: "blur(10px)", y: 8 }}
            animate={inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : undefined}
            transition={{ duration: 0.5, delay: i * stagger, ease: [0.2, 0.65, 0.3, 0.9] }}
          >
            {seg}
          </motion.span>
        ),
      )}
    </Tag>
  );
}
