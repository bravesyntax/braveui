"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardStackItem {
  id: string | number;
  content: ReactNode;
}

export interface CardStackProps {
  items: CardStackItem[];
  className?: string;
  /** Milliseconds between automatic shuffles. 0 disables autoplay. */
  interval?: number;
  /** Vertical offset between cards in px. */
  offset?: number;
  /** Scale reduction per card. */
  scaleFactor?: number;
}

/** A deck of cards that cycles the front card to the back. Click the deck to advance. */
export function CardStack({ items, className, interval = 3500, offset = 12, scaleFactor = 0.06 }: CardStackProps) {
  const [cards, setCards] = useState(items);
  const reduce = useReducedMotion();
  const next = () => setCards((c) => [...c.slice(1), c[0]!]);

  useEffect(() => setCards(items), [items]);
  useEffect(() => {
    if (!interval || reduce) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [interval, reduce]);

  return (
    <div className={cn("relative h-56 w-80", className)}>
      {cards.map((card, i) => (
        <motion.div
          key={card.id}
          onClick={i === 0 ? next : undefined}
          className={cn(
            "absolute inset-0 flex flex-col rounded-2xl border bg-card p-5 text-card-foreground shadow-xl",
            i === 0 && "cursor-pointer",
          )}
          style={{ transformOrigin: "top center" }}
          animate={{ top: i * -offset, scale: 1 - i * scaleFactor, zIndex: cards.length - i, opacity: i > 3 ? 0 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          aria-hidden={i !== 0}
        >
          {card.content}
        </motion.div>
      ))}
    </div>
  );
}
