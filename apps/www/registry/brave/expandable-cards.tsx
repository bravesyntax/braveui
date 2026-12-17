"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ExpandableCard {
  title: string;
  description?: ReactNode;
  /** Any CSS background — gradient or `url(...)`. */
  background: string;
  icon?: ReactNode;
}

export interface ExpandableCardsProps {
  cards: ExpandableCard[];
  className?: string;
  defaultIndex?: number;
}

/** A row of panels — the active one expands to reveal its story. Hover, focus or click to switch. */
export function ExpandableCards({ cards, className, defaultIndex = 0 }: ExpandableCardsProps) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div role="tablist" aria-orientation="horizontal" className={cn("flex h-96 w-full gap-3", className)}>
      {cards.map((card, i) => {
        const open = i === active;
        return (
          <button
            key={card.title}
            role="tab"
            aria-selected={open}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={cn(
              "relative min-w-14 overflow-hidden rounded-3xl text-left text-white outline-none transition-[flex-grow] duration-500 motion-reduce:transition-none ease-out focus-visible:ring-2 focus-visible:ring-ring",
              open ? "grow-[5]" : "grow",
            )}
            style={{ background: card.background, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
              {card.icon && (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  {card.icon}
                </span>
              )}
              <span
                className={cn(
                  "min-w-0 transition-all motion-reduce:transition-none duration-500",
                  open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
                )}
              >
                <span className="block truncate text-lg font-semibold">{card.title}</span>
                {card.description && <span className="mt-0.5 block text-sm text-white/80">{card.description}</span>}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
