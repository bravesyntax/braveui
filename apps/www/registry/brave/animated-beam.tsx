"use client";

import { useEffect, useId, useState, type RefObject } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedBeamProps {
  /** Positioned container both nodes live in. */
  containerRef: RefObject<HTMLElement | null>;
  fromRef: RefObject<HTMLElement | null>;
  toRef: RefObject<HTMLElement | null>;
  /** Bend of the curve in px. Negative bends upwards. */
  curvature?: number;
  /** Seconds for one pulse to travel the path. */
  duration?: number;
  delay?: number;
  reverse?: boolean;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
}

/** An SVG path connecting two elements with a light pulse travelling along it. */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  duration = 3,
  delay = 0,
  reverse = false,
  colorFrom = "#34d399",
  colorTo = "#22d3ee",
  className,
}: AnimatedBeamProps) {
  const id = useId().replace(/:/g, "");
  const [path, setPath] = useState("");
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const measure = () => {
      const c = containerRef.current?.getBoundingClientRect();
      const a = fromRef.current?.getBoundingClientRect();
      const b = toRef.current?.getBoundingClientRect();
      if (!c || !a || !b) return;
      const sx = a.left - c.left + a.width / 2;
      const sy = a.top - c.top + a.height / 2;
      const ex = b.left - c.left + b.width / 2;
      const ey = b.top - c.top + b.height / 2;
      setBox({ w: c.width, h: c.height });
      setPath(`M ${sx},${sy} Q ${(sx + ex) / 2},${(sy + ey) / 2 - curvature} ${ex},${ey}`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [containerRef, fromRef, toRef, curvature]);

  const [x1, x2] = reverse ? ["110%", "-10%"] : ["-10%", "110%"];

  // SVG <animate> ignores CSS media queries, so honour "reduce motion" here.
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <svg
      aria-hidden
      width={box.w}
      height={box.h}
      viewBox={`0 0 ${box.w} ${box.h}`}
      className={cn("pointer-events-none absolute left-0 top-0", className)}
      fill="none"
    >
      <path d={path} className="stroke-foreground/15" strokeWidth={2} strokeLinecap="round" />
      <path d={path} stroke={`url(#${id})`} strokeWidth={2} strokeLinecap="round" />
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={box.w} y2="0">
          <stop stopColor={colorFrom} stopOpacity="0" />
          <stop offset="0.45" stopColor={colorFrom} />
          <stop offset="0.55" stopColor={colorTo} />
          <stop offset="1" stopColor={colorTo} stopOpacity="0" />
          {!still && (
            <>
              <animate attributeName="x1" values={`${x1};${x2}`} dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" />
              <animate
                attributeName="x2"
                values={reverse ? `130%;10%` : `10%;130%`}
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
              />
            </>
          )}
        </linearGradient>
      </defs>
    </svg>
  );
}
