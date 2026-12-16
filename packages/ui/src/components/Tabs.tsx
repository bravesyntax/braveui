'use client';

import { useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cn } from '../lib/cn.js';
import { nextTabIndex, type Orientation } from '../lib/keyboard.js';

export interface TabItem {
  id: string;
  label: ReactNode;
  /** Optional leading glyph, rendered before the label. */
  icon?: ReactNode;
  disabled?: boolean;
  content: ReactNode;
}

export interface TabsProps {
  items: readonly TabItem[];
  /** Controlled selection. Pair with `onValueChange`. */
  value?: string;
  /** Uncontrolled initial selection. Defaults to the first enabled tab. */
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  orientation?: Orientation;
  /** Accessible name for the tab list. */
  label: string;
  /** Visually attach panels to the tab strip. */
  variant?: 'underline' | 'pill';
  className?: string;
}

/**
 * WAI-ARIA tabs with roving tabindex: only the selected tab is in the tab
 * order, arrows move between tabs, Home/End jump to the ends.
 */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  label,
  variant = 'underline',
  className,
}: TabsProps) {
  const baseId = useId();
  const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? '';
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const selected = value ?? internal;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = useCallback(
    (id: string) => {
      if (value === undefined) setInternal(id);
      onValueChange?.(id);
    },
    [onValueChange, value],
  );

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === selected),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const target = nextTabIndex(event.key, items.length, index, orientation);
    if (target < 0) return;
    event.preventDefault();
    const next = items[target];
    if (!next || next.disabled) return;
    select(next.id);
    refs.current[target]?.focus();
  };

  const active = items[activeIndex];

  return (
    <div className={cn('braveui-tabs', `braveui-tabs--${orientation}`, className)}>
      <div
        role="tablist"
        aria-label={label}
        aria-orientation={orientation}
        className={cn('braveui-tabs__list', `braveui-tabs__list--${variant}`)}
      >
        {items.map((item, index) => {
          const isSelected = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-disabled={item.disabled || undefined}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              ref={(node) => {
                refs.current[index] = node;
              }}
              onClick={() => !item.disabled && select(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn('braveui-tabs__tab', isSelected && 'braveui-tabs__tab--selected')}
            >
              {item.icon ? (
                <span className="braveui-tabs__icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              {item.label}
            </button>
          );
        })}
      </div>

      {active ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className="braveui-tabs__panel"
        >
          {active.content}
        </div>
      ) : null}
    </div>
  );
}
