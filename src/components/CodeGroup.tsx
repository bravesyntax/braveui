'use client';

import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';
import { CodeBlock } from './CodeBlock.js';
import { Tabs, type TabItem } from './Tabs.js';

export interface CodeGroupItem {
  id: string;
  label: ReactNode;
  code: string;
  language?: string;
  filename?: string;
  highlight?: readonly number[];
}

export interface CodeGroupProps {
  items: readonly CodeGroupItem[];
  /** Accessible name for the group, e.g. "Install commands". */
  label: string;
  /** Controlled selection. Pair with `onValueChange`. */
  value?: string;
  /** Uncontrolled initial selection. Defaults to the first item. */
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

/**
 * The docs staple: the same snippet for npm, pnpm and yarn behind one tab
 * strip. Each panel holds a real CodeBlock, so copy and line marks still work.
 */
export function CodeGroup({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  className,
}: CodeGroupProps) {
  const tabs: TabItem[] = items.map((item) => ({
    id: item.id,
    label: item.label,
    content: (
      <CodeBlock
        code={item.code}
        {...(item.language !== undefined ? { language: item.language } : null)}
        {...(item.filename !== undefined ? { filename: item.filename } : null)}
        {...(item.highlight !== undefined ? { highlight: item.highlight } : null)}
      />
    ),
  }));

  return (
    <div className={cn('braveui-codegroup', className)}>
      <Tabs
        label={label}
        items={tabs}
        variant="pill"
        {...(value !== undefined ? { value } : null)}
        {...(defaultValue !== undefined ? { defaultValue } : null)}
        {...(onValueChange ? { onValueChange } : null)}
      />
    </div>
  );
}
