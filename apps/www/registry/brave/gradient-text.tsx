import type { CSSProperties, ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface GradientTextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Colours of the gradient, in order. The first colour is repeated at the end for a seamless loop. */
  colors?: string[];
  /** Seconds for one full loop. Set to 0 to disable the animation. */
  duration?: number;
}

export function GradientText({
  as: Tag = "span",
  colors = ["#22c55e", "#06b6d4", "#8b5cf6", "#f43f5e"],
  duration = 6,
  className,
  style,
  ...props
}: GradientTextProps) {
  const stops = [...colors, colors[0]].join(", ");
  return (
    <Tag
      className={cn(
        "inline-block bg-clip-text text-transparent [background-size:300%_100%]",
        duration > 0 && "animate-gradient-x motion-reduce:animate-none",
        className,
      )}
      style={
        {
          backgroundImage: `linear-gradient(90deg, ${stops})`,
          animationDuration: `${duration}s`,
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
