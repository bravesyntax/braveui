import type { ElementType, ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface Crumb {
  label: ReactNode;
  /** Omit on the last crumb: the current page does not link to itself. */
  href?: string;
}

export interface BreadcrumbProps {
  items: readonly Crumb[];
  /** Accessible name for the trail. */
  label?: string;
  /**
   * Component used for crumb links, e.g. a framework's router link. Receives
   * `href`, `className` and `children`. Defaults to a plain anchor.
   */
  linkComponent?: ElementType;
  className?: string;
}

/** A nested-page trail; the final crumb carries `aria-current="page"`. */
export function Breadcrumb({
  items,
  label = 'Breadcrumb',
  linkComponent,
  className,
}: BreadcrumbProps) {
  if (items.length === 0) return null;

  const LinkComponent = linkComponent ?? 'a';

  return (
    <nav aria-label={label} className={cn('braveui-breadcrumb', className)}>
      <ol className="braveui-breadcrumb__list">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={index} className="braveui-breadcrumb__item">
              {item.href && !last ? (
                <LinkComponent
                  href={item.href}
                  className="braveui-breadcrumb__link"
                >
                  {item.label}
                </LinkComponent>
              ) : (
                <span
                  className="braveui-breadcrumb__current"
                  aria-current={last ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
              {last ? null : (
                <span className="braveui-breadcrumb__sep" aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
