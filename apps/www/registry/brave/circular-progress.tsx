"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface CircularProgressProps {
  /** Value from 0 to `max`. */
  value: number;
  max?: number;
  /** Diameter in px. */
  size?: number;
  /** Stroke width in px. */
  strokeWidth?: number;
  className?: string;
  /** Accessible label. */
  label?: string;
  /** Gradient colours of the progress arc. */
  colors?: [string, string];
}

/** A ring that animates to its value when it scrolls into view. Great for scores and stats. */
export function CircularProgress({
  value,
  max = 100,
  size = 140,
  strokeWidth = 10,
  className,
  label = "Progress",
  colors = ["#34d399", "#22d3ee"],
}: CircularProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  const id = `cp-${label.replace(/\W/g, "")}`;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, Math.max(0, shown / max));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: setShown });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id}>
            <stop stopColor={colors[0]} />
            <stop offset="1" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={strokeWidth} className="stroke-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <span className="absolute text-2xl font-bold tabular-nums tracking-tight">{Math.round(shown)}</span>
    </div>
  );
}
