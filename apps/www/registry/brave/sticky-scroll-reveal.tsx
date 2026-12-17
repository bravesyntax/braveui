"use client";

import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface StickyScrollItem {
  title: string;
  description: ReactNode;
  /** Visual shown in the sticky panel while this item is active. */
  visual: ReactNode;
}

export interface StickyScrollRevealProps {
  items: StickyScrollItem[];
  className?: string;
}

/** Text scrolls on the left while a sticky panel on the right swaps visuals to match. */
export function StickyScrollReveal({ items, className }: StickyScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(items.length - 1, Math.max(0, Math.floor(p * items.length))));
  });

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className={cn("relative grid w-full gap-10 md:grid-cols-2", className)}>
        <div>
          {items.map((item, i) => (
            <div key={item.title} className="flex min-h-[60vh] flex-col justify-center py-10">
              <h3
                className={cn(
                  "text-2xl font-bold tracking-tight transition-opacity duration-300",
                  active === i ? "opacity-100" : "opacity-30",
                )}
              >
                {item.title}
              </h3>
              <div
                className={cn(
                  "mt-3 max-w-md text-muted-foreground transition-opacity duration-300",
                  active === i ? "opacity-100" : "opacity-30",
                )}
              >
                {item.description}
              </div>
              <div className="mt-6 md:hidden">{item.visual}</div>
            </div>
          ))}
        </div>
        <div className="hidden md:block">
          <div className="sticky top-[20vh] aspect-[4/3] overflow-hidden rounded-3xl border bg-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="size-full"
              >
                {items[active]?.visual}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
