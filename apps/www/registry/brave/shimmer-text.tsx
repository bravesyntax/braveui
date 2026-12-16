import type { CSSProperties, ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ShimmerTextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Seconds for one sweep of the highlight. */
  duration?: number;
  /** Width of the highlight band in px. */
  spread?: number;
}

export function ShimmerText({
  as: Tag = "span",
  duration = 2.5,
  spread = 80,
  className,
  style,
  children,
  ...props
}: ShimmerTextProps) {
  return (
    <Tag
      className={cn(
        "inline-block animate-shimmer-text motion-reduce:animate-none bg-clip-text text-transparent [background-repeat:no-repeat,padding-box]",
        "[background-size:250%_100%,auto]",
        className,
      )}
      style={
        {
          "--spread": `${spread}px`,
          animationDuration: `${duration}s`,
          backgroundImage:
            "linear-gradient(90deg, transparent calc(50% - var(--spread)), var(--foreground), transparent calc(50% + var(--spread))), linear-gradient(var(--muted-foreground), var(--muted-foreground))",
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </Tag>
  );
}
