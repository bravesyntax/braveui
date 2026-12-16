"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CompareSliderProps {
  /** Content shown on the left (e.g. "before"). */
  before: ReactNode;
  /** Content shown on the right (e.g. "after"). */
  after: ReactNode;
  className?: string;
  /** Initial divider position, 0–100. */
  defaultValue?: number;
  /** Accessible label for the slider handle. */
  label?: string;
}

/** Drag (or use arrow keys) to compare two layers — screenshots, designs, themes. */
export function CompareSlider({ before, after, className, defaultValue = 50, label = "Comparison position" }: CompareSliderProps) {
  const [value, setValue] = useState(defaultValue);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setValue(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setValue((v) => Math.max(0, v - step));
    else if (e.key === "ArrowRight") setValue((v) => Math.min(100, v + step));
    else if (e.key === "Home") setValue(0);
    else if (e.key === "End") setValue(100);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      className={cn("relative aspect-video w-full touch-none select-none overflow-hidden rounded-2xl border", className)}
      onPointerDown={(e: PointerEvent) => {
        dragging.current = true;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
    >
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        {before}
      </div>
      <div className="absolute inset-y-0 w-px bg-white/90 shadow-[0_0_12px_rgb(0_0_0/0.4)]" style={{ left: `${value}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(value)}
          onKeyDown={onKey}
          className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/60 bg-black/50 text-white backdrop-blur focus-visible:outline-2 focus-visible:outline-ring"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
