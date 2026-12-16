"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface LetterPullUpProps {
  text: string;
  className?: string;
  /** Seconds between letters. */
  stagger?: number;
  /** Start delay in seconds. */
  delay?: number;
}

/** Letters spring up into place one after another when scrolled into view. */
export function LetterPullUp({ text, className, stagger = 0.035, delay = 0 }: LetterPullUpProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let index = 0;

  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {[...word].map((char) => {
            const i = index++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduce ? false : { y: "100%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 22, delay: delay + i * stagger }}
              >
                {char}
              </motion.span>
            );
          })}
          {w < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
