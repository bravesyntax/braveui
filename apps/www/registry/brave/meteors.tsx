"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface MeteorsProps {
  /** Number of meteors. */
  count?: number;
  /** Rotation of the meteor trail in degrees. */
  angle?: number;
  className?: string;
}

interface Meteor {
  left: string;
  delay: string;
  duration: string;
}

export function Meteors({ count = 20, angle = 215, className }: MeteorsProps) {
  // Generated after mount so server and client markup match.
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    setMeteors(
      Array.from({ length: count }, () => ({
        left: `${Math.floor(Math.random() * 120) - 10}%`,
        delay: `${(Math.random() * 6).toFixed(2)}s`,
        duration: `${(Math.random() * 6 + 3).toFixed(2)}s`,
      })),
    );
  }, [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((m, i) => (
        <span
          key={i}
          className={cn(
            "absolute top-0 size-0.5 animate-meteor rounded-full motion-reduce:hidden bg-foreground/70 shadow-[0_0_0_1px_#ffffff10]",
            "before:absolute before:top-1/2 before:h-px before:w-[60px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-foreground/60 before:to-transparent before:content-['']",
            className,
          )}
          style={
            {
              "--angle": `${angle}deg`,
              left: m.left,
              animationDelay: m.delay,
              animationDuration: m.duration,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
