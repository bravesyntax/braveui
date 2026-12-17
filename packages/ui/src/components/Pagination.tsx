import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface PageLink {
  href: string;
  label: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
}

export interface PaginationProps {
  previous?: PageLink;
  next?: PageLink;
  /** Accessible name for the nav, e.g. "Pagination". */
  label?: string;
  className?: string;
}

/** Previous/next links for the foot of an article. */
export function Pagination({
  previous,
  next,
  label = 'Pagination',
  className,
}: PaginationProps) {
  if (!previous && !next) return null;

  return (
    <nav aria-label={label} className={cn('braveui-pagination', className)}>
      <ul className="braveui-pagination__list">
        {previous ? (
          <li className="braveui-pagination__item braveui-pagination__item--previous">
            <a rel="prev" href={previous.href} className="braveui-pagination__link">
              <span className="braveui-pagination__dir">Previous</span>
              <span className="braveui-pagination__label">{previous.label}</span>
              {previous.description ? (
                <span className="braveui-pagination__description">
                  {previous.description}
                </span>
              ) : null}
            </a>
          </li>
        ) : null}
        {next ? (
          <li className="braveui-pagination__item braveui-pagination__item--next">
            <a rel="next" href={next.href} className="braveui-pagination__link">
              <span className="braveui-pagination__dir">Next</span>
              <span className="braveui-pagination__label">{next.label}</span>
              {next.description ? (
                <span className="braveui-pagination__description">
                  {next.description}
                </span>
              ) : null}
            </a>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}
