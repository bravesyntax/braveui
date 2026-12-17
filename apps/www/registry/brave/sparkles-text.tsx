"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SparklesTextProps {
  children: ReactNode;
  className?: string;
  /** Number of sparkles visible at once. */
  count?: number;
  colors?: [string, string];
}

interface Sparkle {
  id: number;
  x: string;
  y: string;
  size: number;
  delay: number;
  color: string;
}

let uid = 0;
const make = (colors: [string, string]): Sparkle => ({
  id: uid++,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 10 + 8,
  delay: Math.random() * 1.5,
  color: colors[Math.random() > 0.5 ? 0 : 1],
});

export function SparklesText({ children, className, count = 8, colors = ["#34d399", "#fde047"] }: SparklesTextProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSparkles(Array.from({ length: count }, () => make(colors)));
    const id = setInterval(() => {
      setSparkles((s) => s.map((sp) => (Math.random() > 0.7 ? make(colors) : sp)));
    }, 900);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <span className={cn("relative inline-block", className)}>
      {sparkles.map((s) => (
        <svg
          key={s.id}
          aria-hidden
          viewBox="0 0 24 24"
          className="pointer-events-none absolute z-10 animate-sparkle"
          style={
            {
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              translate: "-50% -50%",
            } as CSSProperties
          }
        >
          <path
            fill={s.color}
            d="M12 0c.6 5.4 2.6 8 8 8.9v.2c-5.4.9-7.4 3.5-8 8.9h-.1c-.6-5.4-2.6-8-8-8.9v-.2c5.4-.9 7.4-3.5 8-8.9h.1Z"
          />
        </svg>
      ))}
      <span className="relative">{children}</span>
    </span>
  );
}
