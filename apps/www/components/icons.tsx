import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** Brave Syntax app icon: the green </> mark on a dark tile (from bravesyntax.com). */
export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/icon.png" alt="" aria-hidden width={512} height={512} className={cn("shrink-0", className)} />;
}

/**
 * The official "Brave </Syntax>" logo with a "UI" tag beside it.
 * Swaps between the light- and dark-background versions of the logo with the theme.
 * Size it with a height class, e.g. `h-6`.
 */
export function Wordmark({ className, label = "Brave Syntax UI" }: { className?: string; label?: string }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-2", className)} role="img" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-on-light.png" alt="" width={1200} height={177} className="block h-full w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-on-dark.png" alt="" width={1200} height={177} className="hidden h-full w-auto dark:block" />
      <span
        aria-hidden
        className="inline-flex h-[85%] items-center rounded-md bg-foreground px-1.5 font-mono text-[0.6em] font-bold leading-none tracking-wider text-background"
        style={{ fontSize: "max(10px, 0.62em)" }}
      >
        UI
      </span>
    </span>
  );
}
