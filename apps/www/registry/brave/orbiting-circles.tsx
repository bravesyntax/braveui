import { Children, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface OrbitingCirclesProps {
  children: ReactNode;
  className?: string;
  /** Orbit radius in px. */
  radius?: number;
  /** Seconds for one orbit. */
  duration?: number;
  reverse?: boolean;
  /** Size of each orbiting item in px. */
  iconSize?: number;
  /** Draw the orbit path. */
  path?: boolean;
}

export function OrbitingCircles({
  children,
  className,
  radius = 120,
  duration = 20,
  reverse = false,
  iconSize = 36,
  path = true,
}: OrbitingCirclesProps) {
  const items = Children.toArray(children);

  return (
    <>
      {path && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
          <circle className="stroke-foreground/10" cx="50%" cy="50%" r={radius} fill="none" strokeWidth={1} />
        </svg>
      )}
      {items.map((child, i) => (
        <div
          key={i}
          className={cn(
            "absolute left-1/2 top-1/2 flex animate-orbit items-center justify-center rounded-full motion-reduce:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
            className,
          )}
          style={
            {
              "--radius": `${radius}px`,
              "--start": `${(360 / items.length) * i}deg`,
              width: iconSize,
              height: iconSize,
              marginLeft: -iconSize / 2,
              marginTop: -iconSize / 2,
              animationDuration: `${duration}s`,
            } as CSSProperties
          }
        >
          {child}
        </div>
      ))}
    </>
  );
}
