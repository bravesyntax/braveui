import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Scroll vertically instead of horizontally. */
  vertical?: boolean;
  /** Scroll in the opposite direction. */
  reverse?: boolean;
  /** Pause while hovered. */
  pauseOnHover?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  /** Gap between items, any CSS length. */
  gap?: string;
  /** How many copies of the children to render. Increase for short content. */
  repeat?: number;
  /** Fade the edges out. */
  fade?: boolean;
}

export function Marquee({
  vertical = false,
  reverse = false,
  pauseOnHover = true,
  duration = 40,
  gap = "1rem",
  repeat = 4,
  fade = true,
  className,
  children,
  style,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        fade &&
          (vertical
            ? "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
            : "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"),
        className,
      )}
      style={{ "--gap": gap, "--duration": `${duration}s`, ...style } as CSSProperties}
      {...props}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            "flex shrink-0 justify-around [gap:var(--gap)]",
            vertical ? "animate-marquee-y flex-col" : "animate-marquee-x flex-row",
            reverse && "[animation-direction:reverse]",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            "motion-reduce:[animation-play-state:paused]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
