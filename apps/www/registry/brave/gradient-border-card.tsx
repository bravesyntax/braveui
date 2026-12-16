import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface GradientBorderCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Colours of the rotating border gradient. */
  colors?: string[];
  /** Seconds per rotation. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
}

/** A card with a conic-gradient border that slowly rotates around it. */
export function GradientBorderCard({
  colors = ["#34d399", "#22d3ee", "#a78bfa", "#f472b6", "#34d399"],
  duration = 6,
  borderWidth = 1.5,
  className,
  children,
  style,
  ...props
}: GradientBorderCardProps) {
  return (
    <div
      className={cn("relative isolate overflow-hidden rounded-2xl", className)}
      style={{ padding: borderWidth, ...style }}
      {...props}
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] animate-spin-border motion-reduce:animate-none"
        style={
          {
            background: `conic-gradient(from 0deg, ${colors.join(", ")})`,
            animationDuration: `${duration}s`,
            translate: "-50% -50%",
          } as CSSProperties
        }
      />
      <div className="relative h-full rounded-[calc(1rem-1.5px)] bg-card p-6 text-card-foreground">{children}</div>
    </div>
  );
}
