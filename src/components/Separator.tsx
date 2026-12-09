import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface SeparatorProps {
  /** Optional text shown in the middle of the rule, e.g. "or". */
  children?: ReactNode;
  /** Accessible name when no text is shown. */
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

/** A visual break between sections, optionally labelled. */
export function Separator({
  children,
  label,
  orientation = 'horizontal',
  className,
}: SeparatorProps) {
  if (children) {
    return (
      <div
        role="separator"
        aria-orientation={orientation}
        className={cn('braveui-separator', 'braveui-separator--labelled', className)}
      >
        <span className="braveui-separator__rule" aria-hidden="true" />
        <span className="braveui-separator__label">{children}</span>
        <span className="braveui-separator__rule" aria-hidden="true" />
      </div>
    );
  }

  return (
    <hr
      aria-label={label}
      aria-orientation={orientation}
      className={cn('braveui-separator', `braveui-separator--${orientation}`, className)}
    />
  );
}
