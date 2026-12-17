"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface FocusCard {
  title: string;
  /** Image URL, or leave empty and pass `background` instead. */
  src?: string;
  /** Any CSS background, used when no image is given. */
  background?: string;
  href?: string;
}

export interface FocusCardsProps {
  cards: FocusCard[];
  className?: string;
}

/** Hovering one card blurs and dims the rest, putting it in focus. */
export function FocusCards({ cards, className }: FocusCardsProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className={cn("grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {cards.map((card, i) => {
        const Tag = card.href ? "a" : "div";
        return (
          <Tag
            key={card.title}
            {...(card.href ? { href: card.href } : {})}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className={cn(
              "group relative h-64 overflow-hidden rounded-2xl bg-muted outline-none transition-all motion-reduce:transition-none duration-300 ease-out focus-visible:ring-2 focus-visible:ring-ring",
              active !== null && active !== i && "scale-[0.98] blur-[3px] brightness-75",
            )}
            style={card.src ? undefined : { background: card.background }}
          >
            {card.src && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={card.src} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
            )}
            <div
              className={cn(
                "absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-5 transition-opacity motion-reduce:transition-none duration-300",
                active === i ? "opacity-100" : "opacity-80",
              )}
            >
              <span className="text-lg font-semibold text-white">{card.title}</span>
            </div>
          </Tag>
        );
      })}
    </div>
  );
}
