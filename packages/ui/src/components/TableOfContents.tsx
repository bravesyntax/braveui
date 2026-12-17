import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface TocItem {
  id: string;
  title: ReactNode;
  /** Nesting depth for indentation. Defaults to 1. */
  depth?: number;
}

export interface TableOfContentsProps {
  items: readonly TocItem[];
  /** Accessible name for the nav, e.g. "On this page". */
  label?: string;
  /** Id of the heading currently in view. */
  activeId?: string;
  className?: string;
}

/**
 * An inline table of contents. The parent tracks the active heading (for
 * example with IntersectionObserver) and passes it as `activeId`; this
 * component stays server-renderable.
 */
export function TableOfContents({
  items,
  label = 'On this page',
  activeId,
  className,
}: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={label} className={cn('braveui-toc', className)}>
      <p className="braveui-toc__label" aria-hidden="true">
        {label}
      </p>
      <ul className="braveui-toc__list">
        {items.map((item) => {
          const depth = item.depth ?? 1;
          const active = item.id === activeId;
          return (
            <li key={item.id} className="braveui-toc__item">
              <a
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'braveui-toc__link',
                  `braveui-toc__link--depth-${Math.min(Math.max(depth, 1), 3)}`,
                  active && 'braveui-toc__link--active',
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
