"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Children, useEffect, useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedListProps {
  children: ReactNode;
  className?: string;
  /** Milliseconds between new items. */
  delay?: number;
  /** Start over once every item has been shown. */
  loop?: boolean;
}

/** Reveals its children one by one, newest on top — like incoming notifications. */
export function AnimatedList({ children, className, delay = 1200, loop = true }: AnimatedListProps) {
  const items = useMemo(() => Children.toArray(children), [children]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      if (count < items.length) setCount(count + 1);
      else if (loop) setCount(0);
    }, count < items.length ? delay : delay * 3);
    return () => clearTimeout(id);
  }, [count, items.length, delay, loop]);

  const visible = items.slice(0, count).reverse();

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("flex flex-col items-center gap-3", className)} role="log" aria-live="polite">
        <AnimatePresence initial={false}>
          {visible.map((item) => (
            <motion.div
              key={(item as { key?: string }).key}
              layout
              initial={{ opacity: 0, scale: 0.9, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="w-full"
            >
              {item}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
