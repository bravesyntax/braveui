"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  className?: string;
  /** Flip on hover (desktop) in addition to click / Enter. */
  flipOnHover?: boolean;
  /** Flip axis. */
  direction?: "horizontal" | "vertical";
}

export function FlipCard({ front, back, className, flipOnHover = true, direction = "horizontal" }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const rotate = direction === "horizontal" ? "rotateY(180deg)" : "rotateX(180deg)";

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={flipped ? "Show front" : "Show back"}
      onClick={() => setFlipped((f) => !f)}
      className={cn("group relative h-72 w-64 text-left [perspective:1200px] focus-visible:outline-none", className)}
    >
      <div
        className={cn(
          "relative size-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
          "rounded-2xl group-focus-visible:ring-2 group-focus-visible:ring-ring",
        )}
        style={{ transform: flipped ? rotate : undefined }}
        data-hover={flipOnHover || undefined}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-lg [backface-visibility:hidden]">
          {front}
        </div>
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-lg [backface-visibility:hidden]"
          style={{ transform: rotate }}
        >
          {back}
        </div>
      </div>
      {flipOnHover && (
        <style>{`@media (hover:hover){.group:hover>[data-hover]{transform:${rotate}}}`}</style>
      )}
    </button>
  );
}
