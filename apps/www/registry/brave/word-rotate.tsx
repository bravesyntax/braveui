"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface WordRotateProps {
  words: string[];
  /** Time each word stays visible, in ms. */
  interval?: number;
  className?: string;
}

export function WordRotate({ words, interval = 2200, className }: WordRotateProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className={cn("inline-block", className)}
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: [0.2, 0.65, 0.3, 0.9] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
