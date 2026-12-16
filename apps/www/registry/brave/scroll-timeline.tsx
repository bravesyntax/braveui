"use client";

import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TimelineEntry {
  title: string;
  /** Small label above the title, e.g. a date or version. */
  label?: string;
  content: ReactNode;
}

export interface ScrollTimelineProps {
  entries: TimelineEntry[];
  className?: string;
}

/** A vertical timeline whose line fills in as you scroll. */
export function ScrollTimeline({ entries, className }: ScrollTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className={cn("relative mx-auto w-full max-w-3xl", className)}>
        <div aria-hidden className="absolute bottom-0 left-[11px] top-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2">
          <motion.div
            style={{ scaleY }}
            className="size-full origin-top bg-gradient-to-b from-emerald-400 via-cyan-400 to-violet-500"
          />
        </div>
        <ol className="space-y-14">
          {entries.map((entry, i) => (
            <li
              key={entry.title}
              className={cn(
                "relative pl-10 md:w-1/2 md:pl-0",
                i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-1 flex size-6 items-center justify-center rounded-full border-2 border-background bg-emerald-400 ring-4 ring-emerald-400/20",
                  i % 2 === 0 ? "md:-right-3 md:left-auto" : "md:-left-3",
                )}
              />
              {entry.label && <p className="font-mono text-xs text-muted-foreground">{entry.label}</p>}
              <h3 className="mt-1 text-xl font-semibold tracking-tight">{entry.title}</h3>
              <div className="mt-2 text-muted-foreground">{entry.content}</div>
            </li>
          ))}
        </ol>
      </div>
    </MotionConfig>
  );
}
