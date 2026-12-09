'use client';

import { useId, useState, type ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  /** Accessible name for the group, e.g. "Frequently asked questions". */
  label: string;
  /** `single` keeps at most one panel open, `multiple` allows any number. */
  type?: 'single' | 'multiple';
  /** Controlled set of open panel ids. */
  value?: readonly string[];
  /** Uncontrolled initial set of open panel ids. */
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  /** Heading element wrapping each trigger. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/**
 * WAI-ARIA disclosure accordion: each trigger is a button inside a heading and
 * each panel is a labelled region, so screen readers announce open state.
 */
export function Accordion({
  items,
  label,
  type = 'single',
  value,
  defaultValue,
  onValueChange,
  headingLevel = 3,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [internal, setInternal] = useState<readonly string[]>(defaultValue ?? []);
  const open = value ?? internal;
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

  const toggle = (id: string) => {
    const isOpen = open.includes(id);
    const next =
      type === 'single'
        ? isOpen
          ? []
          : [id]
        : isOpen
          ? open.filter((item) => item !== id)
          : [...open, id];
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('braveui-accordion', `braveui-accordion--${type}`, className)}
    >
      {items.map((item) => {
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        const isOpen = open.includes(item.id);

        return (
          <div key={item.id} className="braveui-accordion__item">
            <Heading className="braveui-accordion__heading">
              <button
                type="button"
                id={triggerId}
                className="braveui-accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                <span className="braveui-accordion__title">{item.title}</span>
                <span className="braveui-accordion__chevron" aria-hidden="true">
                  ▾
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="braveui-accordion__panel"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
