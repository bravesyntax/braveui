import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export type CalloutVariant = 'note' | 'tip' | 'warning' | 'danger';

export interface CalloutProps {
  variant?: CalloutVariant;
  title?: ReactNode;
  children: ReactNode;
  /** Hide the default variant glyph. */
  hideIcon?: boolean;
  className?: string;
}

const DEFAULT_TITLES: Record<CalloutVariant, string> = {
  note: 'Note',
  tip: 'Tip',
  warning: 'Warning',
  danger: 'Danger',
};

const GLYPHS: Record<CalloutVariant, string> = {
  note: 'i',
  tip: '★',
  warning: '!',
  danger: '×',
};

/**
 * An aside for supplementary information. `warning` and `danger` are announced
 * assertively so screen-reader users do not miss them.
 */
export function Callout({
  variant = 'note',
  title,
  children,
  hideIcon = false,
  className,
}: CalloutProps) {
  const heading = title ?? DEFAULT_TITLES[variant];
  const assertive = variant === 'danger';

  return (
    <aside
      className={cn('braveui-callout', `braveui-callout--${variant}`, className)}
      aria-label={typeof heading === 'string' ? heading : DEFAULT_TITLES[variant]}
      role={assertive ? 'alert' : 'note'}
    >
      {hideIcon ? null : (
        <span className="braveui-callout__icon" aria-hidden="true">
          {GLYPHS[variant]}
        </span>
      )}
      <div className="braveui-callout__body">
        <p className="braveui-callout__title">{heading}</p>
        <div className="braveui-callout__content">{children}</div>
      </div>
    </aside>
  );
}
