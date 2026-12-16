"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

export interface AnimatedAccordionProps {
  items: AccordionItem[];
  className?: string;
  /** Allow several panels to be open at once. */
  multiple?: boolean;
  defaultOpen?: number[];
}

/** An accessible accordion with smooth height animation and a rotating plus icon. */
export function AnimatedAccordion({ items, className, multiple = false, defaultOpen = [0] }: AnimatedAccordionProps) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const uid = useId();
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("w-full divide-y rounded-2xl border bg-card", className)}>
        {items.map((item, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={item.title}>
              <h3>
                <button
                  id={`${uid}-h${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-p${i}`}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium outline-none focus-visible:bg-accent"
                >
                  {item.title}
                  <span
                    aria-hidden
                    className={cn(
                      "relative size-4 shrink-0 transition-transform duration-300",
                      isOpen && "rotate-45",
                      "before:absolute before:left-1/2 before:top-0 before:h-full before:w-0.5 before:-translate-x-1/2 before:rounded before:bg-current",
                      "after:absolute after:left-0 after:top-1/2 after:h-0.5 after:w-full after:-translate-y-1/2 after:rounded after:bg-current",
                    )}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`${uid}-p${i}`}
                    role="region"
                    aria-labelledby={`${uid}-h${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.content}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
