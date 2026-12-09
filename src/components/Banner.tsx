'use client';

import { useState, type ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface BannerProps {
  children: ReactNode;
  /** Accessible name for the region. */
  label?: string;
  /** Show a dismiss button. Defaults to `true`. */
  dismissible?: boolean;
  /** Accessible label for the dismiss button. */
  dismissLabel?: string;
  onDismiss?: () => void;
  className?: string;
}

/** An announcement bar above the layout that readers can dismiss. */
export function Banner({
  children,
  label = 'Announcement',
  dismissible = true,
  dismissLabel = 'Dismiss',
  onDismiss,
  className,
}: BannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div role="region" aria-label={label} className={cn('braveui-banner', className)}>
      <div className="braveui-banner__content">{children}</div>
      {dismissible ? (
        <button
          type="button"
          className="braveui-banner__dismiss"
          aria-label={dismissLabel}
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </div>
  );
}
