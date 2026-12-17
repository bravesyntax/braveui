"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface MorphingTextProps {
  words: string[];
  className?: string;
  /** Milliseconds each word stays. */
  interval?: number;
}

/** Words melt into each other with a blur cross-fade. */
export function MorphingText({ words, className, interval = 2200 }: MorphingTextProps) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval, reduce]);

  return (
    <span className={cn("relative inline-grid", className)}>
      <span className="sr-only">{words[i]}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          aria-hidden
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={{ opacity: 0, filter: "blur(12px)", scale: 0.96 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
