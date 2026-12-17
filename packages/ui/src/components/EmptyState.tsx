import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  /** Primary action, e.g. a button or link. */
  action?: ReactNode;
  /** Optional leading glyph above the title. */
  icon?: ReactNode;
  className?: string;
}

/** Shown when a list, search or filter has nothing to display. */
export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('braveui-empty', className)}>
      {icon ? (
        <span className="braveui-empty__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <p className="braveui-empty__title">{title}</p>
      {description ? (
        <p className="braveui-empty__description">{description}</p>
      ) : null}
      {action ? <div className="braveui-empty__action">{action}</div> : null}
    </div>
  );
}
