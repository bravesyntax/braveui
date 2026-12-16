import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AuroraBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Fade the aurora out towards the bottom-left corner. */
  showRadialGradient?: boolean;
  /** Comma separated list of CSS colours used for the aurora bands. */
  colors?: string[];
}

const defaultColors = ["#22c55e", "#14b8a6", "#3b82f6", "#a855f7", "#10b981"];

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  colors = defaultColors,
  style,
  ...props
}: AuroraBackgroundProps) {
  const bands = colors.map((c, i) => `${c} ${10 + i * 15}%`).join(", ");

  return (
    <div
      className={cn(
        "relative flex min-h-[28rem] w-full flex-col items-center justify-center overflow-hidden bg-background text-foreground",
        className,
      )}
      style={style}
      {...props}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={cn(
            "absolute -inset-[10px] opacity-50 blur-[12px] will-change-transform dark:opacity-70",
            "animate-aurora motion-reduce:animate-none [background-size:300%,200%] [background-position:50%_50%,50%_50%]",
            "after:absolute after:inset-0 after:animate-aurora motion-reduce:after:animate-none after:mix-blend-difference after:[background-image:inherit] after:[background-size:200%,100%] after:content-['']",
            showRadialGradient &&
              "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]",
          )}
          style={{
            backgroundImage: `repeating-linear-gradient(100deg, var(--background) 0%, var(--background) 7%, transparent 10%, transparent 12%, var(--background) 16%), repeating-linear-gradient(100deg, ${bands})`,
          }}
        />
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
