import type { ComponentType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("grid w-full auto-rows-[20rem] grid-cols-1 gap-4 md:grid-cols-3", className)}
      {...props}
    />
  );
}

export interface BentoCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  description: string;
  /** Visual shown in the top of the card (an image, a pattern, a mini demo…). */
  background?: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  href?: string;
  cta?: string;
}

export function BentoCard({
  name,
  description,
  background,
  icon: Icon,
  href,
  cta = "Learn more",
  className,
  ...props
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-end overflow-hidden rounded-2xl border bg-card text-card-foreground",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] dark:shadow-none",
        "transition-colors motion-reduce:transition-none hover:border-foreground/20",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent_85%)]">
        {background}
      </div>
      <div className="relative z-10 flex flex-col gap-1 p-6 transition-transform motion-reduce:transition-none duration-300 group-hover:-translate-y-8">
        {Icon && (
          <Icon className="mb-2 size-10 origin-left text-foreground/80 transition-transform motion-reduce:transition-none duration-300 group-hover:scale-75" />
        )}
        <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      {href && (
        <a
          href={href}
          className="absolute bottom-0 left-0 z-10 inline-flex translate-y-6 items-center gap-1.5 p-6 text-sm font-medium text-foreground opacity-0 transition-all motion-reduce:transition-none duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          {cta}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      )}
      <div className="pointer-events-none absolute inset-0 transition-colors motion-reduce:transition-none duration-300 group-hover:bg-foreground/[0.02]" />
    </div>
  );
}
