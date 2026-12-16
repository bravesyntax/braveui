import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface CollapsibleProps {
  /** The always-visible row; becomes the native `<summary>`. */
  summary: ReactNode;
  children: ReactNode;
  /** Render open on first paint. */
  defaultOpen?: boolean;
  className?: string;
}

/**
 * Disclosure built on native `<details>` — it works before hydration and
 * without JavaScript, and announces its state from the platform.
 */
export function Collapsible({
  summary,
  children,
  defaultOpen = false,
  className,
}: CollapsibleProps) {
  return (
    <details
      className={cn('braveui-collapsible', className)}
      {...(defaultOpen ? { open: true } : null)}
    >
      <summary className="braveui-collapsible__summary">{summary}</summary>
      <div className="braveui-collapsible__content">{children}</div>
    </details>
  );
}
