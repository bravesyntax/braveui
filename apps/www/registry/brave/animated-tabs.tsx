"use client";

import { MotionConfig, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedTab {
  id: string;
  label: ReactNode;
  content?: ReactNode;
}

export interface AnimatedTabsProps {
  tabs: AnimatedTab[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (id: string) => void;
  className?: string;
  /** Accessible name for the tab list. */
  label?: string;
}

export function AnimatedTabs({
  tabs,
  defaultValue,
  value,
  onValueChange,
  className,
  label = "Tabs",
}: AnimatedTabsProps) {
  const baseId = useId();
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.id);
  const active = value ?? inner;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: string) => {
    setInner(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    refs.current[next]?.focus();
    select(tabs[next]!.id);
  };

  const activeTab = tabs.find((t) => t.id === active);

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("w-full", className)}>
        <div role="tablist" aria-label={label} className="inline-flex items-center gap-1 rounded-full border bg-muted/50 p-1">
          {tabs.map((tab, i) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`${baseId}-pill`}
                    className="absolute inset-0 rounded-full bg-background shadow-sm ring-1 ring-border"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
        {activeTab?.content !== undefined && (
          <motion.div
            key={activeTab.id}
            role="tabpanel"
            id={`${baseId}-panel-${activeTab.id}`}
            aria-labelledby={`${baseId}-tab-${activeTab.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 focus-visible:outline-none"
          >
            {activeTab.content}
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
