import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface RainbowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render as a link. */
  href?: string;
}

/** A solid button with an animated rainbow border and a soft glow underneath. */
export function RainbowButton({ className, children, href, ...props }: RainbowButtonProps) {
  const Comp = (href ? "a" : "button") as "button";
  return (
    <Comp
      {...(href ? { href } : { type: "button" as const })}
      className={cn(
        "group relative inline-flex h-11 animate-rainbow cursor-pointer motion-reduce:animate-none items-center justify-center gap-2 rounded-xl px-7 text-sm font-medium text-background",
        "border-2 border-transparent [background-clip:padding-box,border-box,border-box] [background-origin:border-box] [background-size:200%]",
        "[background-image:linear-gradient(var(--foreground),var(--foreground)),linear-gradient(var(--foreground)_50%,transparent_80%),linear-gradient(90deg,#34d399,#22d3ee,#a78bfa,#f472b6,#fbbf24,#34d399)]",
        "before:absolute before:bottom-[-20%] before:left-1/2 before:z-[-1] before:h-1/5 before:w-3/5 before:-translate-x-1/2 before:animate-rainbow motion-reduce:before:animate-none before:[background-size:200%] before:[background-image:linear-gradient(90deg,#34d399,#22d3ee,#a78bfa,#f472b6,#fbbf24,#34d399)] before:blur-[14px] before:content-['']",
        "transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
